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
| 6 | `.bkit/core/engine/tools/instructions.test.ts` "a gap the fix step refused as forbidden names one file and one rule, and Fix now adds that opt-out line" | red | passed |
| 7 | `.bkit/core/engine/tools/instructions.test.ts` "every Fix code not gates carrier adds an opt-out only on a recorded Fix now answer naming the exact file and rule" | red | passed |
| 8 | `.bkit/core/engine/tools/instructions.test.ts` "Fix code not gates names the manager as a confirmer and carries no workflow sentence" | red | passed |

## Gaps

None.
