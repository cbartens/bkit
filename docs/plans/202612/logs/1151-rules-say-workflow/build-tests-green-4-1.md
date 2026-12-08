Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1151-rules-say-workflow-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/tools/instructions.test.ts` "the Step 7 test and code writers read the decision file that records a Fix now" | red | passed |
| 10 | `.bkit/core/engine/tools/instructions.test.ts` "a debug fix prompt carries no opt-out permission it cannot check against a decision record" | red | passed |
| 11 | `.bkit/core/engine/tools/instructions.test.ts` "every Fix code not gates carrier takes a Fix now only from bkit decisions answers on a decision file in its Read" | red | passed |
| 11 | `.bkit/core/engine/tools/instructions.test.ts` "build Step 7 test and code spawns read the decision file" | red | passed |

## Gaps

None.
