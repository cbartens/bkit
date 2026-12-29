# Brief: group 7 — Challenge round 2 findings (tests)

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
- Group 5: Challenge round 1 findings — done
  - TASK 20: `checkEscalateCap` emits unquoted `--file=${o.file}` in `grantCommand`, breaking checkouts whose path contains spaces and exposing shell metacharacters — done
  - TASK 21: Failure Path `handoff = owner` reply line omits `STOP`/manager hand-back after `grantCommand` on allow, and `workflows fail` leaves `EXIT_NO_STATUS` (3) undeclared so `bkit-ship.md` falls through to `Lock removal failed` and `dev` flush — done
  - TASK 22: Absolute local filesystem paths (including OS username and checkout directory name) leak into emitted `grantCommand` and owner `question` text — done
  - TASK 23: `isManagedRun` fails open on symlinked manage directories and throws unhandled filesystem errors on unreadable or concurrently removed manage entries instead of failing closed like `guardManaged` — done
  - TASK 24: Malformed `outcome.unsticks` row in `.bkit/stats.jsonl` or harvested consumer ledgers throws an unhandled `TypeError` and aborts `bkit stats` / `runAnalysis` — done
- Group 6: Challenge round 2 findings — done
  - TASK 25: Managed `/bkit-ship` Failure Path invoked from the main checkout ignores `.worktrees/{FID}/.../status.jsonl`, silently bypassing the `maxEscalate` hand-off gate and tearing down the lock, session folder, and worktree — done
  - TASK 26: `grantCommand` emitted by `workflows fail` in worktree runs (and `counters escalate` from subdirectories) formats `--file` relative to `checkoutRoot(tree)` instead of the caller's `ctx.cwd`, causing `bkit counters grant` to fail (`EXIT_NO_STATUS`) or target the wrong `status.jsonl` — done
  - TASK 27: Managed-run `workflows fail` skips `scrubFailureFiles` on exit 8, 17, and 3, leaving unscrubbed credentials and local paths in tracked `{workflow}-error.md` and `{workflow}-stderr.md` files that are committed and pushed under `[skip ci]` after unstick and close — done
  - TASK 28: `bkit status row` accepts `--type=allowance-granted`, allowing any caller (or a prompt-injected or mistaken agent, even in headless CI) to append `allowance-granted` rows directly and bypass `bkit counters grant`'s owner-only `maxEscalate` authorization — done
  - TASK 29: Non-transitive sort comparators in `activeRunStatusRows`, `managerUnstickEpisodes`, and `tsCompare` leave out-of-order `merge=union` rows unsorted whenever any row lacks `at` or carries an unparseable timestamp, bypassing `continuedByOwnerEscalate` and inverting unstick transitions — done
- Group 7: Challenge round 2 findings — this group
  - TASK 30: Same-second prior-run rows leak across `workflow-started` boundaries in `activeRunStatusRows`, and `closeWorkflow` / `summaryVerb` still choose `workflow-started` via lexicographic `lastOfType`, leaking prior-run unsticks into Run 2 — open
  - TASK 31: `continuedByOwnerEscalate` slices `run` at `lastOwnerAnswer`, ignoring any subsequent non-escalate `owner-pause` (unanswered or answered by `by: "manager"`) so a stale ungranted escalate answer still authorizes `counters grant` — open
  - TASK 32: `grantCommandFilePath` and `workflows fail` leak full absolute local checkout paths (OS username and checkout directory name) into `grantCommand` and owner `question` across linked worktrees or when `.worktrees/{fid}` exists while `status.jsonl` lives in the main checkout — open
  - TASK 33: `continuedByOwnerEscalate` authorizes escalate allowance grants from stale `owner-answer` rows after the owner chose Stop (`workflow-failed`) or after a later non-escalate `owner-pause` superseded the escalate wait — open
- Group 8: Planned tests the build took over — next
  - TASK 34: Take over `managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation` from TASK 4 — open

## The work

<!-- bkit:task 30 start -->

- [ ] **TASK 30:** Same-second prior-run rows leak across `workflow-started` boundaries in `activeRunStatusRows`, and `closeWorkflow` / `summaryVerb` still choose `workflow-started` via lexicographic `lastOfType`, leaking prior-run unsticks into Run 2
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/status.ts:621` · **Round:** 2
  - **DONE WHEN:** `activeRunStatusRows` (`.bkit/core/engine/ledgers/status.ts:619-623`) excludes rows at `idx < startedIdx` when `tsCompare(r.at, startAt) === 0` (matching `workflows.ts:1430` `runRowsOf` so prior-run rows sharing the same whole-second `statusTimestamp()` as a new `workflow-started` stay with the prior run), and `lastOfType` (`.bkit/core/engine/commands/workflow/workflows.ts:1408-1413`, feeding `startAt` into `closeWorkflow:1663` and `summaryVerb:2383`) sorts by `tsCompare(a.at, b.at)` instead of lexicographic `a.at < b.at` so Run 1 `workflow-started` rows with positive timezone offsets or whole-second timestamps never beat a later Run 2 `workflow-started` row (Plan § Success Criteria #2 & #4 & Edge Cases, `docs/data-schema.md` § Checkout records, `docs/observability.md` § Signals & § `[bkit-telemetry]` prefix).
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/status.test.ts` `activeRunStatusRows excludes prior-run rows that share the exact whole-second timestamp of a later workflow-started` fails on a Run 1 `directed-fix` at `10:00:00Z` followed by Run 1 `workflow-failed` and Run 2 `workflow-started` at `10:00:00Z` leaking Run 1's `directed-fix` into Run 2
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds` fails on a Run 1 `workflow-started` at `2026-12-08T11:00:00+02:00` (`09:00Z`) with a Run 1 `directed-fix` at `09:30:00Z` beating Run 2 `workflow-started` at `2026-12-08T10:00:00Z` and leaking Run 1's episode into Run 2's `## Manager Unsticks` and `outcome.unsticks`

