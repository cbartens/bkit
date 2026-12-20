Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: status rows (workflow-started/workflow-done, at) from .bkit/core/engine/commands/workflow/workflows.test.ts:241
SOURCE — TASK 1: TASKS_LOG filename and DONE line shape from .bkit/core/engine/commands/workflow/context.ts:1050
SOURCE — TASK 1: brief output group/tasks fields from .bkit/core/engine/commands/workflow/context.ts:1674
SOURCE — TASK 2: artifactLinks signature and basename filter from .bkit/core/engine/commands/workflow/workflows.ts:1778
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start > a new build run moves the earlier run's build files into build-run-1`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start > a resumed build run moves nothing`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start > a third run moves run 2's files into build-run-2`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start > a name clash in build-run-n fails the start and moves nothing`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start > context brief --next returns group 1 after the move`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/workflows.test.ts` `artifactLinks > leaves out files under build-run-*/`
