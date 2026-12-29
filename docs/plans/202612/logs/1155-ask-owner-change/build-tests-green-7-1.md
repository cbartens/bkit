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
| 19 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary preserves Sensitive-file changes across checklist bullets, nested fences, inline HTML comment spans, loose numbered lists, and multi-block None" | red | passed |
| 21 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary resolves owner PLAN_REVIEW against the worktree checkout when invoked from another cwd" | red | passed |
| 21 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "planUntickedSensitiveChanges and whoMayAnswer fail closed when Plan header is stale or decision path is worktree-relative" | red | passed |
| 22 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build steps 7, 9 and 14 forward prior-run owner PLAN_REVIEW decisions alongside current-run pauses" | red | passed |
| 23 | `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` "breakingChangesLines and isBreakingChangesConfirmed ignore nested fences and inline-code comment tokens" | red | passed |

## Gaps

None.
