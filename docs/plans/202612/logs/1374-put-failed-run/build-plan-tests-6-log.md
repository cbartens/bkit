Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 15: failure-handover row {type, workflow, at, handover, blob} from .bkit/core/engine/commands/workflow/workflows.ts:1485
SOURCE — TASK 16: status log, handover paths and origin/dev reads run from the log folder from .bkit/core/engine/commands/workflow/workflows.ts:3809
SOURCE — TASK 16: failure-handover needs an uncommitted handover from .bkit/core/engine/commands/workflow/workflows.ts:1091
WROTE — TASK 15: `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input keeps a failed run's handover when the runs after it never opened`
WROTE — TASK 15: `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input holds the handover of a run that failed before its start row`
WROTE — TASK 15: `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover when the failed run has no start row of its own`
WROTE — TASK 16: `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input obeys no Git settings from the feature's log folder`
