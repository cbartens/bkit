Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 2: Code step bypasses `requireOpenPlanTestsStep` by appending an uncommitted `build-plan-tests` row with `bkit steps done --commit=none` and re-recording a tampered planned test via `bkit tests red` — ignored `uncommitted: true` `build-plan-tests` rows in `requireOpenPlanTestsStep` (`.bkit/core/engine/commands/workflow/tests.ts`)
DONE — TASK 3: `bkit tests red` succeeds after `workflow-failed` or `workflow-done` closes a run with an unconsumed `build-plan-tests` row, mutating a closed run and injecting a live lock baseline — closed `open` window on `workflow-done` and `workflow-failed` rows in `requireOpenPlanTestsStep` (`.bkit/core/engine/commands/workflow/tests.ts`)
DONE — TASK 4: Closed runs (`workflow-done` / `workflow-failed`) and later non-code `step-done` rows leave an unconsumed `build-plan-tests` window open for `bkit tests red` — closed `open` window on `workflow-done`, `workflow-failed`, and any non-matching `step-done` row in `requireOpenPlanTestsStep` (`.bkit/core/engine/commands/workflow/tests.ts`)
DONE — TASK 5: Git `merge=union` duplicate or out-of-order `build-plan-tests` and `workflow-started` rows in `status.jsonl` reopen a consumed tests step and bypass `requireOpenPlanTestsStep` — deduplicated timestamped rows with `statusRowIdentity` and ordered them stably by `at` while preserving untimestamped row positions in `orderWorkflowRows` before slicing active run (`.bkit/core/engine/commands/workflow/tests.ts`)
