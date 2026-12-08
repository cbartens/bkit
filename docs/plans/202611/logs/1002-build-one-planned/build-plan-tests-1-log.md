Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: takeover entries and returned task numbers from .bkit/core/engine/commands/workflow/tasks.ts:360
SOURCE — TASK 1: red identity and global red lookup from .bkit/core/engine/commands/workflow/tests.ts:401 and :426
SOURCE — TASK 1: configured caps from .bkit/core/engine/shared/settings.ts:221
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/tasks.test.ts` `a refusal batch opens one fresh takeover group when the last group is at the task cap`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/tasks.test.ts` `a refusal batch opens one fresh takeover group when the last group is at the test cap`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/tasks.test.ts` `pending takeovers recognizes a red recorded under the same key in another group`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/tasks.test.ts` `a takeover reuses an open later task whose TEST FIRST already names the test`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/tasks.test.ts` `a conflicting takeover allocation preserves the plan and status`
SOURCE — TASK 2: changed recorded tests and takeover output from .bkit/core/engine/commands/workflow/steps.ts:1790
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `a fix that removes lines of an open task's planned test in its own group`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `one refused finish hands a ticked owner's test and an open owner's test to one takeover group`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `a BLOCKED line cannot permit an additive change to a planned test`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `a takeover reason comes from the recorded test change without a BLOCKED line`
SOURCE — TASK 3: test baseline blobs from .bkit/core/engine/commands/workflow/tests.ts:609
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `the tests step's refusal names the recorded red of the test it refuses`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `the code step's refusal identifies the recorded red to restore`
SOURCE — TASK 4: legacy question recognition and summary resume metadata from .bkit/core/engine/commands/workflow/open-decision.ts:549 and :610
PASSES — TASK 4: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an existing CHANGED_TESTS pause remains readable after the summary stops creating it`: the existing bare-question reader preserves the open question.
PASSES — TASK 4: `.bkit/core/engine/commands/workflow/decisions.test.ts` `an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question`: the existing decision engine preserves the answer provenance and returns the persisted summary resume metadata with `pauseStep: 15`.

## Check Evidence

All four edited test files passed the declared file lint command. The first named-file run reported 256 passing tests and 18 failures. Its five new allocation unit tests reached the intended missing behavior. The integration subprocesses failed before reaching the CLI because tsx could not create its Unix socket, with `listen EPERM: operation not permitted`. The caller was notified and will collect the integration evidence through the approved workflow red command. The answered-pause fixture was corrected to use the existing counted-decision writer and the persisted `Pause step` contract that the workflow reads on resume.

The final named decisions unit file run passed 146 tests. Both compatibility cases pass against the base behavior. No prior test cases were edited. The five allocation tests fail on the missing allocation and global-key behavior. The engine has not recorded this run's red evidence yet.
