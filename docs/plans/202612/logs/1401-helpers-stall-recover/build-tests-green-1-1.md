Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1401-helpers-stall-recover-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "every workflow routes a helper the provider stopped" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "progress extends the timer while the helper is active" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "progress counts new report lines but not the run journal" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "a running test restores the helper budget" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "a helper snapshot of schema 1 expires" | red | passed |
| 2 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "every manage prompt takes the helper budget from tests progress" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "the code helper checks its own files and starts no gate" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "every fixing helper logs each run before it starts" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` "registers bkit-plan-review-2 in § Models with 200 maxTurns" | red | passed |
| 4 | `.bkit/core/engine/render/hosts.test.ts` "the Antigravity instructions check the model list first" | red | passed |
| 4 | `.bkit/core/engine/render/hosts.test.ts` "an Antigravity model that is not offered follows the recorded route" | red | passed |
| 4 | `.bkit/core/engine/render/hosts.test.ts` "an unreadable Antigravity model list starts the helper as today" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "currency prints a shared file's diff once" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "currency lists the diff of a matched task under its file" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "currency lists no file outside the matched set" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the plan-currency prompt reads each diff from files by path" | red | passed |

## Gaps

None.
