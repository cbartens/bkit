Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1155-ask-owner-change-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/commands/workflow/context.test.ts` "brief omits Sensitive-file changes when Breaking Changes confirmed is unticked" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build execution prompts require confirmed Sensitive-file changes or owner decision approval" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "planReviewSensitiveChanges handles bold-before-colon, ignores inline-code or prose mentions, keeps loose multi-item lists, and strips inline Accept approves notes" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "whoMayAnswer and applyRecommendations enforce owner-only PLAN_REVIEW for bold-before-colon and prose-preceded sensitive lists while allowing generic prose mentions" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary preserves Sensitive-file changes across Breaking Changes heading variants, intro-plus-bullets, loose lists, subsections, and bold-before-colon labels" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build Open decision resume restores sensitiveChanges and sensitiveConfirmed via plans summary before rewriting PLAN_REVIEW" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/context.test.ts` "briefText withholds unconfirmed non-None Sensitive-file changes when Breaking Changes confirmed is unticked" | red | passed |
| 9 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build prompts require owner confirmation before trusting the plan Sensitive-file changes line" | red | passed |

## Gaps

None.
