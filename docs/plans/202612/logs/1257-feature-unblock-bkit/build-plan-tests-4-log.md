Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 15: worktreeHolding(root, branch) from .bkit/core/engine/commands/workflow/worktrees.ts:1761
SOURCE — TASK 15: parseWorktreeHolding(list, branch, rootCommon) from .bkit/core/engine/commands/workflow/runtime.ts:247
SOURCE — TASK 15: adoptDetached worktreeHolding check from .bkit/core/engine/commands/workflow/worktrees.ts:2128
SOURCE — TASK 16: CODEX_WORKTREE_GUIDANCE from .bkit/core/engine/commands/workflow/worktrees.ts:410
SOURCE — TASK 16: Codex sandbox advisories from .bkit/core/engine/checks/after/host-permissions.ts:277
SOURCE — TASK 16: Codex workspace-write advisory from .bkit/core/engine/checks/after/host-permissions.ts:283
SOURCE — TASK 19: CODEX_WORKTREE_GUIDANCE guardrail note from .bkit/core/engine/commands/workflow/worktrees.ts:421
SOURCE — TASK 19: Codex sandbox advisories guardrail note from .bkit/core/engine/checks/after/host-permissions.ts:277
SOURCE — TASK 17: failState status resolution and abortRebase from .bkit/core/engine/commands/workflow/workflows.ts:328
SOURCE — TASK 18: statusLocation from .bkit/core/engine/commands/lib.ts:1239
SOURCE — TASK 18: routeFile calling statusLocation from .bkit/core/engine/commands/workflow/status.ts:466
WROTE — TASK 16: `.bkit/core/engine/checks/after/host-permissions.test.ts` `advisory for Codex sandbox names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in`
WROTE — TASK 19: `.bkit/core/engine/checks/after/host-permissions.test.ts` `advisory for Codex sandbox states the guardrail limit on .git/config without claiming bkit guardrails protect it`
WROTE — TASK 18: `.bkit/core/engine/commands/lib.test.ts` `statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout`
WROTE — TASK 18: `.bkit/core/engine/commands/workflow/status.test.ts` `status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout`
WROTE — TASK 15: `.bkit/core/engine/commands/workflow/worktrees.test.ts` `worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid}`
WROTE — TASK 15: `.bkit/core/engine/commands/workflow/worktrees.test.ts` `setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid}`
WROTE — TASK 16: `.bkit/core/engine/commands/workflow/worktrees.test.ts` `addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in`
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/worktrees.test.ts` `addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it`
WROTE — TASK 17: `.bkit/core/engine/commands/workflow/workflows.test.ts` `failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees`
