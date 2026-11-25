Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 8: setAside scratch-index add from .bkit/core/engine/commands/workflow/worktrees.ts:687
SOURCE — TASK 9: wtChanged listing from .bkit/core/engine/commands/workflow/worktrees.ts:695
SOURCE — TASK 10: hook-dirtied resume pattern from .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:1509
SOURCE — TASK 11: resume guard from .bkit/core/engine/commands/workflow/worktrees.ts:1578
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a failed index listing stops the set-aside before any unstaged edit is lost`
WROTE — TASK 10: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended`
WROTE — TASK 11: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside`
