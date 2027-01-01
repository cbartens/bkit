Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 12: failure-handover row fields (type, workflow, at, handover, blob) from .bkit/core/engine/commands/workflow/workflows.ts:1485
SOURCE — TASK 13: ownWrite reads git status with --untracked-files=all from .bkit/core/engine/commands/workflow/workflows.ts:1091
SOURCE — TASK 14: bkit's own time form (no milliseconds) from .bkit/core/engine/ledgers/status.ts:1101
SOURCE — TASK 14: rows with no readable at are dropped from .bkit/core/engine/commands/workflow/workflows.ts:3815
WROTE — TASK 12: `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one`
WROTE — TASK 12: `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input holds the handover of a run that failed before its start row`
WROTE — TASK 13: `.bkit/core/engine/commands/workflow/workflows.test.ts` `a new handover gets its failure-handover row when Git hides untracked files`
WROTE — TASK 14: `.bkit/core/engine/commands/workflow/workflows.test.ts` `the handover heading prints its row's time in one fixed form`
