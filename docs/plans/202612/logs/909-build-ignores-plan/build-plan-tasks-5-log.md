Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 18: Owner answering Stop after assumed PLAN_REVIEW — require owner Accept in stateAtBuild/stateAtShip/unconfirmedItems and preserve assumed+rejected in decisions apply (.bkit/core/engine/commands/workflow/summary.ts, .bkit/core/engine/commands/workflow/decisions.ts)
DONE — TASK 19: Earlier suppressed PLAN_REVIEW choice rows in multi-run summaries — thread PlanReviewState into choiceLine/stateAtShip/stateAtBuild (.bkit/core/engine/commands/workflow/summary.ts)
DONE — TASK 20: Empty statusRel EISDIR in hasOwnerPlanReview — guard empty statusRel before invoking read(statusRel) (.bkit/core/engine/commands/workflow/open-decision.ts)
DONE — TASK 21: plans summary --decision-file normalization — canonicalize via nearest existing ancestor and resolve target checkout root for both absolute and relative paths (.bkit/core/engine/commands/workflow/plans.ts)
DONE — TASK 22: pendingPlanReviews newer worktree pause shadowing — replace pendingByKey entry when a later worktree holds a strictly newer decisionSortKey (.bkit/core/engine/commands/workflow/plans.ts)
