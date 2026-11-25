Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: outbox path .git/bkit-outbox/{FID} from .bkit/core/engine/commands/workflow/worktrees.ts:613
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a resume after a refused step commits the run record only and sets the source edits aside`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: an untracked source file left by a failed run is set aside and removed from the tree`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a leftover binary file is held byte for byte in the patch and restored`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a leftover in a path with a space is set aside`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a resume with no leftover outside the record writes no patch and says so`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a patch that cannot be written stops the resume with the tree as it found it`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/worktrees.test.ts` `works in the main checkout on its own branch: no worktree, no copy, no install`
