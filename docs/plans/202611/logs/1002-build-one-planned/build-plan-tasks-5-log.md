Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 16: buildChangedTestApprovals folds cross-workflow decision-answer rows without filtering to approval.workflow — ship --reject rows now invalidate assumed CHANGED_TESTS acceptances (.bkit/core/engine/commands/workflow/tests.ts)
DONE — TASK 17: addTakeoverTasks rejects placing a new takeover task into an earlier reused group ahead of its from owner — throws takeover allocation conflict before writing plan or status (.bkit/core/engine/commands/workflow/tasks.ts)
DONE — TASK 18: pendingTakeoverGroups excludes ticked takeover tasks from pending detection and returned task lists — completed takeover tasks no longer block later groups or reopen closed last groups (.bkit/core/engine/commands/workflow/tasks.ts)
DONE — TASK 19: buildChangedTestApprovals reads decision files exclusively from committed HEAD and refuses code-step commit provenance — uncommitted or working-tree-rewritten decision files cannot approve changedTests (.bkit/core/engine/commands/workflow/tests.ts, .bkit/core/engine/commands/workflow/tests.test.ts)
DONE — TASK 20: buildChangedTestApprovals and lockBaselines track changedTests run numbers across workflow-started boundaries — prior runs approved CHANGED_TESTS decisions remain valid without pre-approving newer runs (.bkit/core/engine/commands/workflow/tests.ts)
