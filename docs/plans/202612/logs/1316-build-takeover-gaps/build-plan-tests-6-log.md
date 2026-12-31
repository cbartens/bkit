Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 17: node --test junit shape (classname outer.inner / test, absolute file) from a real node v24.24.0 run; suite dropped when file is set from .bkit/core/engine/commands/workflow/junit.ts:780
SOURCE — TASK 18: plan section heading '## Plan — {plan} — {date}' from .bkit/core/engine/commands/workflow/workflows.ts:3785
WROTE — TASK 17: `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `two failing node tests with one name in two suites start a fix round`
WROTE — TASK 17: `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `a failing node test of another suite than the planned one starts a fix round`
WROTE — TASK 17: `.bkit/core/engine/commands/workflow/junit.test.ts` `caseLabel names the suite of a node test and leaves a test outside a suite alone`
WROTE — TASK 18: `.bkit/core/engine/commands/workflow/workflows.test.ts` `a deleted comment that quotes the plan heading does not come back as the plan section`
WROTE — TASK 18: `.bkit/core/engine/commands/workflow/workflows.test.ts` `a plan that quotes its own input heading keeps its whole section`
WROTE — TASK 17: `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `two failing node tests with one name in two suites start a fix round`
WROTE — TASK 17: `.bkit/core/engine/commands/workflow/junit.test.ts` `caseLabel names the suite of a node test and leaves a test outside a suite alone`
Rerun after the TASK 17 text change (absolute path only). Lint exit 0 on both files. gate-rerun.integration.test.ts: 2 failed of 9; `two failing node tests ...` received next "continue" (expected "fix"), and `a failing node test of another suite ...` received "continue". junit.test.ts: 1 failed of 33; received "/repo/a.test.mjs > deep" (expected "/repo/a.test.mjs > other suite > deep"); the added relative-path assertion comes after that failure, so this run did not reach it.
SOURCE — TASK 19: quoted-heading mark in the build input from .bkit/core/engine/commands/workflow/workflows.ts:3910
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/workflows.test.ts` `a plan that quotes its own input heading keeps its whole section`
