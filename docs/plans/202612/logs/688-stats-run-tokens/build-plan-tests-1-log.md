Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: gen_metadata field 2 read via pbAll(b, "2") from .bkit/core/engine/shared/chats.ts:1659
WROTE — TASK 1: `.bkit/core/engine/shared/chats.test.ts` `readChat times an Antigravity model call from packed step indices in gen_metadata`
SOURCE — TASK 1: runCalls untimed-chat span rule from .bkit/core/engine/commands/workflow/run-facts.ts:1269
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `modelsBlock leaves out a packed Antigravity call timed outside the run`
SOURCE — TASK 2: OpenCode member agent from session_v2.agent and root agent null from .bkit/core/engine/shared/chats.ts:748-780 and :1175-1215
SOURCE — TASK 2: Antigravity spawner 114.4.3 and agent from brief path 114.4.4 from .bkit/core/engine/shared/chats.ts:1537 and :1796-1799
SOURCE — TASK 2: context size input + cacheRead (non-Claude) and input + cacheWrite + cacheRead (Claude) from .bkit/core/engine/commands/workflow/run-facts.ts:960-972
SOURCE — TASK 2: MODEL_ENTRY_AGENT key bound from .bkit/core/engine/ledgers/telemetry.ts:699
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock records OpenCode subagent peaks by agent type beside the orchestrator across the run's named chats`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock records Antigravity subagent peaks by agent type beside the orchestrator across the run's named chats`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock files a subagent with no agent name or an unsafe one under unknown on Claude Code and OpenCode`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock logs once per host for subagent chats whose model calls carry no time`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock files a named OpenCode fork's other children as subagents and leaves its unnamed root out`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock keeps a primary OpenCode block whose only in-run calls are a subagent's`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock records the Claude Code orchestrator peak from the main chat's calls inside the run beside its subagents`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock falls back from a Claude Code block holding only orchestrator and keeps it when no other host gives a block`
SOURCE — TASK 3: Codex context = last_token_usage.input_tokens (input - cached + cached), duplicate total_tokens skipped, agent from source.subagent.thread_spawn.agent_role or codex-<string> from .bkit/core/engine/shared/chats.ts:946-1085
SOURCE — TASK 3: CODEX_HOME used when home === os.homedir() from .bkit/core/engine/shared/chats.ts:1042-1046
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `context block counts calls by their own time across the run's Codex chats`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `drops a Claude Code chat id inherited by a Codex chat`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock falls back to a Codex chat the run's session rows name when the closing Claude Code chat has no subagent calls`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock reads the Codex store only for a run whose session rows name Codex`
SOURCE — TASK 3: validate refuses hosts outside CONTEXT_HOSTS from .bkit/core/engine/ledgers/telemetry.ts:654-658
SOURCE — TASK 3: statusTimestamp truncates to the second (call time set to the start row at) from .bkit/core/engine/ledgers/status.ts:1054
SOURCE — TASK 3: hook record state dir bkit-rules-advisory-<uid> under os.tmpdir() from .bkit/core/hooks/session-rules-advisory.js:19-22
WROTE — TASK 3: `.bkit/core/engine/ledgers/telemetry.test.ts` `validate accepts outcome context with opencode host and compaction advice counts, keeps legacy rows valid, and rejects unknown host`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows close from a Codex chat writes a codex context block the stats ledger accepts`
