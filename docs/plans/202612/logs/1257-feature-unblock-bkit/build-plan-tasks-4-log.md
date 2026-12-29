Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 15: worktreeHolding validates ownership against rootCommon with includeMain — added isMainCheckout/isOwnedWorktree to parseWorktreeHolding in runtime.ts and passed rootCommon from worktreeHolding in worktrees.ts (.bkit/core/engine/commands/workflow/runtime.ts, .bkit/core/engine/commands/workflow/worktrees.ts)
DONE — TASK 16: Updated Codex per-session opt-in guidance to document ~/.codex/bkit.config.toml with codex --profile bkit and default_permissions = ":workspace" with codex -c default_permissions=bkit (.bkit/core/.bkit/providers.md, .bkit/core/engine/commands/workflow/worktrees.ts, .bkit/core/engine/checks/after/host-permissions.ts)
DONE — TASK 17: Resolved worktreeStatus and status after abortRebase in failState so status.jsonl restored by aborting a rebase receives workflow-failed (.bkit/core/engine/commands/workflow/workflows.ts)
BLOCKED — TASK 18: test `.bkit/core/engine/commands/workflow/status.test.ts` `status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout` — the test seeds only 1 `workflow-started` debug run with `workflow-meta.debugAttempt: 3` while passing `--prompt-file`, where `debugStart` in `status.ts` computes `debugAttempt` via `runNumber(runs, "debug")` (1 for 1 run, never 3). `statusLocation` and `status route` do resolve and read the external worktree (`debugMode: "SOAK"` returned, and the `lib.test.ts` Task 18 test passes); rewrite the test to seed 3 debug runs (2 closed + 1 open) or assert `debugAttempt: 1`.
DONE — TASK 19: Removed guardrail-protection overclaim for .git/config and documented bkit-guardrails.cjs scope limit and trusted-repository requirement (.bkit/core/.bkit/providers.md, .bkit/core/engine/commands/workflow/worktrees.ts, .bkit/core/engine/checks/after/host-permissions.ts)
