# Brief: group 7 — Challenge round 2 findings (tests)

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
- Group 2: Five-way time split, Claude transcript idle reader, harvest parity, and concurrency advice — done
  - TASK 4: Create the zero-import erasable-syntax `time-split.ts` leaf and enforce `TimeSplit` / `activeSpans` / `TestsLockBlock` validation in `telemetry.ts` — done
  - TASK 5: Add Claude Code transcript idle reader in `run-facts.ts`, wire five-way splits into `workflows.ts`, and unify `bkit-harvest.mjs` onto `time-split.ts` and failed-outcome keys — done
  - TASK 6: Compute build per-kind median/p90 splits and `tests`-lock concurrency advice in `analysis.ts` and render them in `stats.ts` — done
- Group 3: Lock-wait status-file timings, workflow test-span emitters, machine-lock migration, and docs/dist sync — done
  - TASK 7: Write `outcome=acquired`, `wait_ms`, `held_ms`, and `slots` to `LOCAL_STACK_LOCK_STATUS_FILE` in `bkit-machine-lock.sh`, and parse them in `readLockStatus` — done
  - TASK 8: Emit `test-span` timing rows and enrich `test-run` rows across workflow test and push commands, including exit-75 lock-wait give-ups — done
  - TASK 9: Ship the idempotent `bkit-machine-lock.sh` upgrade migration in `core.ts` and register it in `docs/migrations.md` — done
  - TASK 10: Update shipped reference docs, rebuild `dist/` and mirrors via `pnpm bkit:generate` plus working-tree graphify refresh, and refresh `.bkit/stats.md` — done
  - TASK 11: Take over and fix the fixture setup in `tests-lock.integration.test.ts` so `tests changed`, `tests red`, `tests green`, `tests base`, and `branches push` test-span coverage runs end to end — done
- Group 4: Challenge round 1 findings — done
  - TASK 12: `stepsBlock` computes `steps.total.split` from unrounded raw ms against rounded `steps.total.totalMinutes`, causing `validate()` to reject engine-written `outcome` rows across many short steps and drop run telemetry — done
  - TASK 13: `claudeChatTimestamps` returns `[]` instead of `null` when Claude transcript files are unreadable, malformed, or lack `timestamp` fields, misclassifying 100% of remaining run wall clock as `idle` with `agentWork: 0` and empty `activeSpans` — done
  - TASK 14: `testsLockBlock` counts lock-free (`slots: null`) and `refused` `test-span` rows into `testsLock.heldMinutes`, inflating `busyShare` and distorting `tests`-lock concurrency advice on every build with lock-free file or static gates — done
  - TASK 15: `bkit branches push` omits `fid` when calling `appendTestSpan`, silently dropping all push `test-span` rows in any checkout with more than one `IN_PROGRESS` `status.jsonl` — done
  - TASK 16: `bkit tests base` omits `file` when calling `appendTestSpan`, silently dropping all `tests-base` `test-span` rows whenever more than one `IN_PROGRESS` `status.jsonl` exists in the repo — done
- Group 5: Challenge round 1 findings — done
  - TASK 17: Symlinked or traversal `--file` target lets `appendTestSpan` create or append to arbitrary files outside the repository — done
  - TASK 18: Path-traversal `--fid` in `bkit workflows fail` escapes `.worktrees/` and writes `.bkit/stats.jsonl` outside the repository — done
  - TASK 19: Crafted `step-done` row with `step: "__proto__"` in `status.jsonl` pollutes `Object.prototype` in `stepsBlock` — done
  - TASK 20: Crafted `step-done` row with `step: "__proto__"` in a harvested repo's `status.jsonl` pollutes `Object.prototype` across `bkit-harvest.mjs` — done
  - TASK 21: `splitTimeWindow` builds idle-anchoring `boundaries` from window-clipped spans instead of unclipped input spans, attributing active work across a `step-done` boundary to phantom `idle` — done
- Group 6: Challenge round 1 findings — done
  - TASK 22: `tests red`, `tests green`, and `tests base` hardcode `lockWaitMs: 0` and `testMs: ran.durationMs` after `runTestFile`, dropping lock-wait timings on lock-wrapped file runners, and `tests run` / `tests changed` charge `durationMs` to `testMs` on legacy `refused` exits — done
