Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1238-plan-design-reviews-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 17 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Step 11 review check single-quotes FINDING_KEY, CHECK_WHY and CHECK_RUN to prevent shell expansion" | red | passed |
| 18 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build review check command single-quotes FINDING_KEY, CHECK_WHY, CHECK_RUN and EVIDENCE_FILE to prevent shell expansion" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish plan-review keeps finding title and location words that only match a non-secret session env value" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "metaFields keeps a backticked Prior after an Evidence code span that ends in a backslash" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "parseSectionFindings keeps an inline Location after a title code span that ends in a backslash" | red | passed |
| 21 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "plan and design review check commands single-quote EVIDENCE_FILE so a dollar sign in a file name is not expanded" | red | passed |

## Gaps

None.
