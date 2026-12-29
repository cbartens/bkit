Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 18: stateAtShip and stateAtBuild from .bkit/core/engine/commands/workflow/summary.ts:408-442
SOURCE — TASK 18: decisions apply --by=owner --answer from .bkit/core/engine/commands/workflow/decisions.ts:1215-1225
WROTE — TASK 18: `.bkit/core/engine/commands/workflow/summary.test.ts` `stateAtBuild and stateAtShip do not claim owner confirmation when owner answered Stop over an assumed PLAN_REVIEW`
WROTE — TASK 18: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop`
SOURCE — TASK 19: choiceLine and suppressedPlan from .bkit/core/engine/commands/workflow/summary.ts:445-476, 694-705, 802-808
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/summary.test.ts` `ship summary does not print Not confirmed at ship for an earlier suppressed PLAN_REVIEW choice row when a later PLAN_REVIEW is owner-confirmed`
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/summary.test.ts` `build summary does not print ship asks for an earlier assumed PLAN_REVIEW choice row when a later PLAN_REVIEW pause is owner-confirmed`
SOURCE — TASK 20: hasOwnerPlanReview and suppressedPlanReviewFiles from .bkit/core/engine/commands/workflow/open-decision.ts:1182-1239
WROTE — TASK 20: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `suppressedPlanReviewFiles and hasOwnerPlanReview do not call read with empty string when statusRel is empty`
SOURCE — TASK 21: plans summary --decision-file normalization from .bkit/core/engine/commands/workflow/plans.ts:723-744
WROTE — TASK 21: `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary normalizes external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths to repo-relative`
SOURCE — TASK 22: pendingPlanReviews deduplication from .bkit/core/engine/commands/workflow/plans.ts:586-608
WROTE — TASK 22: `.bkit/core/engine/commands/workflow/plans.test.ts` `pendingPlanReviews prefers a worktree's newer unreviewed PLAN_REVIEW pause over an older pause in the main checkout`
