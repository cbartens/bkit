Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: DecisionCountsRow and DecisionAnswerRow shapes from .bkit/core/engine/ledgers/status.ts:672-704
SOURCE — TASK 1: decisionItems, itemProblem, and checkProblem rules from .bkit/core/engine/commands/workflow/open-decision.ts:292-566
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/plans.test.ts` `extractPlanSummary renders narrative, criteria, breaking changes, assumptions, up to two check-this-first markers, and review command`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/plans.test.ts` `extractPlanSummary prints not in this plan for missing sections and notes when no risky assumptions are marked`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/plans.test.ts` `pendingPlanReviews counts built plans without an owner decision-answer row across worktrees and ignores hand-ticked boxes and legacy logs`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/plans.test.ts` `bkit plans unreviewed prints count and per-plan owner-runnable review commands`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/plans.test.ts` `pendingPlanReviews tolerates malformed status.jsonl lines without throwing`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `hasOwnerPlanReview returns false for ticked plan boxes with no owner decision-answer row and tolerates malformed status.jsonl`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `hasOwnerPlanReview returns true after owner records a decision-answer row from build or ship even if an earlier headless row was assumed`
SOURCE — TASK 2: SummaryInput, acceptItems, and Decisions Taken Without You formatting from .bkit/core/engine/commands/workflow/summary.ts:140-177,644-670,755-776
SOURCE — TASK 2: BuildBlock outcome schema from .bkit/core/engine/ledgers/telemetry.ts:615-624
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/summary.test.ts` `holds build verdict at CONCERNS and leads with Built from a plan you haven't reviewed when no owner answer exists`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/summary.test.ts` `allows build verdict PASS when a real From: plan build-decision artifact has an owner decision-answer row`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/summary.test.ts` `lists unreviewed plan under Decisions Taken Without You even when boxes in the plan are ticked`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows summary marks a build from an unreviewed plan as CONCERNS`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows close records build planReviewed false when assumed and true when owner reviewed`
WROTE — TASK 2: `.bkit/core/engine/ledgers/telemetry.test.ts` `validate accepts boolean build.planReviewed, rejects non-boolean values, and accepts legacy rows omitting planReviewed`
SOURCE — TASK 3: tipsText composition from .bkit/core/engine/commands/tips.ts:14-19
SOURCE — TASK 3: OutcomeRow and ChallengeGateCounts pattern from .bkit/core/engine/commands/analysis.ts:137-157
SOURCE — TASK 3: runFigureSections markdown headings from .bkit/core/engine/commands/stats.ts:81-137
WROTE — TASK 3: `.bkit/core/engine/checks/tips/index.test.ts` `tipsText prints pending plan review count outside setup-tip cap alongside disk-prune notes and omits it at zero`
WROTE — TASK 3: `.bkit/core/engine/checks/tips/index.test.ts` `tipsText merges worktree and main-checkout pending plan reviews and tolerates malformed status.jsonl and null tipsBase`
WROTE — TASK 3: `.bkit/core/engine/commands/analysis.test.ts` `computePlanReviewStats counts unreviewed builds out of total builds recording planReviewed and excludes legacy rows`
WROTE — TASK 3: `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown renders built without your review N of M trend and omits section when M is zero`
