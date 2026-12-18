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
| 8 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "parseSectionFindings ignores backticked field markers inside finding titles and Evidence sub-lines" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route preserves PASS when a stale rejected plan-review check is superseded by a fresh re-check" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup" | red | passed |
| 11 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "plan and design review check commands single-quote FINDING_KEY, CHECK_WHY, and CHECK_RUN to prevent shell expansion" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/review.test.ts` "review check scrubs env secrets and credentials from EXIT_KEY_MISMATCH error messages" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "parseSectionFindings preserves distinct titles when sentence punctuation sits outside a bold lead" | red | passed |

## Gaps

None.
