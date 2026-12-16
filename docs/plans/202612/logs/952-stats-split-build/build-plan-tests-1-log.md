Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 1: OUTCOME_ENDINGS from .bkit/core/engine/ledgers/telemetry.ts:671
SOURCE — TASK 1: identity from .bkit/core/engine/ledgers/telemetry.ts:929
SOURCE — TASK 1: validate outcome ending from .bkit/core/engine/ledgers/telemetry.ts:1911
SOURCE — TASK 1: workflowTelemetry from .bkit/core/engine/ledgers/telemetry.ts:2488
SOURCE — TASK 1: restateOutcome from .bkit/core/engine/commands/workflow/run-facts.ts:934
WROTE — TASK 1: `.bkit/core/engine/ledgers/telemetry.test.ts` `validates failed outcome cause against FAILURE_CAUSES`
WROTE — TASK 1: `.bkit/core/engine/ledgers/telemetry.test.ts` `keys failed outcome identity on time.start without changing done restatement`
WROTE — TASK 1: `.bkit/core/engine/ledgers/telemetry.test.ts` `workflowTelemetry excludes failed outcome rows from close baseline and current close row`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `restateOutcome ignores failed outcome rows sharing parentSha with a closed run`
SOURCE — TASK 2: failState from .bkit/core/engine/commands/workflow/workflows.ts:315
SOURCE — TASK 2: failVerb from .bkit/core/engine/commands/workflow/workflows.ts:555
SOURCE — TASK 2: SHARED_LEDGERS and carryOwnBook from .bkit/core/engine/commands/workflow/workflows.ts:769
SOURCE — TASK 2: strayPaths from .bkit/core/engine/commands/workflow/workflows.ts:1084
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail writes cause and step on workflow-failed and appends a failed outcome row`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail derives every closed-list cause and validates --cause`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows handover carries the failed outcome row from a shared checkout`
SOURCE — TASK 3: computeElapsedStats from .bkit/core/engine/commands/analysis.ts:107
SOURCE — TASK 3: computeRunFigures and runFigureLines from .bkit/core/engine/commands/analysis.ts:695
SOURCE — TASK 3: runFigureSections and buildRepoStats from .bkit/core/engine/commands/stats.ts:82
WROTE — TASK 3: `.bkit/core/engine/commands/analysis.test.ts` `computes failed-run rate and cause breakdown separately from completed-run elapsed stats`
WROTE — TASK 3: `.bkit/core/engine/commands/stats.test.ts` `renders Failed runs rate and cause table in .bkit/stats.md`
