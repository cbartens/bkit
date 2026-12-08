Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 16: buildChangedTestApprovals decisionItems(read, rel, approval.workflow) filter from .bkit/core/engine/commands/workflow/tests.ts:557
SOURCE — TASK 16: decisions apply --by=headless Accept (assumed) row from .bkit/core/engine/commands/workflow/decisions.ts:318
SOURCE — TASK 16: decisions apply --by=owner --reject workflow="ship" row from .bkit/core/engine/commands/workflow/decisions.ts:850
SOURCE — TASK 16: EXIT_TESTS_TOUCHED = 11 from .bkit/core/engine/commands/workflow/steps.ts:197
WROTE — TASK 16: `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline`
SOURCE — TASK 17: addTakeoverTasks existingGroup target selection from .bkit/core/engine/commands/workflow/tasks.ts:461
SOURCE — TASK 17: takeover allocation conflict EXIT.NO = 1 from .bkit/core/engine/commands/workflow/tasks.ts:454
SOURCE — TASK 17: planTakeovers plan-order scan from .bkit/core/engine/commands/workflow/tests.ts:1280
WROTE — TASK 17: `.bkit/core/engine/commands/workflow/tasks.test.ts` `addTakeoverTasks rejects placing a new takeover task into an earlier reused group ahead of its from owner`
SOURCE — TASK 18: pendingTakeoverGroups task filter and readTestFirst scan from .bkit/core/engine/commands/workflow/tasks.ts:254
SOURCE — TASK 18: addTakeoverTasks lastGroupPending check from .bkit/core/engine/commands/workflow/tasks.ts:458
SOURCE — TASK 18: bkit tasks takeover --pending output shape from .bkit/core/engine/commands/workflow/tasks.ts:848
WROTE — TASK 18: `.bkit/core/engine/commands/workflow/tasks.test.ts` `pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups`
SOURCE — TASK 19: buildChangedTestApprovals working-tree fs.readdirSync and fs.readFileSync from .bkit/core/engine/commands/workflow/tests.ts:543
SOURCE — TASK 19: isOldLayout pre-decisionLayout check from .bkit/core/engine/commands/workflow/open-decision.ts:216
SOURCE — TASK 19: exceptionRefusal commit-provenance check from .bkit/core/engine/commands/workflow/tests.ts:1839
SOURCE — TASK 19: skipProblem VERIFY_GAPS continue requirements from .bkit/core/engine/commands/workflow/open-decision.ts:506
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green`
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11`
SOURCE — TASK 20: buildChangedTestApprovals single-run startedCount regex from .bkit/core/engine/commands/workflow/tests.ts:535
SOURCE — TASK 20: lockBaselines cross-run row scan from .bkit/core/engine/commands/workflow/tests.ts:620
SOURCE — TASK 20: touchedTests lockBaselines approval lookup from .bkit/core/engine/commands/workflow/tests.ts:754
WROTE — TASK 20: `.bkit/core/engine/commands/workflow/tests.test.ts` `lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts`
