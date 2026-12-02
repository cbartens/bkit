Verdict: PASS
Failures: 0
Fixable: false
Tasks: 2, 3, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Verified Tasks 2, 3, 4, and 5 against `build-brief-2-1.md`, `build-diff-2-1.md` (`partial: false`, 644 lines), `.bkit/core/engine/commands/workflow/tests.ts`, `.bkit/core/engine/ledgers/status.ts`, and `build-tests-green-2-1.md` (`Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, all 5/5 `TEST FIRST` tests red -> passed).
- Task 2: `requireOpenPlanTestsStep` skips `build-plan-tests` rows with `r.uncommitted === true` while keeping committed (`uncommitted: false` or omitted) `DONE`/omitted-status rows open; proven by both unit (`tests.test.ts`) and integration (`planned-test-lock.integration.test.ts`) `TEST FIRST` tests.
- Task 3: `requireOpenPlanTestsStep` marks `workflow-done` and `workflow-failed` runs as managed and resets `open = false` on both terminal row types before any blob/log/status writes; proven by `tests.test.ts`.
- Task 4: `requireOpenPlanTestsStep` resets `open = false` on `workflow-done`, `workflow-failed`, and any `step-done` row other than a committed matching-group `build-plan-tests` row (including `build-plan-verify` and another group's `build-plan-tests`); proven by `tests.test.ts`.
- Task 5: `statusRowIdentity` matches `identity` in `.bkit/core/engine/ledgers/status.ts`, and `orderWorkflowRows` deduplicates timestamped rows and stably sorts them by `at` while preserving untimestamped synthetic rows in place before slicing the active run; proven by `tests.test.ts`.
- Non-lock spot-checks passed: `pnpm bkit:check:dist` (exit 0), `pnpm bkit:text:ceiling check` (exit 0), and `BKIT_ENGINE_JOURNAL=off node dist/cli.js check` (exit 0, 0 writes, 0 blockers).

## Identified Gaps Log

None.
