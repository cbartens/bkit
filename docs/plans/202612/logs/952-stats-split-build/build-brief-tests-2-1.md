# Brief: group 2 — Five-way time split, Claude transcript idle reader, harvest parity, and concurrency advice (tests)

Plan: Stats: Split Build Time Into Work, Tests, Lock Waits, Owner Waits and Idle Implementation Plan

## Why and what

### Narrative

Every build `outcome` row, and `bkit stats` / `.bkit/stats.md`, splits each run's wall clock into **agent work, tests, lock wait, owner wait and idle** so the five parts add up to the total per run and per step, while a machine-level view shows how busy the `tests` lock was, how long runs queued for it, and why failed runs stopped.

### Success Criteria

- An outcome row carries the five-way split, per run and per step, and the parts sum to `time.totalMinutes` (within rounding).
- Owner wait equals the sum of `owner-pause` → `owner-answer` gaps, and is no longer counted inside `build-decision`'s work time.
- Every test run inside a workflow step records its start, end and lock wait, including runs that gave up waiting (exit 75).
- A gap with no activity (laptop asleep, session closed) is counted as idle, not charged to the next step.
- `.bkit/stats.md` shows median and p90 per kind for build runs, plus the `tests` lock's busy share, total queue time, concurrency advice line, and failed-run counts and causes over the reporting window.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Measuring `idle` time from Codex, OpenCode, Cursor, and Antigravity transcripts (`952-idle-time-non-claude-hosts`) | Explicitly excluded by owner decision `952-idle-time-from-chat-transcripts-at-close` (2026-11-18); non-Claude hosts record `idle: null` and `bkit stats` states how many runs measured `idle`. | Follow-up [#1046 — Stats: measure idle time on Codex, OpenCode, Cursor and Antigravity runs](https://github.com/cbartens/bkit/issues/1046) |
| Scheduled sub-30-day `pnpm harvest` execution and per-run token medians (`952-harvest-schedule-and-token-medians`) | Explicitly excluded by owner decision point 5 in `952-time-split-six-choices` (2026-11-17): "No harvest schedule is built here. It becomes its own issue." | Dedicated follow-up issue from [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012) (finding T1) |
| Backfilling the five-way time split onto historical `outcome` rows (`952-backfill-older-outcome-rows`) | Explicitly excluded by owner decision point 4 in `952-time-split-six-choices` (2026-11-17): historical rows have no recorded lock-wait or test-span intervals and stay unsplit. | None — permanent historical boundary |
| Waiting time between separate workflow runs on one issue and issue-to-ship days (`952-between-run-wait-and-issue-to-ship-days`) | Explicitly excluded in `#952` `Constraints and non-goals`: `#952` splits wall clock within a single workflow run only. | [#942 — Harvest report: show waiting time and issue-to-ship days per issue](https://github.com/cbartens/bkit/issues/942) |

## Where it fits

- Group 1: Failed-run outcome rows, closed-list causes, and failed-runs stats — done
  - TASK 1: Add `ending: "failed"`, closed-list `FAILURE_CAUSES`, `time.start` failed-outcome dedup identity, and failed-row exclusions in `workflowTelemetry` and `restateOutcome` — done
  - TASK 2: Record failing step and closed-list `cause` on `workflow-failed`, emit `ending: "failed"` outcome rows in `bkit workflows fail`, and sync `.bkit/core/.bkit/cli.md` — done
  - TASK 3: Aggregate failed runs and `cause` counts in `analysis.ts` and render `### Failed runs` in `bkit stats` — done
- Group 2: Five-way time split, Claude transcript idle reader, harvest parity, and concurrency advice — this group
  - TASK 4: Create the zero-import erasable-syntax `time-split.ts` leaf and enforce `TimeSplit` / `activeSpans` / `TestsLockBlock` validation in `telemetry.ts` — open
  - TASK 5: Add Claude Code transcript idle reader in `run-facts.ts`, wire five-way splits into `workflows.ts`, and unify `bkit-harvest.mjs` onto `time-split.ts` and failed-outcome keys — open
  - TASK 6: Compute build per-kind median/p90 splits and `tests`-lock concurrency advice in `analysis.ts` and render them in `stats.ts` — open
- Group 3: Lock-wait status-file timings, workflow test-span emitters, machine-lock migration, and docs/dist sync — next
  - TASK 7: Write `outcome=acquired`, `wait_ms`, `held_ms`, and `slots` to `LOCAL_STACK_LOCK_STATUS_FILE` in `bkit-machine-lock.sh`, and parse them in `readLockStatus` — open
  - TASK 8: Emit `test-span` timing rows and enrich `test-run` rows across workflow test and push commands, including exit-75 lock-wait give-ups — open
  - TASK 9: Ship the idempotent `bkit-machine-lock.sh` upgrade migration in `core.ts` and register it in `docs/migrations.md` — open
  - TASK 10: Update shipped reference docs, rebuild `dist/` and mirrors via `pnpm bkit:generate` plus working-tree graphify refresh, and refresh `.bkit/stats.md` — open

## The work

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Create the zero-import erasable-syntax `time-split.ts` leaf and enforce `TimeSplit` / `activeSpans` / `TestsLockBlock` validation in `telemetry.ts`
  - **READ:** `§ Package boundaries` in `docs/architecture.md`: leaf placement and `ledgers/` vs `commands/` import rules
  - **READ:** `§ Where tests live` in `docs/testing.md`: colocated `*.test.ts` unit convention
  - **CREATE:** `.bkit/core/engine/commands/workflow/time-split.ts`: zero-import pure leaf using erasable TypeScript syntax only (no `enum`, `namespace`, or parameter properties) and exporting `IDLE_GAP_MS` (`5 * 60_000`), `MARK_ROWS` (including `"test-span"`), `activeSpans`, `mergeSpans`, `subtractSpans`, `overlapMs`, `ownerStops`, `ownerWaitSpans`, `testAndLockSpans`, and `splitTimeWindow` (`agentWork`, `tests`, `lockWait`, `ownerWait`, `idle`, plus `activeIntervals` and residual-adjusted `agentWork` rounding)
  - **CREATE:** `.bkit/core/engine/commands/workflow/time-split.test.ts`: unit tests for five-way run and step partitioning, `activeIntervals` generation, `owner-pause` subtraction from `build-decision`, >5-minute tool-call immunity from `idle`, `idle: null` when transcripts are unmeasured, and residual rounding invariants
  - **UPDATE:** `TimeBlock` in `.bkit/core/engine/ledgers/telemetry.ts`: export `TimeSplit` and `TestsLockBlock`, add optional `split?: TimeSplit` and `activeSpans?: Array<[number, number]>` to `TimeBlock`, add optional `split?: TimeSplit` to `StepTime`, and add `testsLock?: TestsLockBlock` to `OutcomePayload`
  - **UPDATE:** `totalsProblem` in `.bkit/core/engine/ledgers/telemetry.ts`: check `agentWork + tests + lockWait + ownerWait + (idle ?? 0) === totalMinutes` within `0.5` min on `time.split` and `steps.byStep[*].split` and within `0.1 * Math.max(1, parts.length)` per part on `steps.total.split` summing `byStep[*].split`, check `time.activeSpans` is sorted disjoint within `[time.start, time.end]` and sums to `agentWork + tests + lockWait` within `0.5` min, and validate `testsLock` numeric fields in `validate`
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.test.ts`: unit tests (with required single-line `summary` on every `outcome` fixture) for `time.split`, `time.activeSpans`, `steps.*.split`, and `testsLock` validation and sum checks
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `time-split.ts` has zero imports and uses erasable TypeScript syntax only (loads under plain `node`, `tsx`, Vitest, and `tsc`, plus `pnpm build && node dist/cli.js help`), partitions any run or step window into the five parts summing to `totalMinutes` plus `activeIntervals`, `telemetry.ts` enforces split and `activeSpans` totals, and `time-split.test.ts` and `telemetry.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/time-split.test.ts` `partitions run and step windows into five parts and removes owner-pause from build-decision work` fails on `time-split.ts` not existing or leaving `owner-pause` inside `agentWork`
    - `.bkit/core/engine/commands/workflow/time-split.test.ts` `keeps long test and lock-wait spans out of idle and sets idle null when unmeasured` fails on >5-minute test or lock-wait tool calls counting as `idle` or unmeasured transcripts returning `0`
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `enforces time.split, activeSpans and steps.split totals against totalMinutes and accepts idle null` fails on `totalsProblem` accepting mismatched split or `activeSpans` sums

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Add Claude Code transcript idle reader in `run-facts.ts`, wire five-way splits into `workflows.ts`, and unify `bkit-harvest.mjs` onto `time-split.ts` and failed-outcome keys
  - **READ:** `§ PII` in `docs/security.md`: read numeric transcript timestamps only, never prompt text or paths
  - **READ:** `§ Package boundaries` in `docs/architecture.md`: retain both containing files and replace only duplicated definitions with shared imports/re-exports
  - **DELETE:** `MARK_ROWS` in `.bkit/core/engine/commands/workflow/run-facts.ts`: remove the local definition only; retain the containing file and import/re-export the shared definition
  - **DELETE:** `IDLE_GAP_MS` in `scripts/harvest/bkit-harvest.mjs`: remove the local definition only; retain the containing file and import/re-export the shared definition
  - **DELETE:** `MARK_ROWS` in `scripts/harvest/bkit-harvest.mjs`: remove the local definition only; import/re-export the shared definition
  - **DELETE:** `activeSpans` in `scripts/harvest/bkit-harvest.mjs`: remove the local definition only; import/re-export the shared definition
  - **DELETE:** `mergeSpans` in `scripts/harvest/bkit-harvest.mjs`: remove the local definition only; import/re-export the shared definition
  - **DELETE:** `overlapMs` in `scripts/harvest/bkit-harvest.mjs`: remove the local definition only; import/re-export the shared definition
  - **UPDATE:** `stepsBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: re-export `MARK_ROWS` from `./time-split.js`, add `claudeChatTimestamps` reading event timestamps from `<claudeDir>/projects/<project>/<session>.jsonl` plus `<session>/subagents/*.jsonl` (`null` on non-Claude hosts or missing transcripts; when `.bkit/core/engine/shared/chats.ts` exists, because #1208 landed first, build it on that reader's Claude Code records and open no chat file in `run-facts.ts`), add `testsLockBlock`, and accept optional `splitOpts` on `timeBlock` and `stepsBlock` (keeping single-argument `stepsBlock(rows)` omitting `split` so existing callers stay unchanged, summing raw per-kind milliseconds across `n > 1` step occurrences before rounding, and populating `time.split`, `time.activeSpans`, and `steps.*.split`)
  - **UPDATE:** `closeWorkflow` in `.bkit/core/engine/commands/workflow/workflows.ts`: compute `claudeChatTimestamps`, `time.split`, `time.activeSpans`, `steps.*.split`, and `testsLock` on both closed and failed (`failVerb`) outcome rows
  - **UPDATE:** `runRows` in `scripts/harvest/bkit-harvest.mjs`: replace duplicated `IDLE_GAP_MS`, `MARK_ROWS`, `activeSpans`, `mergeSpans`, and `overlapMs` with imports and re-exports from `../../.bkit/core/engine/commands/workflow/time-split.ts`, wire `ownerStops` into `ownerBlock()` (keeping `open: true, minutes: null` for non-`workflow-failed` runs per `bkit-harvest.test.mjs:3204-3208`) and `splitTimeWindow` into `runRows()` (keeping `time.activeMinutes` and `steps.*.activeMinutes` as `null` when `act === null` per `bkit-harvest.test.mjs:3199-3203`) so harvest `activeMinutes` excludes `ownerWait` and preserves >5-minute `tests` / `lockWait` spans, and update `joinSha`, `latestOutcomes`, `outcomeBySha`, and `runCheck` (keeping `if (!r.run?.parentSha || r.scan?.settled === false) continue` so pre-`#952` failed runs with `parentSha: null` neither flood `runOnly` nor crash `renderRunCheck`) to key `ending === "failed"` rows on `(repo, workflow, time.start)` without overwriting closed runs or raising false `Outcome only` mismatches
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: unit tests for `claudeChatTimestamps` (Claude main + subagents vs Antigravity/absent `idle: null`) and opt-in `timeBlock` / `stepsBlock` / `testsLockBlock` split builders (preserving existing single-argument `stepsBlock(rows)` assertions)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: end-to-end CLI tests verifying `bkit workflows close` and `bkit workflows fail` write `time.split`, `time.activeSpans`, `steps.*.split`, and `testsLock` on outcome rows
  - **UPDATE:** `scripts/harvest/bkit-harvest.test.mjs`: replace the regex test at line 3220 (`MARK_ROWS is the engine's`) with direct set/reference equality against `time-split.ts` / `run-facts.ts`, verify `runRows()` and `ownerBlock()` match `splitTimeWindow` on >5-minute test/lock spans, and verify `latestOutcomes`, `outcomeBySha`, and `runCheck` join failed outcome rows by `time.start`
  - **DEPENDS ON:** 2, 4
  - **DONE WHEN:** `bkit workflows close` and `bkit workflows fail` write `time.split`, `time.activeSpans`, `steps.*.split`, and `testsLock` (`idle` numeric on Claude Code transcripts, `null` otherwise), `bkit-harvest.mjs` computes active/owner splits through `time-split.ts` and joins `ending: "failed"` outcomes cleanly in `runCheck`, and `run-facts.test.ts`, `workflows.test.ts`, and `pnpm test:harvest` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `reads Claude main and subagent chat timestamps for idle and records null on other hosts` fails on `claudeChatTimestamps` missing and non-Claude runs lacking `idle: null`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied` fails on `timeBlock` and `stepsBlock` omitting `split` and `activeSpans`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows` fails on `closeWorkflow` and `failVerb` writing outcome rows without `time.split`, `time.activeSpans`, `steps.total.split`, or `testsLock`
    - `scripts/harvest/bkit-harvest.test.mjs` `shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module` fails on `MARK_ROWS` missing `"test-span"` and `runRows` counting >5-minute test/lock spans as idle
    - `scripts/harvest/bkit-harvest.test.mjs` `latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs` fails on `latestOutcomes` collapsing same-`parentSha` failed and closed rows and `runCheck` reporting failed outcomes as `outcomeOnly`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Compute build per-kind median/p90 splits and `tests`-lock concurrency advice in `analysis.ts` and render them in `stats.ts`
  - **READ:** `§ Conventions` in `docs/technology.md`: formatting and compact-table conventions (`markdownTable` under `<!-- prettier-ignore -->`)
  - **UPDATE:** `computeRunFigures` in `.bkit/core/engine/commands/analysis.ts`: add `buildTimeSplit: BuildTimeSplitStats` (median `p50` and `p90` per kind across non-failed workflow `build` outcome rows carrying `time.split`, `runs`, `idleMeasuredRuns`, leaving older unsplit rows and `ending === "failed"` rows out) and `testsLockBusy: TestsLockBusyStats` (across all workflow `build` outcome rows carrying `time.split` and `testsLock`, failed runs included: resolve scalar `slots` from the latest non-null run in the window, compute `activeWindowMinutes` and `peakConcurrentBuilds` from `mergeSpans` / endpoint sweep over `time.activeSpans` with fallback `[[time.start, time.end]]`, `heldMinutes`, slot-normalized `busyShare = activeWindowMinutes > 0 && slots !== null && slots > 0 ? heldMinutes / (activeWindowMinutes * slots) : null`, `queueMinutes`, `giveUps`, `testShare = heldMinutes / sum(agentWork + tests)`, and `queueingStartsAtBuilds = slots !== null && slots > 0 && testShare > 0 ? Math.max(1, Math.floor(slots / testShare)) : null` with a plain-English fallback `adviceLine` when `slots === null`, `slots <= 0`, `activeWindowMinutes <= 0`, or `testShare <= 0` so `NaN` and `Infinity` never appear)
  - **UPDATE:** `runFigureSections` in `.bkit/core/engine/commands/stats.ts`: render `### Build time split` (`Kind | Median (min) | p90 (min)` table + `Idle measured on M of N split build runs`) and `### Tests lock & concurrency` (busy-share, queue-time, give-ups table + computed concurrency advice line)
  - **UPDATE:** `.bkit/core/engine/commands/analysis.test.ts`: unit tests verifying p50/p90 per kind on non-failed split build rows, exclusion of pre-split and failed rows from `buildTimeSplit`, inclusion of failed rows in `testsLockBusy` via `time.activeSpans`, and `null`-slots / zero-`testShare` guards
  - **UPDATE:** `.bkit/core/engine/commands/stats.test.ts`: unit test verifying `.bkit/stats.md` renders `### Build time split` and `### Tests lock & concurrency` with the concurrency advice line
  - **DEPENDS ON:** 3, 4, 5
  - **DONE WHEN:** `bkit stats` computes and renders build per-kind median/p90, `idle` measured run counts, `tests`-lock busy share from `time.activeSpans`, total queue time, and concurrency advice line (with finite guards when `slots === null` or `testShare <= 0`) while keeping older unsplit rows out of split percentiles, and `analysis.test.ts` and `stats.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computes build five-way p50/p90, idle coverage, tests-lock busy share and concurrency advice` fails on `RunFigures` lacking `buildTimeSplit` and `testsLockBusy`
    - `.bkit/core/engine/commands/analysis.test.ts` `guards testsLockBusy against null slots and zero testShare and scopes buildTimeSplit to non-failed runs` fails on `queueingStartsAtBuilds` producing `NaN` or `Infinity` or `buildTimeSplit` mixing aborted failed builds into medians
    - `.bkit/core/engine/commands/stats.test.ts` `renders Build time split medians/p90s and Tests lock concurrency advice in .bkit/stats.md` fails on `buildRepoStats` omitting `### Build time split` and `queueing starts at about`

<!-- bkit:task 6 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Add `ending: "failed"`, closed-list `FAILURE_CAUSES`, `time.start` failed-outcome dedup identity, and failed-row exclusions in `workflowTelemetry` and `restateOutcome` — `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts`, `.bkit/core/engine/ledgers/telemetry.test.ts`, `.bkit/core/engine/commands/workflow/run-facts.test.ts`
- TASK 2 (group 1, done): Record failing step and closed-list `cause` on `workflow-failed`, emit `ending: "failed"` outcome rows in `bkit workflows fail`, and sync `.bkit/core/.bkit/cli.md` — `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/.bkit/cli.md`, `.bkit/core/engine/commands/workflow/workflows.test.ts`
- TASK 3 (group 1, done): Aggregate failed runs and `cause` counts in `analysis.ts` and render `### Failed runs` in `bkit stats` — `.bkit/core/engine/commands/analysis.ts`, `.bkit/core/engine/commands/stats.ts`, `.bkit/core/engine/commands/analysis.test.ts`, `.bkit/core/engine/commands/stats.test.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `validate` accepts `ending: "failed"` with a valid closed-list `cause` and rejects `ending: "failed"` with a missing or unknown `cause` or `cause` on non-failed endings | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| `identity` keeps two `ending: "failed"` outcome rows at the same `parentSha` with distinct `time.start` values distinct while keeping `done` → `close-failed` restatement on one key | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| `workflowTelemetry` excludes `ending: "failed"` outcome rows from the rolling close baseline and current close summary | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| `restateOutcome` ignores `ending: "failed"` outcome rows sharing `parentSha` with a closed run so CI restatement never copies `cause` or `failedStep` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| `bkit workflows fail` records `cause`, `parentSha`, `stepNumber`, `stepTitle`, and `lastStep` on `workflow-failed`, appends an `ending: "failed"` outcome row to `.bkit/stats.jsonl` (excluded from `handover --list-stray`), and skips both when `--token` is absent | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `bkit workflows fail` derives each closed-list `cause` (`max-attempts`, `rebase-conflict`, `deferred-blocked`, `ci-failed`, `lock-failed`, `summary-failed`, `step-error`) and honours an explicit `--cause` override while rejecting an unknown `--cause` with exit 2 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `bkit workflows handover --push` and `--flush` carry the failed run's `ending: "failed"` outcome row from a shared checkout into `.bkit/stats.jsonl` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `computeRunFigures` and `runFigureLines` report failed workflow runs, failure rate, and breakdown by `cause` without mixing `utility` rows into workflow figures or skewing completed-run elapsed stats | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 3 |
| `buildRepoStats` renders the `### Failed runs` section and cause table in `.bkit/stats.md` when failed outcome rows exist | Unit | `.bkit/core/engine/commands/stats.test.ts` | 3 |
| Shared `splitTimeWindow` partitions run and step windows into `agentWork`, `tests`, `lockWait`, `ownerWait`, and `idle` plus `activeIntervals`, subtracting `owner-pause` → `owner-answer` from `build-decision` work time and summing to `totalMinutes` | Unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` | 4 |
| Shared `splitTimeWindow` excludes recorded `tests`, `lockWait`, and `ownerWait` spans (and their immediate boundaries) from 5-minute chat-gap idle detection, and sets `idle: null` when transcripts are unmeasured | Unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` | 4 |
| `validate` enforces `time.split`, `time.activeSpans`, `steps.total.split`, and `steps.byStep[*].split` part sums against `totalMinutes` (within rounding) and accepts `idle: null` | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 4 |
| Claude transcript idle reader collects main-session (`<session>.jsonl`) and subagent (`subagents/*.jsonl`) event timestamps for Claude Code runs and returns `null` on Antigravity or when transcripts are absent | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
| `timeBlock`, `stepsBlock` (opt-in `split` preserving single-argument callers), and `testsLockBlock` populate `time.split`, `time.activeSpans`, `steps.byStep[*].split`, and `testsLock` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
| `bkit workflows close` and `bkit workflows fail` populate per-run `time.split`, `time.activeSpans`, per-step `steps.byStep[*].split`, and `testsLock` summary on outcome rows | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| `scripts/harvest/bkit-harvest.mjs` computes active spans and run step/owner splits via the shared engine `time-split.ts` module (`splitTimeWindow`, `ownerStops`, `MARK_ROWS`) with identical results, excluding >5-minute test/lock spans from idle | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 5 |
| `latestOutcomes`, `outcomeBySha`, and `runCheck` in `scripts/harvest/bkit-harvest.mjs` key `ending: "failed"` outcome rows by `time.start` without overwriting closed runs or reporting false `Outcome only` mismatches | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 5 |
| `computeRunFigures` computes median and p90 per time kind over non-failed split build runs, counts runs measuring `idle`, leaves older unsplit rows out of split percentiles, and derives `tests`-lock busy share from `time.activeSpans`, queue minutes, and concurrency threshold across all split build runs | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 6 |
| `computeRunFigures` guards `testsLockBusy` against `slots === null` and `testShare <= 0` (`queueingStartsAtBuilds: null` with fallback advice, never `NaN` or `Infinity`) | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 6 |
| `bkit stats` renders the build five-way time-split table (median, p90, and `idle` measured count) and the `tests`-lock busy-share concurrency advice line in `.bkit/stats.md` | Unit | `.bkit/core/engine/commands/stats.test.ts` | 6 |
