Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1135-keep-next-labels-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/tools/instructions.test.ts` "auto failure label fallback reads labels before applying the delta" | red | passed |
| 12 | `.bkit/core/engine/tools/instructions.test.ts` "Tracker Integration label fallback matches the workflow-labels-transition clause" | red | passed |
| 13 | `.bkit/core/engine/tools/instructions.test.ts` "workflow-labels-transition fallback writes only the rule additions from an empty snapshot" | red | passed |
| 13 | `.bkit/core/engine/tools/instructions.test.ts` "phase-start label write keeps the snapshot when labels is null" | red | passed |
| 14 | `.bkit/core/engine/tools/instructions.test.ts` "auto Linear failure fallback writes labels and state in separate calls" | red | passed |

## Gaps

None.
