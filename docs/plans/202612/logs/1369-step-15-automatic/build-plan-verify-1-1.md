Verdict: CONCERNS
Failures: 4
Fixable: true
Tasks: 1, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Decision record `docs/plans/202612/logs/1369-step-15-automatic/build-decision-1-1.md` records owner Q191 A (plan review acceptance); no verification gaps are accepted by any decision record. `scripts/gate/bkit-text-ceiling.json` is unchanged (not required in Group 1).
- Test-first audit (`build-tests-green-1-1.md`): `Enforced: true`, `Verdict: CONCERNS`, `Gaps: 3`, `Unproven: 0` (no `Taken over`, `Updated tests`, or `Already landed` entries).
- **Tasks satisfied (`1, 4`):** Task 1 (`test-identity.ts`, `tests.ts` re-exports, `plan-blocks.ts`, `conventions.test.ts` 16/16 pass) and Task 4 (`test-proof.ts` cycle-free with zero imports from `tests.ts`/`context.ts`, `scrub-secrets.ts` canonical fence helpers, `node dist/cli.js help` exit 0, `conventions.test.ts` 16/16, `cli-doc.test.ts` 7/7, `agent-wording.test.ts` 15/15, all 6 Task 4 tests pass) meet every `DONE WHEN` check with zero gaps.
- **Task 2 gaps (`Fixable: true`):** (1) Planned `TEST FIRST` test `captures scrubbed bounded failureMessage and failureDetail on tests red` fails (exit 2) because its fixture omits an unconsumed `build-plan-tests` `step-done` row for group 1 (`requireOpenPlanTestsStep`); fixable via planned-test takeover. (2) `lockBaselines` in `tests.ts` does not update `newestBlob` on `red-replayed` rows, and `touchedTests` line 1127 changed `if (block === null)` to `if (t.block === undefined)`, breaking 5 existing tests in `tests.test.ts` (6/306 failed in `build-tests-green-1-1.md`, including line 4767). Note: restoring `if (block === null)` also affects `test-proof.integration.test.ts` `setupReplayRepo()` unless `history only` is actually edited or marked non-proven.
- **Task 3 gap (`Fixable: true`):** Planned `TEST FIRST` test `terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly` in `junit.test.ts` fails at line 1081 (reproduced live: 31 passed, 1 failed) because `PROCESS_GROUP_WATCHDOG` in `junit.ts` calls `killGroup("SIGKILL")` and exits 124 immediately on `child` exit without waiting for `-child.pid` to terminate. Also note `runToLog` computes `protectedArgv = testCommand(argv)` (line 237) but spawns `argv` (line 244) in the `timeoutMs` branch.
- **Task 5 gap (`Fixable: true`):** `bkit tests replay --apply` code and all 4 unit tests pass, but the planned integration test in `test-proof.integration.test.ts` invokes `bkit decisions pending --file=${statusPath}` and reads `pending.json?.pending`, whereas `bkit decisions pending` requires `--fid` and `--month` and outputs `{ items, count }` (verified via `node dist/cli.js decisions pending --help`); fixable via planned-test takeover.

## Identified Gaps Log
TASK 2: `.bkit/core/engine/commands/workflow/tests.test.ts` `captures scrubbed bounded failureMessage and failureDetail on tests red` — not-green — Fixable: true
TASK 2: `.bkit/core/engine/commands/workflow/tests.ts` — `lockBaselines` omits `newestBlob` update on `red-replayed` rows and `touchedTests` line 1127 (`if (t.block === undefined)`) broke 5 existing tests in `tests.test.ts` — Fixable: true
TASK 3: `.bkit/core/engine/commands/workflow/junit.test.ts` `terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly` — not-green — Fixable: true
TASK 5: `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` `clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven` — not-green — Fixable: true
