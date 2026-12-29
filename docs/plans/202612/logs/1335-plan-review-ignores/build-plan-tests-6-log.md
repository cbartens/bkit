Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 18: whoMayAnswer return shape { by: "manager" | "owner", point: `ask:${managerPoint}` } from .bkit/core/engine/commands/workflow/open-decision.ts:1207-1239
SOURCE — TASK 18: OWNER_ONLY_QUESTIONS.PLAN_REVIEW = "ask:build.plan" from .bkit/core/engine/shared/settings.ts:112-118
WROTE — TASK 18: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a plan review's Accept is the manager's and names ask:build.plan`
SOURCE — TASK 18: ask:build.plan Group 2 manager row from .bkit/core/.bkit/workflows.md:1143
SOURCE — TASK 18: MANAGER_ANSWER_POINTS and OWNER_ONLY_QUESTIONS keys from .bkit/core/engine/shared/settings.ts:105-118
WROTE — TASK 18: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `the engine's who-may-answer points match the authority table groups`
SOURCE — TASK 18: apply --by=manager row fields (by: "manager", why: "managed-run", point, assumed: true, Accept (assumed)) from .bkit/core/engine/commands/workflow/decisions.ts:1737-1760
WROTE — TASK 18: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager records a plan review's Accept and names ask:build.plan`
