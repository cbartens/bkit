Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/894-show-progress-line-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/step-table.test.ts` "status progress prints the line from before the stop, not the repeated setup steps" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` "status progress prints the step's own line from another checkout and writes nothing" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` "status progress exits 2 with the reason when the plan is broken" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/status.test.ts` "status progress prints nothing without a finished step" | red | passed |
| 2 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build shows the progress line of a task group's start" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "manage prompts read each worker's newest progress line" | red | passed |

## Gaps

None.
