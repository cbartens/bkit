Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SOURCE — TASK 5: reviewed rule of plans summary (hasOwnerPlanReview plus approvedPlanReviewSensitiveChanges when the box is unticked) from .bkit/core/engine/commands/workflow/plans.ts:1187
SOURCE — TASK 5: decision file, status rows and questionHash shape from .bkit/core/engine/commands/workflow/plans.test.ts:1229
SOURCE — TASK 6: pinned bkit path and PATH fallback from .bkit/core/engine/commands/workflow/repo.ts:69
SOURCE — TASK 6: Manager command and Owner command lines from .bkit/core/engine/commands/workflow/decisions.ts:671
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed lists a plan whose newer sensitive-file changes the owner has not approved`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed keeps a waiting plan on the list when its plan file is missing or unreadable`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed counts a confirmed box in the plan as plans summary does`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/plans.test.ts` `an owner Accept in one checkout does not hide the wider plan that waits in another`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed escapes shell characters in the bkit path`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/decisions.test.ts` `a pause escapes shell characters in the bkit path and the file path of both commands`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/repo.test.ts` `returns an absolute path for a relative PATH entry`
