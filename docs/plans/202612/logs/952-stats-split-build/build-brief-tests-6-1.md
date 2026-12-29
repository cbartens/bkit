# Brief: group 6 — Challenge round 1 findings (tests)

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
- Group 6: Challenge round 1 findings — this group
  - TASK 22: `tests red`, `tests green`, and `tests base` hardcode `lockWaitMs: 0` and `testMs: ran.durationMs` after `runTestFile`, dropping lock-wait timings on lock-wrapped file runners, and `tests run` / `tests changed` charge `durationMs` to `testMs` on legacy `refused` exits — open

## The work

<!-- bkit:task 22 start -->

- [ ] **TASK 22:** `tests red`, `tests green`, and `tests base` hardcode `lockWaitMs: 0` and `testMs: ran.durationMs` after `runTestFile`, dropping lock-wait timings on lock-wrapped file runners, and `tests run` / `tests changed` charge `durationMs` to `testMs` on legacy `refused` exits
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:3957` · **Round:** 1
  - **DONE WHEN:** `tests red` (`tests.ts:3957`), `tests green` (`tests.ts:4202`), and `tests base` (`tests-base.ts:725, 1033`) forward `ran.lockWaitMs` and set `testMs` to `0` on `gave-up` / `refused` outcomes and `ran.lockStatus?.heldMs ?? Math.max(0, ran.durationMs - ran.lockWaitMs)` otherwise (leaving lock-free runs unchanged), and `tests run` (`tests.ts:3341`) and `tests changed` (`tests-changed.ts:490`) also set `spanTestMs = 0` when `status?.outcome === "refused"` on legacy 3-line lock status files.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal` fails on `tests red` and `tests green` writing `lockWaitMs: 0` and `testMs: ran.durationMs` even when `runTestFile` reads `wait_ms` and `outcome=gave-up` from `LOCAL_STACK_LOCK_STATUS_FILE`.

<!-- bkit:task 22 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 22 |
