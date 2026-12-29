Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 4: ASK_POINTS and CONFIG_DEFAULTS.asks from .bkit/core/engine/shared/settings.ts:88-97,221-230
WROTE — TASK 4: `.bkit/core/engine/shared/settings.test.ts` `includes build.plan in ASK_POINTS with ask true by default`
SOURCE — TASK 4: DECISION_ROUTES and resolveDecisionTarget from .bkit/core/engine/commands/workflow/step-table.ts:218-294
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/step-table.test.ts` `resolves build decision route plan to build-plan-current`
SOURCE — TASK 4: ROUTE_FROMS, decisions counts, apply, route, and pending from .bkit/core/engine/commands/workflow/decisions.ts:186,666-731,1038-1114,1405-1560,1622-1679
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/decisions.test.ts` `routes a settled From: plan pause to build-plan-current`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision`
SOURCE — TASK 5: Gate 1 confirmation boxes from .bkit/core/docs/templates/bkit-plan.md:179-187
WROTE — TASK 5: `.bkit/core/engine/audits/templates/template-shape.test.ts` `plan template Gate 1 states confirmation boxes record owner review and do not stop the build`
SOURCE — TASK 5: plan-generate, plan-update, and build-plan-convert prompt paths from .bkit/core/engine/audits/templates/template-shape.test.ts:18
WROTE — TASK 5: `.bkit/core/engine/audits/templates/template-shape.test.ts` `plan-generate, plan-update, and build-plan-convert prompts include [check this first] marker guidance`
SOURCE — TASK 6: Step 4 Plan Convert and Decision Pause from .bkit/core/workflows/bkit-build.md:180-384,571-604
WROTE — TASK 6: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build wires plans summary and PLAN_REVIEW Decision Pause matching step-table routes`
SOURCE — TASK 6: Confirm Assumed Items from .bkit/core/workflows/bkit-ship.md:375-426
WROTE — TASK 6: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-ship Confirm Assumed Items covers unreviewed plans alongside other assumed items`
SOURCE — TASK 7: plans summary and plans unreviewed from .bkit/core/engine/commands/workflow/plans.ts:290-335,531-610
PASSES — TASK 7: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `bkit plans summary on a converted plan with missing sections emits not in this plan and review command`: Group 1 (TASK 1) already implemented bkit plans summary and extractPlanSummary in .bkit/core/engine/commands/workflow/plans.ts
SOURCE — TASK 7: tipsText pending plan review note from .bkit/core/engine/commands/tips.ts:16-41
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply`
SOURCE — TASK 7: workflows summary planReviewed check from .bkit/core/engine/commands/workflow/summary.ts:179-180,694-695,779 and .bkit/core/engine/commands/workflow/workflows.ts:2364-2380
PASSES — TASK 7: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row`: Group 1 (TASK 2) already implemented planReviewed CONCERNS verdict and Decisions Taken Without You in summary.ts and workflows.ts
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply`
