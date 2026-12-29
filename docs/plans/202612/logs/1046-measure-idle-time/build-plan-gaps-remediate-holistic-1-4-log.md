Verdict: FAIL
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 7 Codex rollout unreadable at listing time still recorded a measured idle — listCodex now records an unreadable rollout's mtime (unreadListedSince in shared/chats.ts), chatTimestamps drops the host when one is at or after the run start; new run-facts.test.ts case; dist rebuilt (.bkit/core/engine/shared/chats.ts, .bkit/core/engine/commands/workflow/run-facts.ts)
BLOCKED — Group gate: holistic gate (bkit tests changed) exit 1 twice on git ETIMEDOUT in unrelated worktrees.integration and shared-checkout.integration tests at machine load 17-42; the worktrees test passes alone, run-facts and chats tests pass (180), lint, prettier and typecheck pass
