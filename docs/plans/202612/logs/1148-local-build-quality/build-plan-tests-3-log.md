Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 5: workflow-started parentSha from .bkit/core/engine/commands/workflow/tests-changed.ts:28
SOURCE — TASK 5: workflow-done and workflow-failed run status from .bkit/core/engine/ledgers/status.ts:509
SOURCE — TASK 5: child slop-base output from .bkit/core/engine/commands/workflow/tests.test.ts:82
SOURCE — TASK 6: changed files and foreign-run selection from .bkit/core/engine/commands/workflow/step-base.ts:74
SOURCE — TASK 6: child slop-base output from .bkit/core/engine/commands/workflow/tests-changed.test.ts:72
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/tests.test.ts` `closed workflow runs do not supply a slop base to the full gate`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/tests.test.ts` `a newer debug run prevents a completed build from supplying its slop base`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/tests-changed.test.ts` `a feature without an active run does not inherit the sole foreign run slop base`
