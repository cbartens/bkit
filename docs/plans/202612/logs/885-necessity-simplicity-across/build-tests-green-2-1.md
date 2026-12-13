Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/885-necessity-simplicity-across-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "every smallest-change CRITICAL line routes the choice to an owner question" | red | passed |
| 7 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "a smallest-change review caveat reaches the owner as a question, never as an applied edit" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "the Grill's smaller-change question defaults to the issue as written" | red | passed |
| 9 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked" | red | passed |
| 10 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause" | red | passed |

## Gaps

None.
