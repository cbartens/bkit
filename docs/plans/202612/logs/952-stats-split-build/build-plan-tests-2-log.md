Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 4: IDLE_GAP_MS, activeSpans, mergeSpans, overlapMs from scripts/harvest/bkit-harvest.mjs:1017
SOURCE — TASK 4: MARK_ROWS from .bkit/core/engine/commands/workflow/run-facts.ts:541
SOURCE — TASK 4: ownerBlock from scripts/harvest/bkit-harvest.mjs:1482
SOURCE — TASK 4: TimeBlock, StepTime, OutcomePayload from .bkit/core/engine/ledgers/telemetry.ts:539
SOURCE — TASK 4: totalsProblem from .bkit/core/engine/ledgers/telemetry.ts:1435
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/time-split.test.ts` `partitions run and step windows into five parts and removes owner-pause from build-decision work`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/time-split.test.ts` `keeps long test and lock-wait spans out of idle and sets idle null when unmeasured`
WROTE — TASK 4: `.bkit/core/engine/ledgers/telemetry.test.ts` `enforces time.split, activeSpans and steps.split totals against totalMinutes and accepts idle null`
SOURCE — TASK 5: timeBlock, stepsBlock, claudeTranscripts, contextSource, MARK_ROWS from .bkit/core/engine/commands/workflow/run-facts.ts:55
SOURCE — TASK 5: claudeRecords from .bkit/core/engine/shared/chats.ts:776
SOURCE — TASK 5: runRows, latestOutcomes, runCheck from scripts/harvest/bkit-harvest.mjs:1593
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `reads Claude main and subagent chat timestamps for idle and records null on other hosts`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows`
WROTE — TASK 5: `scripts/harvest/bkit-harvest.test.mjs` `shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module`
WROTE — TASK 5: `scripts/harvest/bkit-harvest.test.mjs` `latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs`
SOURCE — TASK 6: computeElapsedStats, computeRunFigures from .bkit/core/engine/commands/analysis.ts:107
SOURCE — TASK 6: runFigureSections from .bkit/core/engine/commands/stats.ts:82
WROTE — TASK 6: `.bkit/core/engine/commands/analysis.test.ts` `computes build five-way p50/p90, idle coverage, tests-lock busy share and concurrency advice`
WROTE — TASK 6: `.bkit/core/engine/commands/analysis.test.ts` `guards testsLockBusy against null slots and zero testShare and scopes buildTimeSplit to non-failed runs`
WROTE — TASK 6: `.bkit/core/engine/commands/stats.test.ts` `renders Build time split medians/p90s and Tests lock concurrency advice in .bkit/stats.md`
