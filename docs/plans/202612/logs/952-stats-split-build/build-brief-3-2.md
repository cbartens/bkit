# Brief: group 3 — Lock-wait status-file timings, workflow test-span emitters, machine-lock migration, and docs/dist sync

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
- Group 3: Lock-wait status-file timings, workflow test-span emitters, machine-lock migration, and docs/dist sync — this group
  - TASK 7: Write `outcome=acquired`, `wait_ms`, `held_ms`, and `slots` to `LOCAL_STACK_LOCK_STATUS_FILE` in `bkit-machine-lock.sh`, and parse them in `readLockStatus` — done
  - TASK 8: Emit `test-span` timing rows and enrich `test-run` rows across workflow test and push commands, including exit-75 lock-wait give-ups — open
  - TASK 9: Ship the idempotent `bkit-machine-lock.sh` upgrade migration in `core.ts` and register it in `docs/migrations.md` — done
  - TASK 10: Update shipped reference docs, rebuild `dist/` and mirrors via `pnpm bkit:generate` plus working-tree graphify refresh, and refresh `.bkit/stats.md` — done
  - TASK 11: Take over and fix the fixture setup in `tests-lock.integration.test.ts` so `tests changed`, `tests red`, `tests green`, `tests base`, and `branches push` test-span coverage runs end to end — open

## The work

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Emit `test-span` timing rows and enrich `test-run` rows across workflow test and push commands, including exit-75 lock-wait give-ups
  - **READ:** `§ Test reports` in `docs/testing.md`: `bkit:test:file` and `bkit:gate:*` runner boundaries
  - **READ:** `runPushGate` in `.bkit/core/engine/commands/ci/push-gate.ts`: confirm `forwardStatusTo` already forwards `LOCAL_STACK_LOCK_STATUS_FILE` to `branches.ts` and keep `runPushGate` read-only on the working tree so `runWithReceipt` (`cleanHead`), `checkLanding`, and `gateMerged` never see a dirtied `status.jsonl`
  - **UPDATE:** `underTestsLock` in `.bkit/core/engine/commands/workflow/junit.ts`: importing only `../lib.js` and `../../ledgers/status.js`, capture `startedAt`, `endedAt`, `durationMs`, `lockWaitMs`, and `slots` on `LockedRun` and lock-free `runTestFile`, and export `appendTestSpan` writing a `type: "test-span"` mark row (`workflow`, `step`, `at`, `startedAt`, `endedAt`, `testMs`, `lockWaitMs`, `outcome`, `slots`) unconditionally when given an explicit `--file` (`status`) + `workflow` (matching `appendTestRun`), while implicit callers without `--file` (`tests changed`, `tests base`, `branches push`, implicit `tests run`) resolve via `resolveActiveRun` and no-op when no `IN_PROGRESS` run exists
  - **UPDATE:** `appendTestRun` in `.bkit/core/engine/commands/workflow/tests.ts`: add `startedAt`, `durationMs`, `lockWaitMs`, and `slots` to completed local `test-run` rows, and emit `test-span` rows from `tests run` (including exit-81 lock-wait give-ups while still writing no `test-run` row on lock-wait), `tests red`, and `tests green` (keeping `tests red` and `tests green` lock-free with `lockWaitMs: 0`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-changed.ts`: emit `test-span` timing rows (including exit-81 lock-wait give-ups) when an active workflow run exists
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.ts`: emit `test-span` timing rows (`lockWaitMs: 0`) against the active feature worktree `top` (never the throwaway base checkout `tmp`) after `runTestFile` executes
  - **UPDATE:** `runPush` in `.bkit/core/engine/commands/workflow/branches.ts`: emit a single `test-span` timing row (`testMs = status.heldMs ?? 0`, `lockWaitMs = status.waitMs ?? 0`) when `status !== null` and an active workflow run exists, emitting nothing on lockless pushes (`status === null`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.test.ts`: update line `154` for `LockedRun` timing fields and add unit test verifying `appendTestSpan` is a silent no-op outside any `IN_PROGRESS` workflow run
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`: update line `305` so exit-81 `tests run --file` asserts zero `test-run` rows plus one `gave-up` `test-span` row, and add integration tests verifying `test-span` and `test-run` rows across `tests run` (exit-81 give-up and acquired retry), `tests changed`, `tests red`, `tests green`, `tests base`, and `branches push` (confirming push receipts stay valid)
  - **DEPENDS ON:** 5, 7
  - **DONE WHEN:** every workflow test and push execution (`tests run`, `tests changed`, `tests red`, `tests green`, `tests base`, `branches push`) appends `test-span` start/end/wait rows — including exit-75 give-ups — without dirtying `runPushGate` receipts or circular imports (`pnpm build && node dist/cli.js help`), and `junit.test.ts` and `tests-lock.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `appendTestSpan is a silent no-op when no IN_PROGRESS workflow run exists` fails on `appendTestSpan` missing or writing rows outside an active workflow run
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span lockWaitMs on an exit-75 give-up and testMs plus lockWaitMs on the retry` fails on exit-81 `bkit tests run` writing no `test-span` row to `status.jsonl`
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` fails on `tests changed`, `tests red`, `tests green`, `tests base`, and `branches push` leaving zero `test-span` rows in `status.jsonl`

<!-- bkit:task 8 end -->

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Take over and fix the fixture setup in `tests-lock.integration.test.ts` so `tests changed`, `tests red`, `tests green`, `tests base`, and `branches push` test-span coverage runs end to end
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`: seed the required unconsumed `step-done` `build-plan-tests` group 1 row in `status.jsonl` before `bkit tests red --group=1`, pass `--gate=${GATE}` to `ci push-gate` in the fixture pre-push hook, and keep the working tree clean before `branches push` so `runPushGate` writes the push receipt alongside the `test-span` row
  - **DEPENDS ON:** 8
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` passes without weakening any assertion on the five `test-span` emitters or push receipt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` fails on the broken fixture setup and passes once the fixture seeds `build-plan-tests`, passes `--gate=${GATE}`, and commits/cleans logs before `branches push`

<!-- bkit:task 11 end -->

### Earlier tasks this group depends on

- TASK 5 (group 2, done): Add Claude Code transcript idle reader in `run-facts.ts`, wire five-way splits into `workflows.ts`, and unify `bkit-harvest.mjs` onto `time-split.ts` and failed-outcome keys — `.bkit/core/engine/commands/workflow/run-facts.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`, `scripts/harvest/bkit-harvest.mjs`, `.bkit/core/engine/commands/workflow/run-facts.test.ts`, `.bkit/core/engine/commands/workflow/workflows.test.ts`, `scripts/harvest/bkit-harvest.test.mjs`
- TASK 7 (group 3, done): Write `outcome=acquired`, `wait_ms`, `held_ms`, and `slots` to `LOCAL_STACK_LOCK_STATUS_FILE` in `bkit-machine-lock.sh`, and parse them in `readLockStatus` — `.bkit/templates/scripts/ci/bkit-machine-lock.sh`, `scripts/ci/bkit-machine-lock.sh`, `.bkit/core/engine/commands/lib.ts`, `.bkit/core/engine/commands/lib.test.ts`, `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts`

Reuse Inventory rows left out: 0; Architecture entries left out: 1 — read them in docs/plans/202612/952-stats-split-build-plan.md § Reuse Inventory and § Architecture & Component Changes.
