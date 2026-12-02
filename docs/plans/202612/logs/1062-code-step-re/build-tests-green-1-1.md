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
| 1 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red after a group code step until a new build-plan-tests row reopens the group" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red after holistic or failure remediation without an open build-plan-tests row" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish" | red | passed |

## Gaps

None.