<!-- bkit:task 30 end -->

<!-- bkit:task 31 start -->

- [ ] **TASK 31:** `continuedByOwnerEscalate` slices `run` at `lastOwnerAnswer`, ignoring any subsequent non-escalate `owner-pause` (unanswered or answered by `by: "manager"`) so a stale ungranted escalate answer still authorizes `counters grant`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:422` · **Round:** 2
  - **DONE WHEN:** `continuedByOwnerEscalate` (`.bkit/core/engine/commands/workflow/counters.ts:402-427`) inspects the latest `owner-pause` for `workflow` across the entire active run (`lastIndex(run, ...)` rather than `run.slice(0, lastOwnerAnswer)`) and returns `true` only when that latest `owner-pause` occurs strictly after `lastGrant`, carries `reason === "escalate"`, and is strictly preceded by no later pause before `lastOwnerAnswer` (i.e. `lastOwnerAnswer > lastAnyPause`), refusing grants once any newer non-escalate `owner-pause` has occurred (Plan § Security & Privacy Role-Gated Mutation, `docs/security.md` § Authorization & § Input validation, `.bkit/core/.bkit/workflows.md` § Ask points).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters grant for escalate refuses a stale escalate owner-answer once a later non-escalate owner-pause has occurred` fails on `[owner-pause (escalate, 10:01Z), owner-answer (owner, 10:02Z), owner-pause (decision, 10:03Z), owner-answer (manager, 10:04Z)]` (and with the `decision` pause unanswered) returning `granted: true` (exit 0) instead of refusing with `owner-answer-required` (exit 1)

<!-- bkit:task 31 end -->

<!-- bkit:task 32 start -->

