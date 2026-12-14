Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1216-holistic-fix-edits-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/branches.test.ts` "scan-diff --since-step with --paths on the plan file finds a plan-only change" | passed-accepted | passed |
| 2 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Step 8 does not leave an uncommitted tasks tick plan edit before Step 9 plan scan-diff" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/steps.test.ts` "rolls back ticked plan file when writeStepRow throws during build-plan-verify finish" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/steps.test.ts` "emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/steps.test.ts` "returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header" | red | passed |

## Gaps

None.

## Already landed

- Task 1 `.bkit/core/engine/commands/workflow/branches.test.ts` "scan-diff --since-step with --paths on the plan file finds a plan-only change" — passed at the group's red, and the tests step accepted it: scanDiffVerb in .bkit/core/engine/commands/workflow/branches.ts:1766-1876 already combines --since-step with --paths (filtering the range diff without NOT_CODE exclusions when --code is not set); no red is due
