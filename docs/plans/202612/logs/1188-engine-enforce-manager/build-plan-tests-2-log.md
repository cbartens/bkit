Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 6: managerUnstickEpisodes from .bkit/core/engine/ledgers/status.ts:551-597
SOURCE — TASK 6: directed-fix row schema from .bkit/core/engine/ledgers/status.ts:609-625
SOURCE — TASK 6: buildSummary from .bkit/core/engine/commands/workflow/summary.ts:140-185
SOURCE — TASK 7: OutcomePayload and MODEL_ENTRY_TEXT from .bkit/core/engine/ledgers/telemetry.ts:668-710
SOURCE — TASK 7: validate and workflowTelemetry from .bkit/core/engine/ledgers/telemetry.ts:1892-1999,2488-2629
SOURCE — TASK 7: plainEntry and restateOutcome from .bkit/core/engine/commands/workflow/run-facts.ts:789-803,934-992
SOURCE — TASK 7: closeWorkflow from .bkit/core/engine/commands/workflow/workflows.ts:1660-1740
SOURCE — TASK 8: RunFigures and computeRunFigures from .bkit/core/engine/commands/analysis.ts:681-713
SOURCE — TASK 8: runFigureSections and renderStatsMarkdown from .bkit/core/engine/commands/stats.ts:82-254
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/summary.test.ts` `renders Manager Unsticks section with episode count, effort/model before and after, files, and why, and omits it when none exist`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/summary.test.ts` `groups multi-commit episodes once and excludes owner-directed fixes from Manager Unsticks`
WROTE — TASK 7: `.bkit/core/engine/ledgers/telemetry.test.ts` `validates outcome.unsticks totals and rejects mismatched episode or commit row counts`
WROTE — TASK 7: `.bkit/core/engine/ledgers/telemetry.test.ts` `workflowTelemetry includes manager unstick count when outcome carries unsticks`
WROTE — TASK 8: `.bkit/core/engine/commands/analysis.test.ts` `computeUnstickStats aggregates episodes, runs, rows, and effort/model transitions`
WROTE — TASK 8: `.bkit/core/engine/commands/analysis.test.ts` `computeUnstickStats ignores outcomes without unsticks and keeps workflow and utility apart`
WROTE — TASK 8: `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown renders Manager unsticks table with effort and model before and after and omits it when zero episodes recorded`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome`