- [ ] **TASK 32:** `grantCommandFilePath` and `workflows fail` leak full absolute local checkout paths (OS username and checkout directory name) into `grantCommand` and owner `question` across linked worktrees or when `.worktrees/{fid}` exists while `status.jsonl` lives in the main checkout
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:261` · **Round:** 2
  - **DONE WHEN:** `grantCommandFilePath` (`counters.ts`) checks containment against both `checkoutRoot(cwd)` and the repository's shared `mainCheckoutRoot(cwd)` (using path-segment boundary checks rather than `rel.startsWith("..")`), emitting a relative POSIX path from `cwd` whenever `file` lies inside the same repository (main checkout or any linked worktree) so neither the OS home directory nor the checkout directory name leaks into `grantCommand` or `question` while remaining directly runnable from `cwd`; and `failVerb` (`workflows.ts:601-614`) formats `grantCommand`'s `--file` relative to the caller's working directory (or `statusLocation`'s `bookRoot` when main-checkout `status.jsonl` is paired with an existing `.worktrees/{fid}`), satisfying `docs/security.md` § PII and `.agents/rules.md` § Consumer names.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate keeps --file relative without leaking checkout root across linked worktrees` fails on `counters escalate` run inside a linked worktree against a main-checkout `status.jsonl` emitting the full absolute checkout path in `grantCommand` and `question`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout` fails on managed `workflows fail` at the escalate cap emitting the full absolute repo path in `grantCommand` and `question`

<!-- bkit:task 32 end -->

<!-- bkit:task 33 start -->

- [ ] **TASK 33:** `continuedByOwnerEscalate` authorizes escalate allowance grants from stale `owner-answer` rows after the owner chose Stop (`workflow-failed`) or after a later non-escalate `owner-pause` superseded the escalate wait
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:402` · **Round:** 2
  - **DONE WHEN:** `continuedByOwnerEscalate` refuses grants when the active run already has a terminal `workflow-failed` or `workflow-done` row for `workflow` (such as after the owner replies Stop and the workflow records `owner-answer --field=by=owner` then runs `workflows fail --escalate-declined`), and checks the latest `owner-pause` across the entire active `run` (`lastPause > lastGrant && run[lastPause]?.reason === "escalate" && lastOwnerAnswer > lastPause`) rather than slicing `run.slice(0, lastOwnerAnswer)` so any later non-escalate `owner-pause` (unanswered or manager-answered) invalidates an earlier ungranted escalate `owner-answer` (per Plan § Security & Privacy `Role-Gated Mutation`, Plan § Edge Cases, and `docs/security.md` § Authorization).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters grant for escalate rejects grants after workflow-failed or after a later non-escalate owner-pause` fails on `counters grant --point=build.escalate` returning `granted: true` (exit 0) when `workflow-failed` or a later non-escalate `owner-pause` (+ `by: "manager"` answer) follows an earlier `owner-pause` (`reason: "escalate"`) + `owner-answer` (`by: "owner"`)

<!-- bkit:task 33 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `managerUnstickEpisodes` groups multi-commit `directed-fix` rows by distinct `episode`, ignores `by: owner` rows, and throws in strict mode on missing `episode` | Unit | `.bkit/core/engine/ledgers/status.test.ts` | 3 |
| `managerUnstickEpisodes` records first `effortBefore`/`modelBefore`, last `effortAfter`/`modelAfter`, and deduped `files` (both array and string forms) across commits in one episode | Unit | `.bkit/core/engine/ledgers/status.test.ts` | 3 |
| `bkit counters escalate` exits 0 with `allowed: true` and remaining count while distinct episodes are below `maxEscalate` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit counters escalate` scopes episode count to the active workflow run (`at >= started.at`), prefers frozen limits over later `package.json` edits, resets across workflows and runs, and exits 3 on missing `episode` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit counters escalate` exits 1 at the cap with `route: "ask-owner"`, formatted question, and ready `grantCommand` when `ask` is true | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit counters escalate` exits 1 with `route: "fail"` at the cap when `ask` is false or headless | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit counters escalate` exits 5 loudly when `bkit.workflows.<workflow>.escalate` is missing from `package.json` and not frozen | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit counters grant --point=<workflow>.escalate` enforces owner `owner-answer` strictly after `owner-pause` (`reason: "escalate"`) and any prior grant on both `build.escalate` and non-build workflows, raises `maxEscalate: 0` to 1, and refuses `by: manager`, non-escalate pauses, or replayed answers | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `bkit workflows start` freezes valid `bkit.workflows.<workflow>.escalate` into `workflow-started.limits["<workflow>.escalate"]` and omits it when absent | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `bkit workflows fail` stops before Failure Path (exit 8, `handoff: "manager"`) in a managed run while episodes remain, while keeping unmanaged runs and pre-lock managed failures unchanged | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `bkit workflows fail` stops before Failure Path (exit 8, `handoff: "owner"`, question + `grantCommand`) at cap when `ask` is true | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `bkit workflows fail` enters normal Failure Path when `--escalate-declined` is passed or when cap is used up with `ask: false` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `bkit workflows fail` exits 17 loudly in a managed run when `escalate` setting is missing | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `bkit workflows close` writes sanitized `outcome.unsticks` with distinct episodes and effort/model transitions from `status.jsonl`, omits it when none exist, and preserves it across `restateOutcome` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| counters grant for escalate rejects non-escalate pause answers after a prior grant or intervening pause and honors timestamp order | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 11 |
| managerUnstickEpisodes preserves numeric episode and all-digit commit values written via status row and tracks row counts | Unit | `.bkit/core/engine/ledgers/status.test.ts` | 12 |
| counters escalate counts manager directed-fix rows appended via bkit status row with numeric episode | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 12 |
| counters grant for escalate refuses non-escalate owner-pause answers after a prior escalate pause or grant | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 13 |
| counters escalate shell-quotes --file in grantCommand against spaces and shell metacharacters | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 14 |
| workflows fail rejects path-traversal --fid before resolving worktree or escalate settings | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 15 |
| workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 16 |
| isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 17 |
| counters escalate quotes status file paths containing spaces and metacharacters in grantCommand | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 20 |
| counters escalate emits checkout-relative --file path in grantCommand and question when status file is inside the checkout | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 22 |
| workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 25 |
| workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 26 |
| counters escalate emits a cwd-relative --file path in grantCommand that succeeds when run from a checkout subdirectory | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 26 |
| activeRunStatusRows and managerUnstickEpisodes keep chronological order across rows lacking or carrying unparseable timestamps | Unit | `.bkit/core/engine/ledgers/status.test.ts` | 29 |
| counters grant for escalate rejects out-of-order owner-answer even when a row without at sits between pause and answer | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 29 |
| activeRunStatusRows excludes prior-run rows that share the exact whole-second timestamp of a later workflow-started | Unit | `.bkit/core/engine/ledgers/status.test.ts` | 30 |
| workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 30 |
| counters grant for escalate refuses a stale escalate owner-answer once a later non-escalate owner-pause has occurred | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 31 |
| counters escalate keeps --file relative without leaking checkout root across linked worktrees | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 32 |
| workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 32 |
| counters grant for escalate rejects grants after workflow-failed or after a later non-escalate owner-pause | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 33 |
