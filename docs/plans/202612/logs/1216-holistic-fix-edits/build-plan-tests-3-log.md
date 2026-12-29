Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 5: EXIT.USAGE (2) from .bkit/core/engine/commands/lib.ts:37
SOURCE — TASK 5: EXIT_COMMIT (8) from .bkit/core/engine/commands/workflow/steps.ts:199
SOURCE — TASK 5: --message is required unless --commit=none from .bkit/core/engine/commands/workflow/steps.ts:889
SOURCE — TASK 5: ticked emit payload field from .bkit/core/engine/commands/workflow/steps.ts:2279
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/steps.test.ts` `rolls back ticked plan file when writeStepRow throws during build-plan-verify finish`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/steps.test.ts` `emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks`
SOURCE — TASK 6: EXIT_INVALID (6) from .bkit/core/engine/commands/workflow/steps.ts:197
SOURCE — TASK 6: reask emit shape { reask: { agent, artifact }, problem } from .bkit/core/engine/commands/workflow/steps.ts:1641
SOURCE — TASK 6: preparePlanTick call with fields.Tasks from .bkit/core/engine/commands/workflow/steps.ts:2133
SOURCE — TASK 6: taskNumbers and group/plan checks from .bkit/core/engine/commands/workflow/tasks.ts:625-631
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/steps.test.ts` `returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header`
