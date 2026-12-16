# Brief: group 5 — Challenge round 1 findings (tests)

Plan: Engine Enforcement of Manager Unstick Limits (`maxEscalate`) Implementation Plan

## Why and what

### Context

In a managed run (`/bkit-manage`), workers run at `medium` effort and the manager unsticks stuck workers by raising effort (`high`, then `xhigh`, then owner; model never switched), directing a freehand fix recorded as a `directed-fix` (`by: manager`) status row, and re-entering the workflow at the stopped check. Today, nothing in the engine backs that unstick workflow: the per-issue cap lives only as prose in the manager prompt's journal, nothing prevents a stuck worker from tearing down its lock and session via the Failure Path while unstick episodes remain, and neither `bkit stats` nor `bkit workflows summary` counts unstick episodes or reports effort/model transitions. Issue [#1193](https://github.com/cbartens/bkit/issues/1193) already landed the `directed-fix` status row contract (`DIRECTED_ROW_TYPES` and `directedRowProblems` in `.bkit/core/engine/ledgers/status.ts`, commit `b49b9400d`). This plan adds engine-side enforcement for the `maxEscalate` cap, the managed-run Failure Path hand-off, owner-only allowance grants at the cap, and episode accounting in run summaries, outcome telemetry, and `bkit stats`.

**Related Issues:**

- #1188 — Engine enforcement of manager unstick limits (`maxEscalate`) (open) — https://github.com/cbartens/bkit/issues/1188
- #1193 — Status rows: one set of types for owner and manager directions (closed) — https://github.com/cbartens/bkit/issues/1193
- #260 — Feature: Coordinate milestone workstreams with `/bkit-manage` (open) — https://github.com/cbartens/bkit/issues/260
- #1192 — Feature: Fix loops raise model or effort when a round does not help (open) — https://github.com/cbartens/bkit/issues/1192
- #1177 — Build challenge: judge each finding against the plan's goal (closed) — https://github.com/cbartens/bkit/issues/1177
- #1153 — Who may answer each ask-the-human rule in a managed run (open) — https://github.com/cbartens/bkit/issues/1153
- #1136 — Run all orchestrators on top tier and default non-grill ask to false (closed) — https://github.com/cbartens/bkit/issues/1136

---

### Narrative

In a managed run, a manager checks a stuck worker's unstick budget through a `bkit` command before starting each episode, and any workflow about to enter the Failure Path stops first and hands the worker to the manager while episodes remain. Once the configured `maxEscalate` cap for that workflow run is reached, the engine refuses further manager episodes and routes to the owner with a ready allowance-grant command (or enters the Failure Path when `ask` is `false` or the manager declines), while run summaries and `bkit stats` report every unstick episode with its before-and-after effort and model.

### Success Criteria

