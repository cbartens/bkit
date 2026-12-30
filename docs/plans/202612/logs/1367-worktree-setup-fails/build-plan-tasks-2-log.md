Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 3: Refuse the repeated install when the workspace file is outside the worktree — nearest pnpm-workspace.yaml above the worktree ends setup with exit 5 after one install, file named in the log (.bkit/core/engine/commands/workflow/worktrees.ts)
DONE — TASK 4: Refuse the repeated install when a node_modules folder resolves outside the worktree — purgedFolders added, 123/123 tests in the integration file pass, dist rebuilt, docs/testing.md updated. Hand check with real pnpm BEFORE the fix (30 December 2026, commit 049a067e5): the resume exited 0 after a second install, and the scratch main folder was emptied and reinstalled (marker.txt deleted, storeDir changed from store-a to store-b). AFTER the fix: 'create exit 0'; 'resume exit 5'; 'install not repeated: .../.worktrees/1-scratch/node_modules points outside the worktree, and the repeat would empty folders there'; no 'rebuilding node_modules' line; 'installs of the no-terminal kind: 1'; 'main entries before 24 after 24'; 'main file list: unchanged'; 'marker: keep'; .modules.yaml inode unchanged, storeDir still store-a; scratch folder removed (.bkit/core/engine/commands/workflow/worktrees.ts)
