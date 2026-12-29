# Brief: group 4 — Challenge round 1 findings (tests)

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
- Group 4: Challenge round 1 findings — this group
  - TASK 15: Path traversal in unvalidated `--fid` escapes `.worktrees/` and the repository root to load `bkit.workflows.<workflow>.escalate` from an out-of-repo `package.json` — open
  - TASK 16: `closeWorkflow` and `summaryVerb` compare `at >= startAt` lexicographically (dropping same-second `.sssZ` rows and leaking positive-offset rows), omit chronological sorting/dedup under `merge=union`, and disagree on `workflow`-less rows — open
  - TASK 17: `isManagedRun` throws unhandled filesystem errors on unreadable entries or concurrent `manage/` removal and skips symlinked parent directories instead of matching `guardManaged` — open
  - TASK 18: `computeUnstickStats` crashes `bkit stats` and `runAnalysis` with unhandled `TypeError` or `NaN` poisoning on null or malformed `outcome.unsticks` rows — open
  - TASK 19: `invalidEscalateSettings` and `detectInvalidEscalateSettings` silently accept partial `escalate` objects (`{ maxEscalate: 2 }`, `{ ask: true }`, `{}`) that `readEscalateSetting` rejects loudly — open
- Group 5: Challenge round 1 findings — next
  - TASK 20: `checkEscalateCap` emits unquoted `--file=${o.file}` in `grantCommand`, breaking checkouts whose path contains spaces and exposing shell metacharacters — open
  - TASK 21: Failure Path `handoff = owner` reply line omits `STOP`/manager hand-back after `grantCommand` on allow, and `workflows fail` leaves `EXIT_NO_STATUS` (3) undeclared so `bkit-ship.md` falls through to `Lock removal failed` and `dev` flush — open
  - TASK 22: Absolute local filesystem paths (including OS username and checkout directory name) leak into emitted `grantCommand` and owner `question` text — open
  - TASK 23: `isManagedRun` fails open on symlinked manage directories and throws unhandled filesystem errors on unreadable or concurrently removed manage entries instead of failing closed like `guardManaged` — open
  - TASK 24: Malformed `outcome.unsticks` row in `.bkit/stats.jsonl` or harvested consumer ledgers throws an unhandled `TypeError` and aborts `bkit stats` / `runAnalysis` — open

## The work

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** Path traversal in unvalidated `--fid` escapes `.worktrees/` and the repository root to load `bkit.workflows.<workflow>.escalate` from an out-of-repo `package.json`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:602` · **Round:** 1
  - **DONE WHEN:** `failVerb` validates non-empty `--fid` against the slug allowlist (`/^[a-z0-9][a-z0-9-]*$/`, exiting `EXIT.USAGE` on rejection) before calling `resolveMonth`, `statusLocation`, or `path.join(root, ".worktrees", fid)`, ensuring `--fid` cannot traverse outside `.worktrees/` or `docs/plans/{month}/logs/` to read an out-of-repo `package.json` or `status.jsonl` (per `docs/security.md` § FID slug allowlist and § Input validation).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail rejects path-traversal --fid before resolving worktree or escalate settings` fails on `workflows fail` resolving `--fid=../../outside` to a sibling directory outside the repo and reading its `package.json` escalate policy instead of exiting `EXIT.USAGE`

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** `closeWorkflow` and `summaryVerb` compare `at >= startAt` lexicographically (dropping same-second `.sssZ` rows and leaking positive-offset rows), omit chronological sorting/dedup under `merge=union`, and disagree on `workflow`-less rows
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1673` · **Round:** 1
  - **DONE WHEN:** `closeWorkflow` (`workflows.ts:1673-1681`), `summaryVerb` (`workflows.ts:2395` via `runStatusRows` in `run-facts.ts:128`), and `checkEscalateCap` (`counters.ts:247-259`) use one `Date.parse`-based active-run filter (`tsCompare(row.at, startAt) >= 0`), sort active-run rows chronologically by `at` so multi-commit `effortBefore`/`effortAfter` and `modelBefore`/`modelAfter` transitions are never inverted by `merge=union` interleaving, deduplicate identical `merge=union` duplicate lines when counting `commits`/`rows`/`grants`, and apply identical `workflow`-field inclusion across `close`, `summary`, and `counters escalate` (`docs/data-schema.md` § Checkout records, `docs/observability.md` § `[bkit-telemetry]`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows` fails on same-second `.500Z` rows being dropped (`"." < "Z"`), earlier `+02:00` rows leaking into `outcome.unsticks`, reversed `merge=union` commit rows writing inverted `effortBefore`/`effortAfter`, and duplicate `merge=union` lines inflating `commits`/`rows`