- Group 7: Challenge round 2 findings — this group
  - TASK 23: `bkit workflows fail` after a prior finished run inherits the previous run's `workflow-started` timestamp and rows, fabricating cross-run durations/timings and overwriting the earlier failed outcome row — open
  - TASK 24: `appendTestSpan` checks containment against `cwd` instead of the git checkout root, silently dropping `test-span` rows from subdirectory invocations (`bkit branches push`), and `pushOwnCommits` omits `rec.fid` on shared branches — open
  - TASK 25: Non-`tests` machine-lock status files contaminate `test-span` rows and overwrite `testsLock` slot counts and hold/wait/give-up totals — open
  - TASK 26: `ending: "failed"` outcome rows with `time: null` fall through to the non-failed `parentSha` key in `bkit-harvest.mjs` `outcomeKey` and `runCheck`, overwriting `done` outcomes and corrupting `runCheck` counts — open
  - TASK 27: `timeBlock` and `stepsBlock` leave run start/end unanchored in `splitTimeWindow`, misclassifying single-event Claude Code runs as 100% `idle` (`activeSpans: []`) and active start/close tails within `IDLE_GAP_MS` as `idle` — open
- Group 8: Challenge round 2 findings — next
  - TASK 28: `validate()` accepts `testsLock.slots: 0`, and `computeTestsLockBusy` lets non-positive `slots` overwrite valid positive slot counts and emits a contradictory `adviceLine` when `activeWindowMinutes === 0` with `heldMinutes > 0` — open

## The work

<!-- bkit:task 23 start -->
- [ ] **TASK 23:** `bkit workflows fail` after a prior finished run inherits the previous run's `workflow-started` timestamp and rows, fabricating cross-run durations/timings and overwriting the earlier failed outcome row
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:443` · **Round:** 2
  - **DONE WHEN:** `failState` (`workflows.ts:443-456`) and `appendFailedOutcome` (`workflows.ts:505-510`) inspect the `status.jsonl` rows preceding the newly appended `workflow-failed` row and only bind `startAt`/`runRowsOf`/`lastStep` when the latest run of `workflow` was `IN_PROGRESS` (no `workflow-done` or `workflow-failed` after its `workflow-started`); when no run of `workflow` is `IN_PROGRESS` (for example a retry failing in Step 1 after `locks acquire` and before `workflows start`), `workflow-failed` omits stale `lastStep` and `appendFailedOutcome` writes `time: null` with empty `runRowsOf` so prior runs' `steps`, `lines`, and `testsLock` are never double-counted and earlier `failed:<start>` outcome rows are never overwritten on fold (per `.bkit/core/.bkit/jsonl.md` § Identity / Dedup and `docs/observability.md` § `[bkit-telemetry]` prefix).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row` fails on `workflows fail` binding a post-lock, pre-start retry failure to the earlier failed run's `workflow-started` timestamp, copying its `lastStep`/`steps`/`testsLock`, and overwriting its folded outcome row in `.bkit/stats.jsonl`
<!-- bkit:task 23 end -->

<!-- bkit:task 24 start -->
- [ ] **TASK 24:** `appendTestSpan` checks containment against `cwd` instead of the git checkout root, silently dropping `test-span` rows from subdirectory invocations (`bkit branches push`), and `pushOwnCommits` omits `rec.fid` on shared branches
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/junit.ts:176` · **Round:** 2
  - **DONE WHEN:** `appendTestSpan` (`junit.ts:159-178`) validates `publishTargetProblem` and `checkoutRelPath` against the resolved checkout root (`active.bookRoot` for implicit calls, or `git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd` for explicit calls) while still refusing leaf symlinks and paths outside that checkout root (per `docs/security.md` § Input validation), and `runPush` (`branches.ts:995-1018`) resolves `top = topLevel(cwd)` and accepts an optional `fid` that `pushOwnCommits` (`branches.ts:1356`) supplies as `rec.fid` so shared-branch `dev` pushes do not silently drop `branches-push` `test-span` rows when another `IN_PROGRESS` `status.jsonl` exists in the repo (per `docs/data-schema.md` § Checkout records).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `appendTestSpan records test-span when called from a git checkout subdirectory while still refusing escapes outside the checkout root` fails on `appendTestSpan` returning `null` when `cwd` is a subdirectory of the git checkout containing an active `docs/plans/.../status.jsonl`
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs` fails on `pushBranch` dropping the `branches-push` `test-span` row when called from a subdirectory or on `dev` with a second `IN_PROGRESS` status log
<!-- bkit:task 24 end -->

