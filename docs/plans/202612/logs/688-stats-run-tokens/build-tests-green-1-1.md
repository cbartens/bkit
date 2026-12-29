Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/688-stats-run-tokens-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/shared/chats.test.ts` "readChat times an Antigravity model call from packed step indices in gen_metadata" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "modelsBlock leaves out a packed Antigravity call timed outside the run" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock records OpenCode subagent peaks by agent type beside the orchestrator across the run's named chats" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock records Antigravity subagent peaks by agent type beside the orchestrator across the run's named chats" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock files a subagent with no agent name or an unsafe one under unknown on Claude Code and OpenCode" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock logs once per host for subagent chats whose model calls carry no time" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock files a named OpenCode fork's other children as subagents and leaves its unnamed root out" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock keeps a primary OpenCode block whose only in-run calls are a subagent's" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock records the Claude Code orchestrator peak from the main chat's calls inside the run beside its subagents" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock falls back from a Claude Code block holding only orchestrator and keeps it when no other host gives a block" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "context block counts calls by their own time across the run's Codex chats" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "drops a Claude Code chat id inherited by a Codex chat" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock falls back to a Codex chat the run's session rows name when the closing Claude Code chat has no subagent calls" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock reads the Codex store only for a run whose session rows name Codex" | red | passed |
| 3 | `.bkit/core/engine/ledgers/telemetry.test.ts` "validate accepts outcome context with opencode host and compaction advice counts, keeps legacy rows valid, and rejects unknown host" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows close from a Codex chat writes a codex context block the stats ledger accepts" | red | passed |

## Gaps

None.
