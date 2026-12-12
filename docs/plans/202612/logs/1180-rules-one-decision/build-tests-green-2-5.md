Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1180-rules-one-decision-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "build pause Recommended lines name a step" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "a headless tests-loop Stop reaches the handover" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "build exhausted limits take their recommendation without asking" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "build and debug unattended loops and used-up limits take their recommendation" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "the soak switch is recorded as a decision" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "a used-up merge limit with ask false stops with a handover" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "recommended merge Stop records its deciding step without confirming assumed items" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "build design and debug Recommended lines name a step" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "decision context reaches design and plan readers on every dispatch" | red | passed |
| 9 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "design prompts name the Decision order step and goal" | red | passed |
| 9 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "no source keeps a competing tie-break" | red | passed |
| 10 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "plan prompts and template name the Decision order step and goal" | red | passed |
| 10 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "no source keeps a competing tie-break" | red | passed |

## Gaps

None.