<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** `isManagedRun` throws unhandled filesystem errors on unreadable entries or concurrent `manage/` removal and skips symlinked parent directories instead of matching `guardManaged`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:1207` · **Round:** 1
  - **DONE WHEN:** `isManagedRun` wraps `fs.readdirSync` (returning `false` on `ENOENT`/`ENOTDIR` from absent or concurrently deleted `manage/`, and failing closed with `true` on `EACCES`/`EPERM`/other read errors) and wraps `fs.lstatSync` on each entry's `active` path (failing closed with `true` on inspect errors, without filtering out symlinked parent directories via `parent.isDirectory()`), matching `.bkit/core/hooks/guardrails-context.js:32-49` (`guardManaged`), `docs/security.md` § Trust boundaries, and `docs/data-schema.md` § Private outbox records without throwing uncaught exceptions out of `bkit workflows fail`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories` fails with an uncaught `EACCES` exception on a `0o000` `manage/<parent>` directory and returns `false` when `manage/<parent>` is a symlink to a directory containing `active`

<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->

- [ ] **TASK 18:** `computeUnstickStats` crashes `bkit stats` and `runAnalysis` with unhandled `TypeError` or `NaN` poisoning on null or malformed `outcome.unsticks` rows
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/analysis.ts:698` · **Round:** 1
  - **DONE WHEN:** `computeUnstickStats` guards `r.unsticks` as a non-null plain object with finite non-negative integer `episodes`/`rows` and an array `list` whose entries have string `effortBefore`/`effortAfter`/`modelBefore`/`modelAfter` fields before summing or sorting, skipping malformed rows/entries cleanly like `computeElapsedStats` and `computeCompactionRereads` so unvalidated `.bkit/stats.jsonl` rows read by `foldFrom()` (`ledgers/telemetry.ts:2220-2232`) never abort `bkit stats` or `pnpm harvest` (`docs/observability.md` § `[bkit-stats]` prefix, `docs/data-schema.md` § Checkout records).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computeUnstickStats skips null, non-array list, missing string fields, and non-finite unsticks payloads without throwing or poisoning totals` fails with unhandled `TypeError` on `unsticks: null` and `unsticks: { episodes: 1, rows: 1 }` (missing `list`) and produces `NaN` totals on non-finite `episodes`/`rows`

<!-- bkit:task 18 end -->

<!-- bkit:task 19 start -->

- [ ] **TASK 19:** `invalidEscalateSettings` and `detectInvalidEscalateSettings` silently accept partial `escalate` objects (`{ maxEscalate: 2 }`, `{ ask: true }`, `{}`) that `readEscalateSetting` rejects loudly
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/shared/settings.ts:396` · **Round:** 1
  - **DONE WHEN:** `invalidEscalateSettings` checks `typeof block.ask !== "boolean"` and `!validMaxEscalate(block.maxEscalate)` unconditionally on any present `escalate` object (without skipping `undefined` fields), so `detectInvalidEscalateSettings` (`bkit check`) surfaces `bkit-escalate-settings-invalid` for every partial config that `readEscalateSetting` (`settings.ts:427-432`) rejects with exit 5 / exit 17 (`docs/security.md` § Input validation, `docs/data-schema.md` § Checkout records, Plan § Success Criteria #3).
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/settings.test.ts` `invalidEscalateSettings flags partial escalate blocks missing ask or maxEscalate` fails on `{ build: { escalate: { maxEscalate: 2 } }, plan: { escalate: { ask: true } }, ship: { escalate: {} } }` returning `[]`

<!-- bkit:task 19 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `readEscalateSetting` returns `{ ok: true, ask, maxEscalate }` when `bkit.workflows.<workflow>.escalate` is valid | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| `readEscalateSetting` fails loudly with no fallback default when the setting is missing or invalid | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| `readEscalateSetting` accepts `maxEscalate: 0` to explicitly disable manager unsticks | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| `bkit workflows start` freezes valid `bkit.workflows.<workflow>.escalate` into `workflow-started.limits["<workflow>.escalate"]` and omits it when absent | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `bkit workflows fail` stops before Failure Path (exit 8, `handoff: "manager"`) in a managed run while episodes remain, while keeping unmanaged runs and pre-lock managed failures unchanged | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `bkit workflows fail` stops before Failure Path (exit 8, `handoff: "owner"`, question + `grantCommand`) at cap when `ask` is true | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `bkit workflows fail` enters normal Failure Path when `--escalate-declined` is passed or when cap is used up with `ask: false` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `bkit workflows fail` exits 17 loudly in a managed run when `escalate` setting is missing | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `bkit workflows close` writes sanitized `outcome.unsticks` with distinct episodes and effort/model transitions from `status.jsonl`, omits it when none exist, and preserves it across `restateOutcome` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| `computeUnstickStats` aggregates total episodes, runs, commit rows, and before/after effort+model transitions | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 8 |
| `computeUnstickStats` ignores outcomes without `unsticks` and keeps `workflow` and `utility` sources separate | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 8 |
| workflows fail rejects path-traversal --fid before resolving worktree or escalate settings | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 15 |
| workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 16 |
| isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 17 |
| computeUnstickStats skips null, non-array list, missing string fields, and non-finite unsticks payloads without throwing or poisoning totals | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 18 |
| invalidEscalateSettings flags partial escalate blocks missing ask or maxEscalate | Unit | `.bkit/core/engine/shared/settings.test.ts` | 19 |
| computeUnstickStats skips malformed unsticks blocks without crashing runAnalysis | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 24 |
