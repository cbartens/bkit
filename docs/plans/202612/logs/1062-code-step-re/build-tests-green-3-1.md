Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1062-code-step-re-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "blocks a code step from reopening tests red with a committed steps done build-plan-tests row" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/steps.test.ts` "refuses steps done for build-plan-tests in the build workflow" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/steps.test.ts` "refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second" | red | passed |

## Gaps

None.
