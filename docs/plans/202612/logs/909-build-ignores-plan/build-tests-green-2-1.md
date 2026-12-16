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

## Gaps

None.

## Already landed

- Task 7 `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "bkit plans summary on a converted plan with missing sections emits not in this plan and review command" — passed at the group's red, and the tests step accepted it: Group 1 (TASK 1) already implemented bkit plans summary and extractPlanSummary in .bkit/core/engine/commands/workflow/plans.ts; no red is due
- Task 7 `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row" — passed at the group's red, and the tests step accepted it: Group 1 (TASK 2) already implemented planReviewed CONCERNS verdict and Decisions Taken Without You in summary.ts and workflows.ts; no red is due
