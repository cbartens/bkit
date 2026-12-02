Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 2: uncommitted: true from .bkit/core/engine/commands/workflow/steps.ts:845
SOURCE — TASK 2: EXIT.USAGE (2) from .bkit/core/engine/commands/workflow/tests.ts:939
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses tests red when the only open build-plan-tests row is uncommitted`
SOURCE — TASK 3: workflow-done and workflow-failed from .bkit/core/engine/ledgers/status.ts:473
SOURCE — TASK 3: EXIT.USAGE (2) from .bkit/core/engine/commands/workflow/tests.ts:939
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row`
SOURCE — TASK 4: step-done and workflow-done / workflow-failed from .bkit/core/engine/ledgers/status.ts:454
SOURCE — TASK 4: EXIT.USAGE (2) from .bkit/core/engine/commands/workflow/tests.ts:939
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window`
SOURCE — TASK 5: fold identity deduplication and at ordering from .bkit/core/engine/ledgers/status.ts:430
SOURCE — TASK 5: EXIT.USAGE (2) from .bkit/core/engine/commands/workflow/tests.ts:939
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order`