<!-- bkit:task 25 start -->
- [ ] **TASK 25:** Non-`tests` machine-lock status files contaminate `test-span` rows and overwrite `testsLock` slot counts and hold/wait/give-up totals
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/junit.ts:109` · **Round:** 2
  - **DONE WHEN:** `underTestsLock` (`junit.ts:107-110`), `resolveSpanTestMs` (`junit.ts:144-152`), `runTestFile` (`junit.ts:609-622`), `runPush` (`branches.ts:1007-1017`), and the test-runner span writers (`tests.ts:3360, 3968, 4213`, `tests-changed.ts:499`, `tests-base.ts:732, 1044`) gate `waitMs`, `heldMs`, `slots`, and `outcome` on `status?.lock === "tests"` (matching `classifyLockOutcome` in `lib.ts:247` and `.bkit/core/.bkit/templates.md` § Machine lock) so a status file written by another lock (`lock=database` or unnamed local stack lock `lock=`) never injects `slots: 1`, `waitMs`, `heldMs`, or `giveUps` into `test-span` or `testsLock` (`run-facts.ts:121-160`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files` fails on `underTestsLock` returning `lockWaitMs` and `slots: 1` and `resolveSpanTestMs` zeroing `testMs` when `LOCAL_STACK_LOCK_STATUS_FILE` records `lock=database`
<!-- bkit:task 25 end -->

<!-- bkit:task 26 start -->
- [ ] **TASK 26:** `ending: "failed"` outcome rows with `time: null` fall through to the non-failed `parentSha` key in `bkit-harvest.mjs` `outcomeKey` and `runCheck`, overwriting `done` outcomes and corrupting `runCheck` counts
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/harvest/bkit-harvest.mjs:3901` · **Round:** 2
  - **DONE WHEN:** `outcomeKey` (`scripts/harvest/bkit-harvest.mjs:3366-3372`) and `checkKey` (`scripts/harvest/bkit-harvest.mjs:3900-3906`) always namespace `ending: "failed"` rows under `failed` using `row.time?.start ?? row.run?.parentSha` (matching `telemetry.ts:985`, `latestOutcomes` at `bkit-harvest.mjs:2417`, and `.bkit/core/.bkit/jsonl.md` § Identity / Dedup) so an `ending: "failed"` outcome row with `time: null` never collides with a `done` run/outcome sharing `run.parentSha`, never overwrites `done` outcomes in `outcomeBySha`, and never double-counts `both` or hides mismatches in `runCheck`.
  - **TEST FIRST:**
    - `scripts/harvest/bkit-harvest.test.mjs` `runCheck and renderReport keep failed outcome rows with time null separate from done runs sharing parentSha` fails on `runCheck` double-counting `both` (and omitting the unmatched failed outcome from `outcomeOnly`) and `renderReport` overwriting the `done` outcome in `outcomeBySha` when a failed outcome with `time: null` shares `parentSha` with a `done` run
<!-- bkit:task 26 end -->

<!-- bkit:task 27 start -->
- [ ] **TASK 27:** `timeBlock` and `stepsBlock` leave run start/end unanchored in `splitTimeWindow`, misclassifying single-event Claude Code runs as 100% `idle` (`activeSpans: []`) and active start/close tails within `IDLE_GAP_MS` as `idle`
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:94` · **Round:** 2
  - **DONE WHEN:** `splitTimeWindow` (`time-split.ts:329-349`), `timeBlock` (`run-facts.ts:94-101`), and `stepsBlock` (`run-facts.ts:267-274`) anchor the run's `[runStart, runEnd]` boundary points when `chatTimestamps` is non-empty (using the same run bounds across `timeBlock` and every step in `stepsBlock` to preserve step-to-run additivity), so a short Claude Code run with one inside-window timestamp and active start/close tails within `IDLE_GAP_MS` (5 min) are counted as `agentWork` (matching `bkit-harvest.mjs` full-transcript spans per `docs/observability.md` § Harvest — every repo, every chat) while start/end gaps exceeding `IDLE_GAP_MS` and empty `chatTimestamps: []` remain `idle`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `timeBlock and stepsBlock keep single-event runs and within-5-minute start/close tails out of idle while preserving longer boundary idle gaps` fails on `timeBlock` recording `agentWork: 0`, `idle: 3`, and `activeSpans: []` for a 3-minute run with one inside-window chat timestamp and classifying 2-minute leading/trailing active tails as `idle`
