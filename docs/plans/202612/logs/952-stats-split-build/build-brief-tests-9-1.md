# Brief: group 9 — Challenge round 2 findings (tests)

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
- Group 7: Challenge round 2 findings — done
  - TASK 23: `bkit workflows fail` after a prior finished run inherits the previous run's `workflow-started` timestamp and rows, fabricating cross-run durations/timings and overwriting the earlier failed outcome row — done
  - TASK 24: `appendTestSpan` checks containment against `cwd` instead of the git checkout root, silently dropping `test-span` rows from subdirectory invocations (`bkit branches push`), and `pushOwnCommits` omits `rec.fid` on shared branches — done
  - TASK 25: Non-`tests` machine-lock status files contaminate `test-span` rows and overwrite `testsLock` slot counts and hold/wait/give-up totals — gaps carried by TASK 29 — done
  - TASK 26: `ending: "failed"` outcome rows with `time: null` fall through to the non-failed `parentSha` key in `bkit-harvest.mjs` `outcomeKey` and `runCheck`, overwriting `done` outcomes and corrupting `runCheck` counts — done
  - TASK 27: `timeBlock` and `stepsBlock` leave run start/end unanchored in `splitTimeWindow`, misclassifying single-event Claude Code runs as 100% `idle` (`activeSpans: []`) and active start/close tails within `IDLE_GAP_MS` as `idle` — done
- Group 8: Group 7 takeover fix — done
  - TASK 29: Take over and correct the non-`tests` lock outcome assertion in `junit.test.ts` so Task 25's non-`tests` lock gating test passes — done
- Group 9: Challenge round 2 findings — this group
  - TASK 28: `validate()` accepts `testsLock.slots: 0`, and `computeTestsLockBusy` lets non-positive `slots` overwrite valid positive slot counts and emits a contradictory `adviceLine` when `activeWindowMinutes === 0` with `heldMinutes > 0` — open

## The work

<!-- bkit:task 28 start -->

- [ ] **TASK 28:** `validate()` accepts `testsLock.slots: 0`, and `computeTestsLockBusy` lets non-positive `slots` overwrite valid positive slot counts and emits a contradictory `adviceLine` when `activeWindowMinutes === 0` with `heldMinutes > 0`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/telemetry.ts:2200` · **Round:** 2
  - **DONE WHEN:** `validate()` (`telemetry.ts:2200`) rejects `testsLock.slots` values below `1` (requiring a positive integer `>= 1` or `null`, matching `lib.ts:230`, `run-facts.ts:131`, and `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields), `computeTestsLockBusy` (`analysis.ts:852`) only updates `slots` when `Number.isInteger(lock.slots) && lock.slots >= 1`, and `computeTestsLockBusy` (`analysis.ts:891-905`) keeps `queueingStartsAtBuilds` and `adviceLine` consistent when `activeWindowMinutes <= 0` with `heldMinutes > 0` (either computing `adviceLine` from `testShare` without falsely claiming `"No tests-lock hold time recorded"`, or setting `queueingStartsAtBuilds = null` with an accurate active-window message).
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validate rejects outcome testsLock.slots equal to 0` fails on `validate()` returning `{ ok: true }` for an outcome row carrying `testsLock.slots: 0`
    - `.bkit/core/engine/commands/analysis.test.ts` `computeTestsLockBusy ignores non-positive slots and keeps queueingStartsAtBuilds consistent with adviceLine when activeWindowMinutes is zero` fails on a later row with `slots: 0` overwriting an earlier `slots: 2` and on `activeWindowMinutes === 0` with `heldMinutes > 0` returning a non-null `queueingStartsAtBuilds` alongside `"No tests-lock hold time recorded"`

<!-- bkit:task 28 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `validate` accepts `ending: "failed"` with a valid closed-list `cause` and rejects `ending: "failed"` with a missing or unknown `cause` or `cause` on non-failed endings | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| `identity` keeps two `ending: "failed"` outcome rows at the same `parentSha` with distinct `time.start` values distinct while keeping `done` → `close-failed` restatement on one key | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| `workflowTelemetry` excludes `ending: "failed"` outcome rows from the rolling close baseline and current close summary | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| `computeRunFigures` and `runFigureLines` report failed workflow runs, failure rate, and breakdown by `cause` without mixing `utility` rows into workflow figures or skewing completed-run elapsed stats | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 3 |
| `validate` enforces `time.split`, `time.activeSpans`, `steps.total.split`, and `steps.byStep[*].split` part sums against `totalMinutes` (within rounding) and accepts `idle: null` | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 4 |
| `computeRunFigures` computes median and p90 per time kind over non-failed split build runs, counts runs measuring `idle`, leaves older unsplit rows out of split percentiles, and derives `tests`-lock busy share from `time.activeSpans`, queue minutes, and concurrency threshold across all split build runs | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 6 |
| `computeRunFigures` guards `testsLockBusy` against `slots === null` and `testShare <= 0` (`queueingStartsAtBuilds: null` with fallback advice, never `NaN` or `Infinity`) | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 6 |
| validate rejects outcome testsLock.slots equal to 0 | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 28 |
| computeTestsLockBusy ignores non-positive slots and keeps queueingStartsAtBuilds consistent with adviceLine when activeWindowMinutes is zero | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 28 |
