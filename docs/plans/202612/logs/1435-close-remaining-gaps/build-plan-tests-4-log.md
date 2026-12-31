Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 14: "tracked by git" from .bkit/core/engine/commands/launch.ts:247
SOURCE — TASK 14: "git could not list" from .bkit/core/engine/commands/launch.ts:262
SOURCE — TASK 16: "holds its own .git" from .bkit/core/engine/commands/launch.ts:270
SOURCE — TASK 14: BKIT_CURSOR_BIN from .bkit/core/engine/commands/launch.ts:26
WROTE — TASK 14: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when .bkit links to a tracked folder that holds its own .git`
WROTE — TASK 14: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks the file in a .bkit folder that holds its own .git`
WROTE — TASK 14: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link into a tracked .bkit submodule whose .git is gone`
WROTE — TASK 14: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link to an untracked file in a .bkit folder that holds its own .git`
WROTE — TASK 14: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link into a folder spelled .BKIT that holds its own .git`
WROTE — TASK 14: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a .bkit/.env link to another worktree's link`
WROTE — TASK 14: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link and says why when git is not installed`
WROTE — TASK 14: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when a repo above the start folder's own repo tracks it`
WROTE — TASK 15: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down`
WROTE — TASK 15: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo`
WROTE — TASK 15: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder`
WROTE — TASK 15: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder`
WROTE — TASK 15: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks`
WROTE — TASK 15: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks`
WROTE — TASK 15: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo`
WROTE — TASK 15: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link`
WROTE — TASK 15: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file`
WROTE — TASK 16: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone`
WROTE — TASK 16: `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit folder of the main checkout that keeps its own .git folder`
WROTE — TASK 16: `.bkit/core/engine/commands/launch.integration.test.ts` `ignores a .bkit/.env that is a link to a file in an unrelated repo`
WROTE — TASK 16: `.bkit/core/engine/commands/launch.integration.test.ts` `ignores a .bkit/.env that is a link into a .bkit repo in an unrelated repo`
WROTE — TASK 16: `.bkit/core/engine/commands/launch.integration.test.ts` `ignores .bkit/.env when .bkit is an untracked link to a folder that holds .git`
WROTE — TASK 16: `.bkit/core/engine/commands/launch.integration.test.ts` `ignores .bkit/.env when .bkit is a link into a folder whose .git file names no Git folder`
WROTE — TASK 16: `.bkit/core/engine/commands/launch.integration.test.ts` `ignores .bkit/.env when .bkit is a link to an untracked folder in the repo that holds .git`
WROTE — TASK 16: `.bkit/core/engine/commands/launch.integration.test.ts` `ignores .bkit/.env behind a chain of untracked links`
