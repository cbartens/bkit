# Brief: group 4 — Challenge round 1 findings (tests)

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
- Group 4: Challenge round 1 findings — this group
  - TASK 12: `stepsBlock` computes `steps.total.split` from unrounded raw ms against rounded `steps.total.totalMinutes`, causing `validate()` to reject engine-written `outcome` rows across many short steps and drop run telemetry — open
  - TASK 13: `claudeChatTimestamps` returns `[]` instead of `null` when Claude transcript files are unreadable, malformed, or lack `timestamp` fields, misclassifying 100% of remaining run wall clock as `idle` with `agentWork: 0` and empty `activeSpans` — open
  - TASK 14: `testsLockBlock` counts lock-free (`slots: null`) and `refused` `test-span` rows into `testsLock.heldMinutes`, inflating `busyShare` and distorting `tests`-lock concurrency advice on every build with lock-free file or static gates — open
  - TASK 15: `bkit branches push` omits `fid` when calling `appendTestSpan`, silently dropping all push `test-span` rows in any checkout with more than one `IN_PROGRESS` `status.jsonl` — open
  - TASK 16: `bkit tests base` omits `file` when calling `appendTestSpan`, silently dropping all `tests-base` `test-span` rows whenever more than one `IN_PROGRESS` `status.jsonl` exists in the repo — open
- Group 5: Challenge round 1 findings — next
  - TASK 17: Symlinked or traversal `--file` target lets `appendTestSpan` create or append to arbitrary files outside the repository — open
  - TASK 18: Path-traversal `--fid` in `bkit workflows fail` escapes `.worktrees/` and writes `.bkit/stats.jsonl` outside the repository — open
  - TASK 19: Crafted `step-done` row with `step: "__proto__"` in `status.jsonl` pollutes `Object.prototype` in `stepsBlock` — open
  - TASK 20: Crafted `step-done` row with `step: "__proto__"` in a harvested repo's `status.jsonl` pollutes `Object.prototype` across `bkit-harvest.mjs` — open
  - TASK 21: `splitTimeWindow` builds idle-anchoring `boundaries` from window-clipped spans instead of unclipped input spans, attributing active work across a `step-done` boundary to phantom `idle` — open
- Group 6: Challenge round 1 findings — later
  - TASK 22: `tests red`, `tests green`, and `tests base` hardcode `lockWaitMs: 0` and `testMs: ran.durationMs` after `runTestFile`, dropping lock-wait timings on lock-wrapped file runners, and `tests run` / `tests changed` charge `durationMs` to `testMs` on legacy `refused` exits — open

## The work

<!-- bkit:task 12 start -->
- [ ] **TASK 12:** `stepsBlock` computes `steps.total.split` from unrounded raw ms against rounded `steps.total.totalMinutes`, causing `validate()` to reject engine-written `outcome` rows across many short steps and drop run telemetry
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:304` · **Round:** 1
  - **DONE WHEN:** `stepsBlock` derives `steps.total.split` by summing the rounded per-step `byStep[*].split` values (and caps `roundRawSplit` overflow when rounded non-work parts exceed `totalMinutes` so each step split sums cleanly to `totalMinutes`), keeping `validate(outcomeRow)` and `totalsProblem(outcomeRow)` passing even across 12 or more short steps whose individual durations round to `0.0` min, per `.bkit/jsonl.md` § Shared Blocks and `docs/observability.md` § `[bkit-telemetry]` prefix.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `stepsBlock produces validate-clean total.split across many short steps without rounding drift` fails on `validate()` rejecting the outcome row with `totals: steps.total.split is 0, its parts sum to 0.6` across 12 short 2.9-second test steps.
<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->
- [ ] **TASK 13:** `claudeChatTimestamps` returns `[]` instead of `null` when Claude transcript files are unreadable, malformed, or lack `timestamp` fields, misclassifying 100% of remaining run wall clock as `idle` with `agentWork: 0` and empty `activeSpans`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:746` · **Round:** 1
  - **DONE WHEN:** `claudeChatTimestamps` returns `null` whenever zero timestamps are read in `[startMs, endMs]` (covering `EACCES` unreadable files, corrupt JSONL, and layout-changed transcripts where `readChatSync` logs a warning and returns empty records without throwing), so `timeBlock` and `stepsBlock` record `idle: null` and non-empty `activeSpans` per Plan Edge Case 1, Plan Assumption 1, `.bkit/jsonl.md` § Generic Fields, and `docs/observability.md` § `[bkit-telemetry]` prefix.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `claudeChatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps` fails on unreadable (`0o000`) and timestamp-less Claude transcript files returning `[]` and causing `timeBlock` to record `idle: 20`, `agentWork: 0`, and `activeSpans: []`.
