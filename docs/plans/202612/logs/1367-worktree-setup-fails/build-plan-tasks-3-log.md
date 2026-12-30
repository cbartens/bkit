Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 5: Remove the worktree's own node_modules and repeat without CI — 124/124 tests in the integration file pass, purgedFolders and rebuildLeaves gone from source, docs and dist, dist rebuilt (.bkit/core/engine/commands/workflow/worktrees.ts, docs/testing.md, dist/commands/workflow/worktrees.js)
DONE — TASK 6: Keep folders outside the worktree when the install is repeated — docs/testing.md row updated, failure row re-appended CLOSED, all three 1367 low deferrals CLOSED, real pnpm runs below, the three planned tests pass (docs/testing.md, docs/failures.jsonl, docs/deferrals.jsonl)
NOTE — TASK 6: real run: pnpm 10.34.9, this branch's `dist/cli.js worktrees setup --workflow=build --worktrees`, `CI` unset, scratch git repos, own cache, first setup with `store-a` and second with `store-b`; "exit" below is the second setup's; every first setup exited 0; the file behind a link inside `node_modules` was kept in every case
NOTE — TASK 6: error line in each stopping case: `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY  Aborted removal of modules directory due to no TTY`
NOTE — TASK 6: rebuild line: `[bkit-worktrees] rebuilding node_modules: pnpm has to remove and reinstall it and had no terminal to confirm that in, so bkit removes it and runs the install once more`
NOTE — TASK 6: normal single project: no-TTY error once, rebuild line, exit 0, installed true
NOTE — TASK 6: normal workspace: no-TTY error once, rebuild line, exit 0, installed true
NOTE — TASK 6: package folder is a link: error once, rebuild line, exit 0; outside folder 1 -> 1 entries, nothing missing
NOTE — TASK 6: package node_modules is a link (shared lockfile): error once, rebuild line, exit 0; nothing missing outside, and the install wrote into the linked folder (2 -> 6 entries)
NOTE — TASK 6: package node_modules is a link, `sharedWorkspaceLockfile: false`: error twice, rebuild line, exit 5; outside folder 16 -> 16
NOTE — TASK 6: `modules-dir=../shared`: error twice, rebuild line, exit 5; outside folder 16 -> 16
NOTE — TASK 6: workspace file only in the main checkout: error twice, rebuild line, exit 5; main checkout's node_modules 17 -> 17
NOTE — TASK 6: root node_modules is a link: error once, `install not repeated: $BASE/.../.worktrees/42-thing/node_modules is a link`, exit 5; folder behind the link 18 -> 18
NOTE — TASK 6: `NPM_CONFIG_WORKSPACE_DIR` naming the main checkout: error twice, rebuild line, exit 5; main checkout's node_modules 17 -> 17
NOTE — TASK 6: `enableGlobalVirtualStore: true`: error once, rebuild line, exit 0; later `pnpm install --frozen-lockfile` and `pnpm install` exit 0 with no no-TTY error
