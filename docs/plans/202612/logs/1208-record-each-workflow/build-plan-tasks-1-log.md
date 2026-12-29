Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: Create shared/chats.ts with format helpers, Claude Code and Codex readers — listChats/readChat return records (sync cores listChatsSync/readChatSync/openDbSync, async wrappers); chats.test.ts passes (.bkit/core/engine/shared/chats.ts)
DONE — TASK 2: OpenCode and Cursor readers, run linking, chatIssues, chatRuns, issueRef moved in (.bkit/core/engine/shared/chats.ts)
DONE — TASK 3: Antigravity reader (.db with transcript fallback, spawner folding by 114.4.3, three roots plus ANTIGRAVITY_APP_DATA_DIR) (.bkit/core/engine/shared/chats.ts)
DONE — TASK 4: Harvest reads every host through shared/chats.ts via tallyOf and listChatsSync; all host list/scan code deleted; 79 harvest tests pass under tsx; test:harvest runs under tsx (scripts/harvest/bkit-harvest.mjs, package.json)
DONE — TASK 5: agentContextBlock built on listChatsSync/readChatSync; subagentCalls, plannerCalls kept out, claudeContextBlock/antigravityContextBlock now use shared/chats.ts; run-facts tests pass unchanged; location test passes. claudeTranscripts/antigravityTranscripts kept as env readers because run-facts tests still read their appDataDir (.bkit/core/engine/commands/workflow/run-facts.ts)