<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->
- [ ] **TASK 14:** `testsLockBlock` counts lock-free (`slots: null`) and `refused` `test-span` rows into `testsLock.heldMinutes`, inflating `busyShare` and distorting `tests`-lock concurrency advice on every build with lock-free file or static gates
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:116` · **Round:** 1
  - **DONE WHEN:** `testsLockBlock` adds `heldMs` only for rows that actually held the `tests` lock (`slots` is an integer `>= 1` and `outcome !== "refused"`, also requiring `r.slots >= 1` when updating `slots`), keeping lock-free `tests-red`, `tests-green`, `tests-base`, lockless static gates, unmerged legacy lock scripts, and refused lock attempts out of `testsLock.heldMinutes` while retaining their execution time in `time.split.tests`, per `.bkit/jsonl.md` § Per-Kind Fields and `docs/migrations.md`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `testsLockBlock excludes lock-free null-slot and refused spans from heldMinutes` fails on lock-free (`slots: null`) and `refused` `test-span` rows inflating `testsLock.heldMinutes` from `1` to `6`.
<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->
- [ ] **TASK 15:** `bkit branches push` omits `fid` when calling `appendTestSpan`, silently dropping all push `test-span` rows in any checkout with more than one `IN_PROGRESS` `status.jsonl`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:1008` · **Round:** 1
  - **DONE WHEN:** `runPush` in `.bkit/core/engine/commands/workflow/branches.ts` passes `fid: branchFid(cwd)` to `appendTestSpan` (matching `tests-changed.ts:495`), so `bkit branches push` resolves the current feature branch's `status.jsonl` and writes its `branches-push` `test-span` row even when sibling `IN_PROGRESS` `status.jsonl` files exist under `docs/plans/`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `branches push records a test-span row when another IN_PROGRESS status log exists in the repo` fails on `resolveActiveRun` returning `undefined` and silently dropping the `branches-push` `test-span` row when a second `IN_PROGRESS` `status.jsonl` exists.
<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->
- [ ] **TASK 16:** `bkit tests base` omits `file` when calling `appendTestSpan`, silently dropping all `tests-base` `test-span` rows whenever more than one `IN_PROGRESS` `status.jsonl` exists in the repo
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:1033` · **Round:** 1
  - **DONE WHEN:** both `appendTestSpan` calls in `.bkit/core/engine/commands/workflow/tests-base.ts` (`diagnoseFailures` line 794 and `testsBaseVerb` line 1033) pass `file: statusPath` (already required by `--file`), so `resolveActiveRun` resolves that run's `docs/plans/*/logs/*/status.jsonl` directly even when sibling `IN_PROGRESS` runs exist, while keeping non-`docs/plans` root test fixtures untouched.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `tests base records a test-span row when another IN_PROGRESS status log exists in the repo` fails on `resolveActiveRun` returning `undefined` and silently dropping the `tests-base` `test-span` row when a second `IN_PROGRESS` `status.jsonl` exists.
<!-- bkit:task 16 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `restateOutcome` ignores `ending: "failed"` outcome rows sharing `parentSha` with a closed run so CI restatement never copies `cause` or `failedStep` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| Claude transcript idle reader collects main-session (`<session>.jsonl`) and subagent (`subagents/*.jsonl`) event timestamps for Claude Code runs and returns `null` on Antigravity or when transcripts are absent | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
| `timeBlock`, `stepsBlock` (opt-in `split` preserving single-argument callers), and `testsLockBlock` populate `time.split`, `time.activeSpans`, `steps.byStep[*].split`, and `testsLock` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
| `bkit tests run`, `bkit tests changed`, `bkit tests red`, `bkit tests green`, `bkit tests base`, and `bkit branches push` append `test-span` timing rows (start, end, `testMs`, `lockWaitMs`, `slots`, `outcome`) to the active run's `status.jsonl` — including exit-75 lock-wait give-ups (exit 81) — while keeping push receipts valid | Integration | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | 8 |
| `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` | Integration | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | 11 |
| stepsBlock produces validate-clean total.split across many short steps without rounding drift | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 12 |
| claudeChatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 13 |
| testsLockBlock excludes lock-free null-slot and refused spans from heldMinutes | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 14 |
| branches push records a test-span row when another IN_PROGRESS status log exists in the repo | Integration | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | 15 |
| tests base records a test-span row when another IN_PROGRESS status log exists in the repo | Integration | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | 16 |
| stepsBlock isolates Object.prototype from __proto__ and constructor step names | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 19 |
