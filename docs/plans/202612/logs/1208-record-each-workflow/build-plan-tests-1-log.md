Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

WROTE — TASK 1: `.bkit/core/engine/shared/chats.test.ts` `listChats lists every Claude Code chat with its subagents, and only the named chat for one run`
WROTE — TASK 1: `.bkit/core/engine/shared/chats.test.ts` `readChat returns one model-call record per Claude Code message.id with the last usage, model, effort and time`
WROTE — TASK 1: `.bkit/core/engine/shared/chats.test.ts` `readChat names a Claude Code subagent's agent from its .meta.json agentType`
WROTE — TASK 1: `.bkit/core/engine/shared/chats.test.ts` `readChat reads a Codex rollout and its .zst copy to the same records, with model and effort per turn from turn_context.payload`
WROTE — TASK 1: `.bkit/core/engine/shared/chats.test.ts` `readChat skips the copied parent history before subagent_history_start_ordinal in a Codex subagent rollout`
WROTE — TASK 1: `.bkit/core/engine/shared/chats.test.ts` `listChats keys a Codex chat by session_meta.payload.id, folds subagents into it by parent_thread_id with agent from agent_role, and leads a subagent's id to its main chat`
WROTE — TASK 1: `.bkit/core/engine/shared/chats.test.ts` `readChat returns tool-call and tool-result records with the shell command, read path and error flag`
WROTE — TASK 1: `.bkit/core/engine/shared/chats.test.ts` `openDb reads a host database without creating -wal or -shm files beside it and sees rows still in its -wal`
WROTE — TASK 2: `.bkit/core/engine/shared/chats.test.ts` `readChat reads OpenCode model, effort from model.variant and agent per message, with tokens, and folds subagents by session_v2.parent_id`
WROTE — TASK 2: `.bkit/core/engine/shared/chats.test.ts` `listChats folds a Cursor CLI subagent under the chat its store.db meta subagentInfo.parentAgentId names, with agent from typeName`
WROTE — TASK 2: `.bkit/core/engine/shared/chats.test.ts` `listChats finds the Cursor CLI chat whose store.db folder is the CURSOR_CONVERSATION_ID value`
WROTE — TASK 2: `.bkit/core/engine/shared/chats.test.ts` `listChats finds a Cursor IDE chat by its composer id and folds subagents by subagentInfo.parentComposerId, with agent from subagentTypeName`
WROTE — TASK 2: `.bkit/core/engine/shared/chats.test.ts` `readChat takes Cursor effort from the model name, else from the chat's selectedModels parameters, and never from -fast`
WROTE — TASK 2: `.bkit/core/engine/shared/chats.test.ts` `readChat gives Cursor records no tokens, and an archived IDE parent with no composerData an empty model and effort`
WROTE — TASK 2: `.bkit/core/engine/shared/chats.test.ts` `listChats links a run's chat by fingerprint as read, and otherwise by repo, issue and time as matched`
WROTE — TASK 2: `.bkit/core/engine/shared/chats.test.ts` `chatIssues names the issues the chat's /bkit-* workflow starts name`
WROTE — TASK 3: `.bkit/core/engine/shared/chats.test.ts` `readChat reads an Antigravity model from 1.19 without its effort suffix, and effort from the 1.21 suffix, else the 1.19 suffix`
WROTE — TASK 3: `.bkit/core/engine/shared/chats.test.ts` `readChat reads Antigravity tokens, context and call times from the .db, with cache-write empty and thinking from 1.4.9`
WROTE — TASK 3: `.bkit/core/engine/shared/chats.test.ts` `readChat names an Antigravity subagent's agent from the one bkit agent path in its brief, and none when the brief names none or several`
WROTE — TASK 3: `.bkit/core/engine/shared/chats.test.ts` `listChats folds an Antigravity subagent under the chat its step 1 sender 114.4.3 names, not under the manager chat`
WROTE — TASK 3: `.bkit/core/engine/shared/chats.test.ts` `listChats lists Antigravity chats under all three roots once each and skips .pb files`
WROTE — TASK 3: `.bkit/core/engine/shared/chats.test.ts` `readChat falls back to the Antigravity transcript's PLANNER_RESPONSE.model for model and effort when the .db cannot be read`
WROTE — TASK 4: `scripts/harvest/bkit-harvest.test.mjs` `tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave`
WROTE — TASK 4: `scripts/harvest/bkit-harvest.test.mjs` `the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them`
WROTE — TASK 5: `.bkit/core/engine/shared/chats.test.ts` `no engine or harvest file outside shared/chats.ts names a host's chat-file location`
SOURCE — TASK 1: Claude effort from line field effort, tokens from message.usage from scripts/harvest/bkit-harvest.mjs:820
SOURCE — TASK 1: Codex turn_context model/effort, token_count last_token_usage from scripts/harvest/bkit-harvest.mjs:2933
SOURCE — TASK 2: OpenCode data.model.id/variant/tokens from scripts/harvest/bkit-harvest.mjs:3060
SOURCE — TASK 2: Cursor store.db meta key 0 hex JSON, blobs, composerHeaders from scripts/harvest/bkit-harvest.mjs:3117
SOURCE — TASK 3: Antigravity gen_metadata 1.19, 1.4.2/3/5, steps type 101 from scripts/harvest/bkit-harvest.mjs:3400
SOURCE — TASK 3: transcript PLANNER_RESPONSE created_at/input_tokens/cache_read_tokens from .bkit/core/engine/commands/workflow/run-facts.ts:428
