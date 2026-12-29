Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 17: tmp path `${abs}.bkit-migrate.tmp` and writeFileSync from .bkit/core/engine/ledgers/migrate.ts:189
WROTE — TASK 17: `.bkit/core/engine/ledgers/migrate.test.ts` `migrateStatusLogs leaves the target of a symbolic link at its temporary path unchanged`
SOURCE — TASK 18: resolveBkitBinary(top) and managedRunFor from .bkit/core/engine/commands/workflow/decisions.ts:314-336
WROTE — TASK 18: `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts in a linked worktree prints the owner command with the main checkout's bkit path`
SOURCE — TASK 19: whoMayAnswer readAt root from .bkit/core/engine/commands/workflow/decisions.ts:1692
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager run from the main checkout takes a MEDIUM challenge Accept on a worktree pause`
SOURCE — TASK 20: lone --fix-task form and step-done row shape from .bkit/core/engine/commands/workflow/decisions.ts:1767 and decisions.test.ts:4730
WROTE — TASK 20: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a question whose recorded answer already carries a fix task`
WROTE — TASK 20: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a pause a build-decision row already routed`
