Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 2: plan-runbook-tasks clause and prompt carriers from .bkit/instructions.md:3884
SOURCE — TASK 2: Clause.texts / Clause.retired and checkClauses from .bkit/core/engine/tools/instructions.ts:48
WROTE — TASK 2: `.bkit/core/engine/tools/instructions.test.ts` `plan-runbook-tasks requires packing groups within caps`
SOURCE — TASK 3: PlanTaskBlock.done and PlanGroup.line from .bkit/core/engine/commands/workflow/plan-blocks.ts:76
SOURCE — TASK 3: PlanProblem and checkPlanText from .bkit/core/engine/commands/workflow/tests.ts:1236
SOURCE — TASK 3: CONFIG_DEFAULTS.tasks ({ maxPerGroup: 5, maxTestsPerGroup: 25, maxTestsPerTask: 10, maxTestFilesPerTask: 3 }) from .bkit/core/engine/shared/settings.ts:221
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/tests.test.ts` `flags adjacent unticked groups that fit in one group`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/tests.test.ts` `allows adjacent groups whose merged tasks or tests exceed caps`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/tests.test.ts` `ignores packing when an adjacent group has completed tasks`
SOURCE — TASK 5: Finding.clause, checkClauses and unlistedShared from .bkit/core/engine/tools/instructions.ts:80
SOURCE — TASK 5: CORPUS_CASE, CLAUSES, CORPUS and checkClauses(CLAUSES, CORPUS) from .bkit/core/engine/tools/instructions.test.ts:59
SOURCE — TASK 5: plan-runbook-tasks clause and prompt carriers from .bkit/instructions.md:3884
PASSES — TASK 5: `.bkit/core/engine/tools/instructions.test.ts` `plan-runbook-tasks requires packing groups within caps`: .bkit/instructions.md § plan-runbook-tasks and all 9 prompt carriers were already synced in TASK 2, and checkClauses(CLAUSES, CORPUS).filter((f) => f.clause === entry.name) verifies carrier sync without unlistedShared false positives
SOURCE — TASK 2: prompt: where-used and carriers spec from .bkit/instructions.md:3886
SOURCE — TASK 2: carriersLine(clause, files) from .bkit/core/engine/tools/instructions.ts:1057
PASSES — TASK 2: `.bkit/core/engine/tools/instructions.test.ts` `plan-runbook-tasks requires packing groups within caps`: .bkit/instructions.md § plan-runbook-tasks (lines 3884-3898) and all nine prompt carriers were already updated and synced on this branch in commit 105fe2472 before TASK 2 blocked on the earlier checkClauses([entry], CORPUS) call
