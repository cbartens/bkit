Step 2 sub-step 2 (Worktree Setup): `bkit worktrees setup --workflow=build --fid=1335-plan-review-ignores --month=202612 --detect` exited 5.

The worktree was resumed and rebased onto local `dev` (9f643704d) without conflict, but the dependency install failed: pnpm refused to remove the worktree's existing `node_modules` because the session has no terminal to confirm it (`ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`). The workflow names no recovery for an install failure.
