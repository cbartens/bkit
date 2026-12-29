Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 6: Running bkit worktrees setup from inside a mid-rebase .worktrees/{fid} or detached .worktrees/{other} — scoped detachedLinked to worktrees && outside .worktrees && !rebaseInProgress, checked worktreeHolding before dirty refusal, and ensured logDir exists before writing .rebase-failed (.bkit/core/engine/commands/workflow/worktrees.ts)
DONE — TASK 7: Running bkit workflows fail from main checkout for a registered linked worktree outside .worktrees/ — resolved worktree status.jsonl via resolveFeatureWorktree before statusLocation fallback in failState without touching lib.ts (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — TASK 8: Running bkit worktrees setup --worktrees when a registered linked worktree outside .worktrees/ already holds feat/{fid} — resolved wtDir via resolveFeatureWorktree(root, fid, target) after git worktree prune (.bkit/core/engine/commands/workflow/worktrees.ts)
DONE — TASK 9: Stale or replaced external worktree paths in resolveFeatureWorktree and parseWorktreeHolding — parsed full porcelain stanzas, skipped prunable stanzas, and verified existence, non-symlink, .git pointer under rootCommon, --show-toplevel, linked-worktree git-dir != common-dir, and shared git-common-dir before returning or spawning git in detached worktrees (.bkit/core/engine/commands/workflow/runtime.ts)
DONE — TASK 10: Recommended Codex [permissions.bkit] profile .git/config caveat — kept .git/config writable, dropped .git/hooks OS-sandbox overclaim, documented guardrail caveat in providers.md, CODEX_WORKTREE_GUIDANCE, and host-permissions.ts, refreshed mirrors with bkit upgrade, and rebuilt dist/ (.bkit/core/.bkit/providers.md, .bkit/core/engine/commands/workflow/worktrees.ts, .bkit/core/engine/checks/after/host-permissions.ts)
