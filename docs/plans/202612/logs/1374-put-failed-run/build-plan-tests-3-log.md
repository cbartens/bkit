Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 4: question-handover row `type, workflow, at, handover` from .bkit/core/engine/commands/workflow/workflows.ts:1517
SOURCE — TASK 4: owner-answer row `type, workflow, at, by` from .bkit/core/engine/commands/workflow/decisions.ts:1735
SOURCE — TASK 5: local handover date from git author date at .bkit/core/engine/commands/workflow/workflows.ts:3729 and file mtime at .bkit/core/engine/commands/workflow/workflows.ts:3840
SOURCE — TASK 6: workflow-done / workflow-failed close a start from .bkit/core/engine/commands/workflow/workflows.ts:524
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out the handover of a stop that the failed run resumed from`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out an earlier run's handover that was committed during the failed run`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover when the failed run has no start row of its own`