1. In a managed run, a workflow that would enter the Failure Path stops before failing, releasing its lock, or deleting its session folder, and hands the worker to the manager while unstick episodes remain; it enters the Failure Path only when the manager declines, or when the cap is used up and `ask` is `false` (or headless).
2. At the `maxEscalate` cap, `bkit counters escalate` refuses a further episode (exit 1), counts distinct `episode` values among `directed-fix` (`by: manager`) rows in the active workflow run (excluding `by: owner` rows and resetting on a new workflow or new run), and emits an owner question with a ready `bkit counters grant` command when `ask` is `true` — where only an `owner-answer` from the owner (never `by: manager`) can grant another allowance.
3. The cap is read from `package.json` (`bkit.workflows.<workflow>.escalate`, frozen into `workflow-started.limits` when present) with no hidden fallback default in runtime code, and a missing or invalid setting fails loudly.
4. Each run's `bkit workflows summary`, close `outcome` telemetry row, and `bkit stats` report count distinct manager unstick episodes alongside the effort and model before and after (and files changed / why in the run summary).
5. Unmanaged runs (no active manage marker) keep existing Failure Path and owner routes unchanged, and all five phase workflows (`design`, `plan`, `build`, `debug`, `ship`) share the same hand-off contract across every host.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Updating the `#260` manager prompt to drop prompt-journal unstick counting, call `bkit counters escalate`, and remove its `#1188` § Known gaps entry | `Exempt` — the manager prompt currently lives in a GitHub issue comment on `#260`, not in this repository tree; excluded by the plan session prompt (`docs/deferrals.jsonl` key `1188-manager-prompt-update-on-260`). | Post-landing manual follow-up comment on `#260` |
| Internal fix-loop subagent model/effort raising on `stuck` or `worse` trends (`build.verify`, `build.holistic`, `build.tests`, `debug.fix`) | `Exempt` — separate AWX-style feature explicitly split out of `#1188` § How this differs from the AWX paper and the plan session prompt (`docs/deferrals.jsonl` key `1188-fix-loop-tier-raising-1192`). | Separate issue [#1192](https://github.com/cbartens/bkit/issues/1192) |
| Hard-denying `bkit status row --type=owner-answer --field=by=owner` in managed-run guardrails hooks (`.bkit/core/hooks/guardrails-tiers.js`) | `Exempt` — `#1188` enforces `by !== "manager"` in `counters grant` under `Agents mean well`; mirroring `1143-decisions-apply-by-owner-hard-deny-only-in-managed-run` on `status row --type=owner-answer --field=by=owner` belongs with `#1153`'s managed-run answer-authority matrix (`docs/deferrals.jsonl` key `1188-guardrails-hard-deny-owner-answer-in-managed-run`). | Separate issue [#1153](https://github.com/cbartens/bkit/issues/1153) |
| Adding `unsticks` fields to harvest `run` rows (`scripts/harvest/bkit-harvest.mjs`) | `Exempt` — `harvest/stats.md` already invokes `renderStatsMarkdown` over `outcome` rows carrying `outcome.unsticks`, so duplicating unstick parsing inside `bkit-harvest.mjs`'s raw `run` scanner is unnecessary for `#1188` (`docs/deferrals.jsonl` key `1188-harvest-run-row-unsticks-fields`). | Future harvest query enhancement if per-run scanner needs it |

## Where it fits

- Group 1: Escalation settings, preflight, episode counter, cap check, and Failure Path hand-off — done
  - TASK 1: Add strict `bkit.workflows.<workflow>.escalate` settings reader and install seeding — done
  - TASK 2: Add `detectInvalidEscalateSettings` preflight advisory and wire it into `runPreflight` — done
  - TASK 3: Add manager unstick episode extractor, `bkit counters escalate`, owner-only `counters grant`, and start-time limit freezing — done
  - TASK 4: Enforce managed-run Failure Path hand-off inside `bkit workflows fail` and sync CLI docs — done
  - TASK 5: Wire Failure Path exit 8 and exit 17 hand-off routes into all five workflow sources, update `.bkit/instructions.md`, render snapshots, and audit tests — done
- Group 2: Run summary, outcome telemetry, `bkit stats`, docs, and generated mirrors — done
  - TASK 6: Render `## Manager Unsticks` in `bkit workflows summary` — done
  - TASK 7: Add `outcome.unsticks` schema/validation and persist it in `bkit workflows close` — done
  - TASK 8: Aggregate and render manager unstick episodes and before/after transitions in `bkit stats` — done
  - TASK 9: Update canonical docs and regenerate `package.json`, `dist/`, mirrors, and capability register — done
- Group 3: Challenge round 1 findings — done
  - TASK 10: Build directly raised committed `workflows.ceiling` gate config from `56717` to `57224` (+507 words) without owner approval or interactive `pnpm bkit:text:ceiling update` — accepted by owner — done
  - TASK 11: `continuedByOwnerEscalate` authorizes escalate allowance grants from unrelated non-escalate `owner-pause`/`owner-answer` rows and ignores `merge=union` timestamp order — done
  - TASK 12: Numeric `episode` or all-digit `commit` values written via `bkit status row` crash `counters escalate` / managed `workflows fail` with undeclared exit 3 and drop episodes or commit counts — done
  - TASK 13: Subsequent non-escalate `owner-pause` + `owner-answer` rows authorize an unauthorized `bkit counters grant --point=<workflow>.escalate` allowance after any prior `reason: "escalate"` pause in the active run — done
  - TASK 14: Unquoted `--file` path interpolated into `grantCommand` and `question` enables shell command injection and prompt breakout when workflows execute `grantCommand` — done
- Group 4: Challenge round 1 findings — done
  - TASK 15: Path traversal in unvalidated `--fid` escapes `.worktrees/` and the repository root to load `bkit.workflows.<workflow>.escalate` from an out-of-repo `package.json` — done
  - TASK 16: `closeWorkflow` and `summaryVerb` compare `at >= startAt` lexicographically (dropping same-second `.sssZ` rows and leaking positive-offset rows), omit chronological sorting/dedup under `merge=union`, and disagree on `workflow`-less rows — done
  - TASK 17: `isManagedRun` throws unhandled filesystem errors on unreadable entries or concurrent `manage/` removal and skips symlinked parent directories instead of matching `guardManaged` — done
  - TASK 18: `computeUnstickStats` crashes `bkit stats` and `runAnalysis` with unhandled `TypeError` or `NaN` poisoning on null or malformed `outcome.unsticks` rows — done
  - TASK 19: `invalidEscalateSettings` and `detectInvalidEscalateSettings` silently accept partial `escalate` objects (`{ maxEscalate: 2 }`, `{ ask: true }`, `{}`) that `readEscalateSetting` rejects loudly — done
- Group 5: Challenge round 1 findings — this group
  - TASK 20: `checkEscalateCap` emits unquoted `--file=${o.file}` in `grantCommand`, breaking checkouts whose path contains spaces and exposing shell metacharacters — open
  - TASK 21: Failure Path `handoff = owner` reply line omits `STOP`/manager hand-back after `grantCommand` on allow, and `workflows fail` leaves `EXIT_NO_STATUS` (3) undeclared so `bkit-ship.md` falls through to `Lock removal failed` and `dev` flush — open
  - TASK 22: Absolute local filesystem paths (including OS username and checkout directory name) leak into emitted `grantCommand` and owner `question` text — open
  - TASK 23: `isManagedRun` fails open on symlinked manage directories and throws unhandled filesystem errors on unreadable or concurrently removed manage entries instead of failing closed like `guardManaged` — open
  - TASK 24: Malformed `outcome.unsticks` row in `.bkit/stats.jsonl` or harvested consumer ledgers throws an unhandled `TypeError` and aborts `bkit stats` / `runAnalysis` — open

## The work

<!-- bkit:task 20 start -->

- [ ] **TASK 20:** `checkEscalateCap` emits unquoted `--file=${o.file}` in `grantCommand`, breaking checkouts whose path contains spaces and exposing shell metacharacters
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:349` · **Round:** 1
  - **DONE WHEN:** `checkEscalateCap` POSIX-single-quotes `o.file` inside `grantCommand` (escaping embedded `'` as `'\''`) so running the emitted command in a POSIX shell passes paths containing spaces or shell metacharacters (`$`, `;`, `'`, `(`, `)`) safely as a single `--file` argument (`docs/security.md` § Input validation & § Shell Injection).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate quotes status file paths containing spaces and metacharacters in grantCommand` fails on a checkout path containing spaces producing an unquoted `--file=.../my repo/status.jsonl` token in `grantCommand`

<!-- bkit:task 20 end -->

<!-- bkit:task 21 start -->

- [ ] **TASK 21:** Failure Path `handoff = owner` reply line omits `STOP`/manager hand-back after `grantCommand` on allow, and `workflows fail` leaves `EXIT_NO_STATUS` (3) undeclared so `bkit-ship.md` falls through to `Lock removal failed` and `dev` flush
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-ship.md:105` · **Round:** 1
  - **DONE WHEN:** All five workflow Failure Path `handoff = owner` reply lines (`.bkit/core/workflows/bkit-{design,plan,build,debug,ship}.md`, `.bkit/instructions.md`, and generated mirrors) explicitly `**STOP**` and hand control back to the manager after running `grantCommand` on allow so `bkit-ship.md` cannot fall through into Steps 2–5 `workflows handover --flush`; `workflowsCommand.verbs.fail.exitCodes` (`workflows.ts:3048-3059`) declares `EXIT_NO_STATUS` (3) thrown when a manager `directed-fix` row lacks `episode` (`workflows.ts:608`, `docs/observability.md` § Signals); and `bkit-ship.md:107` stops on exit 3 instead of logging `Lock removal failed` and continuing to flush an `IN_PROGRESS` locked run to `dev` (Plan § Success Criteria #1 & #5).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Failure Path owner escalate allow stops and hands back to manager and workflows fail declares exit 3` fails on the `After the owner replies` line omitting `STOP`/manager hand-back after `grantCommand` and `workflowsCommand.verbs.fail.exitCodes` missing `3`

<!-- bkit:task 21 end -->

<!-- bkit:task 22 start -->

- [ ] **TASK 22:** Absolute local filesystem paths (including OS username and checkout directory name) leak into emitted `grantCommand` and owner `question` text
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:349` · **Round:** 1
  - **DONE WHEN:** `checkEscalateCap` formats `--file` in `grantCommand` (and therefore in `question`) as a checkout-relative POSIX path whenever `o.file` resolves inside the repository checkout, falling back to `o.file` only when the status file lies outside the checkout, preventing local account and consumer checkout paths from leaking into CLI output, owner prompts, and verbatim handover transcripts (per `docs/security.md` § PII).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate emits checkout-relative --file path in grantCommand and question when status file is inside the checkout` fails on `grantCommand` and `question` containing the full absolute local checkout directory path instead of the checkout-relative status path

<!-- bkit:task 22 end -->

<!-- bkit:task 23 start -->

- [ ] **TASK 23:** `isManagedRun` fails open on symlinked manage directories and throws unhandled filesystem errors on unreadable or concurrently removed manage entries instead of failing closed like `guardManaged`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:1207` · **Round:** 1
  - **DONE WHEN:** `isManagedRun` inspects both directory and symlink entries under `<outboxRoot>/manage`, handles missing/non-directory `manage` paths (`ENOENT`/`ENOTDIR`) as `false`, ignores `ENOTDIR` on non-directory children, and catches `EACCES`/`EPERM`/`ELOOP` or other inspection failures as `true` (fail-closed) without throwing, matching `guardManaged` in `.bkit/core/hooks/guardrails-context.js` and preventing `bkit workflows fail` crashes or fail-open teardowns.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs` fails on `isManagedRun` returning `false` for a symlinked manage run directory containing `active` and throwing `EACCES` on an unreadable manage run directory

<!-- bkit:task 23 end -->

<!-- bkit:task 24 start -->

- [ ] **TASK 24:** Malformed `outcome.unsticks` row in `.bkit/stats.jsonl` or harvested consumer ledgers throws an unhandled `TypeError` and aborts `bkit stats` / `runAnalysis`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/analysis.ts:698` · **Round:** 1
  - **DONE WHEN:** `computeUnstickStats` validates at runtime that `r.unsticks` is a non-null plain object with finite positive `episodes`, non-negative finite `rows`, and an array `list` of objects with string `effortBefore`, `effortAfter`, `modelBefore`, and `modelAfter` fields, skipping malformed blocks/entries instead of throwing on unvalidated `foldFrom()` ledger rows (per `docs/security.md` § Input validation).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computeUnstickStats skips malformed unsticks blocks without crashing runAnalysis` fails on `runAnalysis` throwing `TypeError` when an `outcome` row carries `unsticks: null` or a non-array `unsticks.list`

<!-- bkit:task 24 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit counters escalate` exits 0 with `allowed: true` and remaining count while distinct episodes are below `maxEscalate` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit counters escalate` scopes episode count to the active workflow run (`at >= started.at`), prefers frozen limits over later `package.json` edits, resets across workflows and runs, and exits 3 on missing `episode` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit counters escalate` exits 1 at the cap with `route: "ask-owner"`, formatted question, and ready `grantCommand` when `ask` is true | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit counters escalate` exits 1 with `route: "fail"` at the cap when `ask` is false or headless | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit counters escalate` exits 5 loudly when `bkit.workflows.<workflow>.escalate` is missing from `package.json` and not frozen | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit counters grant --point=<workflow>.escalate` enforces owner `owner-answer` strictly after `owner-pause` (`reason: "escalate"`) and any prior grant on both `build.escalate` and non-build workflows, raises `maxEscalate: 0` to 1, and refuses `by: manager`, non-escalate pauses, or replayed answers | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| All five phase workflows (`design`, `plan`, `build`, `debug`, `ship`) route `workflows fail` exit 8 hand-off, `--escalate-declined`, and exit 17 loud stop in their Failure Path | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `computeUnstickStats` aggregates total episodes, runs, commit rows, and before/after effort+model transitions | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 8 |
| `computeUnstickStats` ignores outcomes without `unsticks` and keeps `workflow` and `utility` sources separate | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 8 |
| counters grant for escalate rejects non-escalate pause answers after a prior grant or intervening pause and honors timestamp order | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 11 |
| counters escalate counts manager directed-fix rows appended via bkit status row with numeric episode | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 12 |
| counters grant for escalate refuses non-escalate owner-pause answers after a prior escalate pause or grant | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 13 |
| counters escalate shell-quotes --file in grantCommand against spaces and shell metacharacters | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 14 |
| computeUnstickStats skips null, non-array list, missing string fields, and non-finite unsticks payloads without throwing or poisoning totals | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 18 |
| counters escalate quotes status file paths containing spaces and metacharacters in grantCommand | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 20 |
| Failure Path owner escalate allow stops and hands back to manager and workflows fail declares exit 3 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 21 |
| counters escalate emits checkout-relative --file path in grantCommand and question when status file is inside the checkout | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 22 |
| isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs | Unit | `.bkit/core/engine/commands/lib.test.ts` | 23 |
| computeUnstickStats skips malformed unsticks blocks without crashing runAnalysis | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 24 |
