Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 4: index lock, failed commit and folder removal — lock refused before deletion, restore through a temporary index with retries, landed commit detected, recovery command printed (.bkit/core/engine/commands/workflow/plans.ts)
DONE — TASK 5: stopped runs — all issues read first, lock and worktree checked again before deletion, SIGINT and SIGTERM held by withCleanup (.bkit/core/engine/commands/workflow/plans.ts)
DONE — TASK 6: leftover deletions — named in the leftover output field and the log with the recovery command (.bkit/core/engine/commands/workflow/plans.ts)
DONE — TASK 7: restore and commit writes — restore never overwrites and names the paths it left, commit takes only absent paths (.bkit/core/engine/commands/workflow/plans.ts)
DONE — TASK 8: held index lock — nothing deleted, restore reads the listed commit (.bkit/core/engine/commands/workflow/plans.ts)
