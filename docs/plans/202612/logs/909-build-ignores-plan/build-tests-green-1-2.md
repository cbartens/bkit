Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/909-build-ignores-plan-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/plans.test.ts` "extractPlanSummary renders narrative, criteria, breaking changes, assumptions, up to two check-this-first markers, and review command" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/plans.test.ts` "extractPlanSummary prints not in this plan for missing sections and notes when no risky assumptions are marked" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/plans.test.ts` "pendingPlanReviews counts built plans without an owner decision-answer row across worktrees and ignores hand-ticked boxes and legacy logs" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/plans.test.ts` "bkit plans unreviewed prints count and per-plan owner-runnable review commands" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/plans.test.ts` "pendingPlanReviews tolerates malformed status.jsonl lines without throwing" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "hasOwnerPlanReview returns false for ticked plan boxes with no owner decision-answer row and tolerates malformed status.jsonl" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "hasOwnerPlanReview returns true after owner records a decision-answer row from build or ship even if an earlier headless row was assumed" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "holds build verdict at CONCERNS and leads with Built from a plan you haven't reviewed when no owner answer exists" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "allows build verdict PASS when a real From: plan build-decision artifact has an owner decision-answer row" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "lists unreviewed plan under Decisions Taken Without You even when boxes in the plan are ticked" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows summary marks a build from an unreviewed plan as CONCERNS" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows close records build planReviewed false when assumed and true when owner reviewed" | red | passed |
| 2 | `.bkit/core/engine/ledgers/telemetry.test.ts` "validate accepts boolean build.planReviewed, rejects non-boolean values, and accepts legacy rows omitting planReviewed" | red | passed |
| 3 | `.bkit/core/engine/checks/tips/index.test.ts` "tipsText prints pending plan review count outside setup-tip cap alongside disk-prune notes and omits it at zero" | red | passed |
| 3 | `.bkit/core/engine/checks/tips/index.test.ts` "tipsText merges worktree and main-checkout pending plan reviews and tolerates malformed status.jsonl and null tipsBase" | red | passed |
| 3 | `.bkit/core/engine/commands/analysis.test.ts` "computePlanReviewStats counts unreviewed builds out of total builds recording planReviewed and excludes legacy rows" | red | passed |
| 3 | `.bkit/core/engine/commands/stats.test.ts` "renderStatsMarkdown renders built without your review N of M trend and omits section when M is zero" | red | passed |

## Gaps

None.
