Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 6: EXIT.USAGE = 2 and steps done flags from .bkit/core/engine/commands/workflow/steps.ts:2236
SOURCE — TASK 6: EXIT_TESTS_TOUCHED = 11 from .bkit/core/engine/commands/workflow/steps.ts:18
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from reopening tests red with a committed steps done build-plan-tests row`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/steps.test.ts` `refuses steps done for build-plan-tests in the build workflow`
SOURCE — TASK 7: build-plan-tests finish flags and guards from .bkit/core/engine/commands/workflow/steps.ts:1799
SOURCE — TASK 7: build-plan-verify Loosened header format from .agents/plugins/bkit/agents/bkit-build-plan-verify.md:112
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/steps.test.ts` `refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore`
SOURCE — TASK 8: statusRowIdentity and requireOpenPlanTestsStep from .bkit/core/engine/commands/workflow/tests.ts:914
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/tests.test.ts` `does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second`