<!-- bkit:task 27 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `restateOutcome` ignores `ending: "failed"` outcome rows sharing `parentSha` with a closed run so CI restatement never copies `cause` or `failedStep` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| `bkit workflows fail` records `cause`, `parentSha`, `stepNumber`, `stepTitle`, and `lastStep` on `workflow-failed`, appends an `ending: "failed"` outcome row to `.bkit/stats.jsonl` (excluded from `handover --list-stray`), and skips both when `--token` is absent | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `bkit workflows fail` derives each closed-list `cause` (`max-attempts`, `rebase-conflict`, `deferred-blocked`, `ci-failed`, `lock-failed`, `summary-failed`, `step-error`) and honours an explicit `--cause` override while rejecting an unknown `--cause` with exit 2 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `bkit workflows handover --push` and `--flush` carry the failed run's `ending: "failed"` outcome row from a shared checkout into `.bkit/stats.jsonl` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| Claude transcript idle reader collects main-session (`<session>.jsonl`) and subagent (`subagents/*.jsonl`) event timestamps for Claude Code runs and returns `null` on Antigravity or when transcripts are absent | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
| `timeBlock`, `stepsBlock` (opt-in `split` preserving single-argument callers), and `testsLockBlock` populate `time.split`, `time.activeSpans`, `steps.byStep[*].split`, and `testsLock` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
| `bkit workflows close` and `bkit workflows fail` populate per-run `time.split`, `time.activeSpans`, per-step `steps.byStep[*].split`, and `testsLock` summary on outcome rows | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| `scripts/harvest/bkit-harvest.mjs` computes active spans and run step/owner splits via the shared engine `time-split.ts` module (`splitTimeWindow`, `ownerStops`, `MARK_ROWS`) with identical results, excluding >5-minute test/lock spans from idle | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 5 |
| `latestOutcomes`, `outcomeBySha`, and `runCheck` in `scripts/harvest/bkit-harvest.mjs` key `ending: "failed"` outcome rows by `time.start` without overwriting closed runs or reporting false `Outcome only` mismatches | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 5 |
| `appendTestSpan` is a silent no-op outside any `IN_PROGRESS` workflow run and `underTestsLock` captures lock/wall timings without breaking lockless callers | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 8 |
| stepsBlock produces validate-clean total.split across many short steps without rounding drift | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 12 |
| claudeChatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 13 |
| testsLockBlock excludes lock-free null-slot and refused spans from heldMinutes | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 14 |
| appendTestSpan refuses leaf symlinks and out-of-checkout paths without creating or modifying targets | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 17 |
| workflows fail rejects path-traversal --fid before touching parent directories or writing stats.jsonl outside the repo | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 18 |
| stepsBlock isolates Object.prototype from __proto__ and constructor step names | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 19 |
| runRows isolates Object.prototype from __proto__ and constructor step names | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 20 |
| workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 23 |
| appendTestSpan records test-span when called from a git checkout subdirectory while still refusing escapes outside the checkout root | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 24 |
| pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 24 |
| underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 25 |
| runCheck and renderReport keep failed outcome rows with time null separate from done runs sharing parentSha | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 26 |
| timeBlock and stepsBlock keep single-event runs and within-5-minute start/close tails out of idle while preserving longer boundary idle gaps | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 27 |
