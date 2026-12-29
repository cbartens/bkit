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
| 4 | `.bkit/core/engine/shared/settings.test.ts` "includes build.plan in ASK_POINTS with ask true by default" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/step-table.test.ts` "resolves build decision route plan to build-plan-current" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "routes a settled From: plan pause to build-plan-current" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision" | red | passed |
| 5 | `.bkit/core/engine/audits/templates/template-shape.test.ts` "plan template Gate 1 states confirmation boxes record owner review and do not stop the build" | red | passed |
| 5 | `.bkit/core/engine/audits/templates/template-shape.test.ts` "plan-generate, plan-update, and build-plan-convert prompts include [check this first] marker guidance" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build wires plans summary and PLAN_REVIEW Decision Pause matching step-table routes" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-ship Confirm Assumed Items covers unreviewed plans alongside other assumed items" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "bkit plans summary on a converted plan with missing sections emits not in this plan and review command" | passed-accepted | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row" | passed-accepted | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses to route a From: plan pause answered Stop" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/summary.test.ts` "ship summary does not flag an earlier assumed PLAN_REVIEW pause when a later PLAN_REVIEW pause is owner-confirmed" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/plans.test.ts` "pendingPlanReviews skips non-slug fid directories and safely quotes shell metacharacters in worktree command paths" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/plans.test.ts` "extractPlanSummary safely quotes shell metacharacters and markdown backticks in decisionFile" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "hasOwnerPlanReview returns false when owner picks a non-Accept option on Q1" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "hasOwnerPlanReview returns false for mismatched headers such as From verify with Question PLAN_REVIEW" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/plans.test.ts` "extractPlanSummary ignores headings and check-this-first tags inside fenced code blocks, HTML comments, and inline code spans, and skips nested subheadings" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/summary.test.ts` "does not claim ship asks for confirmation in build summary once owner confirmed an assumed build.plan review" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary preserves Q2 assumed or accepted items on a PLAN_REVIEW decision file" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl" | passed-accepted | passed |
| 17 | `.bkit/core/engine/commands/workflow/plans.test.ts` "bkit plans summary normalizes an absolute --decision-file path to repo-relative in the summary comment" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/summary.test.ts` "stateAtBuild and stateAtShip do not claim owner confirmation when owner answered Stop over an assumed PLAN_REVIEW" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/summary.test.ts` "ship summary does not print Not confirmed at ship for an earlier suppressed PLAN_REVIEW choice row when a later PLAN_REVIEW is owner-confirmed" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/summary.test.ts` "build summary does not print ship asks for an earlier assumed PLAN_REVIEW choice row when a later PLAN_REVIEW pause is owner-confirmed" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "suppressedPlanReviewFiles and hasOwnerPlanReview do not call read with empty string when statusRel is empty" | red | passed |
| 21 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary normalizes external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths to repo-relative" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/plans.test.ts` "pendingPlanReviews prefers a worktree's newer unreviewed PLAN_REVIEW pause over an older pause in the main checkout" | red | passed |
| 23 | `.bkit/core/engine/commands/workflow/plans.test.ts` "bkit plans summary rejects out-of-repo or traversal --decision-file paths and normalizes uncreated-parent symlinked paths" | red | passed |
| 24 | `.bkit/core/engine/commands/workflow/summary.test.ts` "stateAtBuild does not report Confirmed by you when owner answers Stop on an assumed build.plan pause" | passed-accepted | passed |
| 25 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses to route a From: plan pause answered Reject or marked rejected" | red | passed |

## Gaps

None.

## Already landed

- Task 7 `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "bkit plans summary on a converted plan with missing sections emits not in this plan and review command" — passed at the group's red, and the tests step accepted it: Group 1 (TASK 1) already implemented bkit plans summary and extractPlanSummary in .bkit/core/engine/commands/workflow/plans.ts; no red is due
- Task 7 `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row" — passed at the group's red, and the tests step accepted it: Group 1 (TASK 2) already implemented planReviewed CONCERNS verdict and Decisions Taken Without You in summary.ts and workflows.ts; no red is due
- Task 17 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl" — passed at the group's red, and the tests step accepted it: `appendRow` in `.bkit/core/engine/commands/workflow/decisions.ts:360` already resolves the worktree root via `checkoutOf(abs, gitTop)` (landed in Group 3 Task 13); no red is due
- Task 24 `.bkit/core/engine/commands/workflow/summary.test.ts` "stateAtBuild does not report Confirmed by you when owner answers Stop on an assumed build.plan pause" — passed at the group's red, and the tests step accepted it: `stateAtBuild` at `.bkit/core/engine/commands/workflow/summary.ts:475-491` already guards `"Confirmed by you."` with `isOwnerAccepted(item)` (`summary.ts:417-423`, landed in Group 5 Task 18); no red is due
