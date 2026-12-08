Verdict: PASS
Failures: 0
Fixable: false
Tasks: 6, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

All three Group 3 tasks (TASK 6, TASK 7, TASK 8) satisfy their `DONE WHEN` and `TEST FIRST` requirements against `build-diff-3-1.md` (`partial: false`) and `build-tests-green-3-1.md` (`Enforced: true`, `Verdict: PASS`, `0` gaps, `0` unproven):

- **TASK 6:** `stepsCommand.verbs.done.run` in `.bkit/core/engine/commands/workflow/steps.ts` rejects `workflow === "build" && step === PLAN_TESTS_STEP` with `CommandError(EXIT.USAGE, ...)` (exit 2) before `writeStepRow` or committing; `requireOpenPlanTestsStep` in `.bkit/core/engine/commands/workflow/tests.ts` retains `if (r.uncommitted === true) continue`; Task 2's integration test in `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` (updated via Group 4 takeover) asserts `steps done` exit 2 and exercises an uncommitted `steps finish --step=build-plan-tests --commit=none` row; both new `TEST FIRST` tests were proven red and passed.
- **TASK 7:** `finish` in `.bkit/core/engine/commands/workflow/steps.ts` persists `extras.loosened = fields.Loosened` on `build-plan-verify` rows and runs `requireUnprovenOrLoosenedPlanTests` for `workflow === "build" && step === PLAN_TESTS_STEP` (covering both `--commit=auto` and `--commit=none`) before writing or committing, refusing with exit 2 when the active workflow-managed run already has a `DONE` `build-tests-red` row for `group`, all open tasks' `TEST FIRST` tests in `group` have proven baselines in `lockBaselines` (or `enforced === false`), and no subsequent `build-plan-verify` row for `group` records a non-`"none"` `Loosened` value (from `row.loosened` or the verify artifact header), while preserving bare fixtures, first runs, unproven retries, new/takeover tasks, and `Loosened` restores; both new `TEST FIRST` tests were proven red and passed.
- **TASK 8:** `statusRowIdentity` in `.bkit/core/engine/commands/workflow/tests.ts` includes `group`, `status`, and `uncommitted` in its `step-done` deduplication key so verbatim union-merge duplicates still collapse while same-second, same-`parentSha` uncommitted/committed, cross-group, and `DONE`/`FAILED` `build-plan-tests` rows stay distinct; its `TEST FIRST` test in `.bkit/core/engine/commands/workflow/tests.test.ts` was proven red and passed.
- Compiled `dist/commands/workflow/steps.js`, `dist/commands/workflow/tests.js`, `.bkit/core/.bkit/cli.md`, `.bkit/cli.md`, and `.bkit/version` match the source edits.

## Identified Gaps Log

None
