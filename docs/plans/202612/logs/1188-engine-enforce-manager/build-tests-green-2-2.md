Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1188-engine-enforce-manager-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/summary.test.ts` "renders Manager Unsticks section with episode count, effort/model before and after, files, and why, and omits it when none exist" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/summary.test.ts` "groups multi-commit episodes once and excludes owner-directed fixes from Manager Unsticks" | red | passed |
| 7 | `.bkit/core/engine/ledgers/telemetry.test.ts` "validates outcome.unsticks totals and rejects mismatched episode or commit row counts" | red | passed |
| 7 | `.bkit/core/engine/ledgers/telemetry.test.ts` "workflowTelemetry includes manager unstick count when outcome carries unsticks" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome" | red | passed |
| 8 | `.bkit/core/engine/commands/analysis.test.ts` "computeUnstickStats aggregates episodes, runs, rows, and effort/model transitions" | red | passed |
| 8 | `.bkit/core/engine/commands/analysis.test.ts` "computeUnstickStats ignores outcomes without unsticks and keeps workflow and utility apart" | red | passed |
| 8 | `.bkit/core/engine/commands/stats.test.ts` "renderStatsMarkdown renders Manager unsticks table with effort and model before and after and omits it when zero episodes recorded" | red | passed |

## Gaps

None.
