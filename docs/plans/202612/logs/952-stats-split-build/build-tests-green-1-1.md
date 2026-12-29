Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/952-stats-split-build-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "validates failed outcome cause against FAILURE_CAUSES" | red | passed |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "keys failed outcome identity on time.start without changing done restatement" | red | passed |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "workflowTelemetry excludes failed outcome rows from close baseline and current close row" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "restateOutcome ignores failed outcome rows sharing parentSha with a closed run" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail writes cause and step on workflow-failed and appends a failed outcome row" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail derives every closed-list cause and validates --cause" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows handover carries the failed outcome row from a shared checkout" | red | passed |
| 3 | `.bkit/core/engine/commands/analysis.test.ts` "computes failed-run rate and cause breakdown separately from completed-run elapsed stats" | red | passed |
| 3 | `.bkit/core/engine/commands/stats.test.ts` "renders Failed runs rate and cause table in .bkit/stats.md" | red | passed |

## Gaps

None.
