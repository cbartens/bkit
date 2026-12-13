Enforced: true
Verdict: null
Gaps: 14
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1208-record-each-workflow-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/shared/chats.test.ts` "listChats lists every Claude Code chat with its subagents, and only the named chat for one run" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/shared/chats.test.ts` "readChat returns one model-call record per Claude Code message.id with the last usage, model, effort and time" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/shared/chats.test.ts` "readChat names a Claude Code subagent's agent from its .meta.json agentType" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/shared/chats.test.ts` "readChat reads a Codex rollout and its .zst copy to the same records, with model and effort per turn from turn_context.payload" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/shared/chats.test.ts` "readChat skips the copied parent history before subagent_history_start_ordinal in a Codex subagent rollout" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/shared/chats.test.ts` "listChats keys a Codex chat by session_meta.payload.id, folds subagents into it by parent_thread_id with agent from agent_role, and leads a subagent's id to its main chat" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/shared/chats.test.ts` "readChat returns tool-call and tool-result records with the shell command, read path and error flag" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/shared/chats.test.ts` "openDb reads a host database without creating -wal or -shm files beside it and sees rows still in its -wal" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/shared/chats.test.ts` "readChat reads OpenCode model, effort from model.variant and agent per message, with tokens, and folds subagents by session_v2.parent_id" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/shared/chats.test.ts` "listChats folds a Cursor CLI subagent under the chat its store.db meta subagentInfo.parentAgentId names, with agent from typeName" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/shared/chats.test.ts` "listChats finds the Cursor CLI chat whose store.db folder is the CURSOR_CONVERSATION_ID value" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/shared/chats.test.ts` "listChats finds a Cursor IDE chat by its composer id and folds subagents by subagentInfo.parentComposerId, with agent from subagentTypeName" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/shared/chats.test.ts` "readChat takes Cursor effort from the model name, else from the chat's selectedModels parameters, and never from -fast" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/shared/chats.test.ts` "readChat gives Cursor records no tokens, and an archived IDE parent with no composerData an empty model and effort" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/shared/chats.test.ts` "listChats links a run's chat by fingerprint as read, and otherwise by repo, issue and time as matched" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/shared/chats.test.ts` "chatIssues names the issues the chat's /bkit-* workflow starts name" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/shared/chats.test.ts` "readChat reads an Antigravity model from 1.19 without its effort suffix, and effort from the 1.21 suffix, else the 1.19 suffix" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/shared/chats.test.ts` "readChat reads Antigravity tokens, context and call times from the .db, with cache-write empty and thinking from 1.4.9" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/shared/chats.test.ts` "readChat names an Antigravity subagent's agent from the one bkit agent path in its brief, and none when the brief names none or several" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/shared/chats.test.ts` "listChats folds an Antigravity subagent under the chat its step 1 sender 114.4.3 names, not under the manager chat" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/shared/chats.test.ts` "listChats lists Antigravity chats under all three roots once each and skips .pb files" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/shared/chats.test.ts` "readChat falls back to the Antigravity transcript's PLANNER_RESPONSE.model for model and effort when the .db cannot be read" | red-not-loaded | passed |
| 4 | `scripts/harvest/bkit-harvest.test.mjs` "tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave" | red | not passed |
| 4 | `scripts/harvest/bkit-harvest.test.mjs` "the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them" | red | not passed |
| 5 | `.bkit/core/engine/shared/chats.test.ts` "no engine or harvest file outside shared/chats.ts names a host's chat-file location" | red-not-loaded | passed |

## Gaps

- Task 4 `not-green` — the named test "tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave" did not run; the report holds "scripts/harvest/bkit-harvest.test.mjs" — Fixable: true — log: TASK 4: `scripts/harvest/bkit-harvest.test.mjs` `tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave` — not-green — Fixable: true
- Task 4 `not-green` — the named test "the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them" did not run; the report holds "scripts/harvest/bkit-harvest.test.mjs" — Fixable: true — log: TASK 4: `scripts/harvest/bkit-harvest.test.mjs` `the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them` — not-green — Fixable: true
- Task 4 `delete-still-referenced` — DELETE `listClaude` in `scripts/harvest/bkit-harvest.mjs` is still referenced: `.bkit/core/engine/shared/chats.ts:1555`, `.bkit/core/engine/shared/chats.ts:715`, `dist/shared/chats.js:1341`, `dist/shared/chats.js:561` — Fixable: null — log: TASK 4: delete-still-referenced — Fixable: null
- Task 4 `delete-still-referenced` — DELETE `listCodex` in `scripts/harvest/bkit-harvest.mjs` is still referenced: `.bkit/core/engine/shared/chats.ts:1556`, `.bkit/core/engine/shared/chats.ts:889`, `dist/shared/chats.js:1342`, `dist/shared/chats.js:748` — Fixable: null — log: TASK 4: delete-still-referenced — Fixable: null
- Task 4 `delete-still-referenced` — DELETE `scanCodex` in `scripts/harvest/bkit-harvest.mjs` is still referenced: `docs/plans/202611/logs/836-record-host-model/design-review-1.md:89` — Fixable: null — log: TASK 4: delete-still-referenced — Fixable: null
- Task 4 `delete-still-referenced` — DELETE `listOpencode` in `scripts/harvest/bkit-harvest.mjs` is still referenced: `.bkit/core/engine/shared/chats.ts:1557`, `.bkit/core/engine/shared/chats.ts:997`, `dist/shared/chats.js:1343`, `dist/shared/chats.js:851` — Fixable: null — log: TASK 4: delete-still-referenced — Fixable: null
- Task 4 `delete-still-referenced` — DELETE `listCursor` in `scripts/harvest/bkit-harvest.mjs` is still referenced: `.bkit/core/engine/shared/chats.ts:1173`, `.bkit/core/engine/shared/chats.ts:1558`, `dist/shared/chats.js:1016`, `dist/shared/chats.js:1344` — Fixable: null — log: TASK 4: delete-still-referenced — Fixable: null
- Task 4 `delete-still-referenced` — DELETE `listAntigravity` in `scripts/harvest/bkit-harvest.mjs` is still referenced: `.bkit/core/engine/shared/chats.ts:1480`, `.bkit/core/engine/shared/chats.ts:1559`, `dist/shared/chats.js:1274`, `dist/shared/chats.js:1345` — Fixable: null — log: TASK 4: delete-still-referenced — Fixable: null
- Task 4 `delete-still-referenced` — DELETE `openDb` in `scripts/harvest/bkit-harvest.mjs` is still referenced: `.bkit/core/engine/shared/chats.test.ts:24`, `.bkit/core/engine/shared/chats.test.ts:476`, `.bkit/core/engine/shared/chats.test.ts:478`, `.bkit/core/engine/shared/chats.test.ts:479`, `.bkit/core/engine/shared/chats.test.ts:497`, and 13 more — Fixable: null — log: TASK 4: delete-still-referenced — Fixable: null
- Task 4 `delete-still-referenced` — DELETE `chatRuns` in `scripts/harvest/bkit-harvest.mjs` is still referenced: `.bkit/core/engine/shared/chats.ts:1600`, `.bkit/core/engine/shared/chats.ts:478`, `dist/shared/chats.js:1386`, `dist/shared/chats.js:360`, `docs/plans/202611/logs/1102-ledgers-summaries-good/build-diff-1-1.md:2034` — Fixable: null — log: TASK 4: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `subagentCalls` in `.bkit/core/engine/commands/workflow/run-facts.ts` is still referenced: `docs/plans/202611/1122-support-antigravity-jsonl-plan.md:208`, `docs/plans/202611/1122-support-antigravity-jsonl-plan.md:226`, `docs/plans/202611/1122-support-antigravity-jsonl-plan.md:284`, `docs/plans/202611/logs/1122-support-antigravity-jsonl/build-brief-1-1.md:56`, `docs/plans/202611/logs/1122-support-antigravity-jsonl/build-brief-tests-1-1.md:56`, and 5 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `plannerCalls` in `.bkit/core/engine/commands/workflow/run-facts.ts` is still referenced: `docs/deferrals.jsonl:461`, `docs/plans/202611/logs/1122-support-antigravity-jsonl/build-diff-1-1.md:376`, `docs/plans/202611/logs/1122-support-antigravity-jsonl/build-diff-1-1.md:433`, `docs/plans/202611/logs/1122-support-antigravity-jsonl/build-diff-1-1.md:843`, `docs/plans/202611/logs/1122-support-antigravity-jsonl/build-diff-1-1.md:892`, and 8 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `claudeContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts` is still referenced: `.bkit/core/engine/commands/workflow/run-facts.ts:408`, `.bkit/core/engine/commands/workflow/run-facts.ts:491`, `.bkit/core/engine/commands/workflow/run-facts.ts:502`, `.bkit/core/engine/commands/workflow/run-facts.ts:508`, `dist/commands/workflow/run-facts.js:326`, and 27 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `antigravityContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts` is still referenced: `.bkit/core/engine/commands/workflow/run-facts.ts:437`, `.bkit/core/engine/commands/workflow/run-facts.ts:493`, `.bkit/core/engine/commands/workflow/run-facts.ts:500`, `.bkit/core/engine/commands/workflow/run-facts.ts:509`, `dist/commands/workflow/run-facts.js:350`, and 28 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null

## Runner output — `scripts/harvest/bkit-harvest.test.mjs`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/harvest/bkit-harvest.test.mjs

node:internal/modules/esm/resolve:272
    throw new ERR_MODULE_NOT_FOUND(
          ^

Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow/.bkit/core/engine/shared/json.js' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow/.bkit/core/engine/shared/chats.ts
    at finalizeResolution (node:internal/modules/esm/resolve:272:11)
    at moduleResolve (node:internal/modules/esm/resolve:879:10)
    at defaultResolve (node:internal/modules/esm/resolve:1006:11)
    at #cachedDefaultResolve (node:internal/modules/esm/loader:705:20)
    at #resolveAndMaybeBlockOnLoaderThread (node:internal/modules/esm/loader:725:38)
    at ModuleLoader.resolveSync (node:internal/modules/esm/loader:763:56)
    at #resolve (node:internal/modules/esm/loader:687:17)
    at ModuleLoader.getOrCreateModuleJob (node:internal/modules/esm/loader:607:35)
    at ModuleJob.syncLink (node:internal/modules/esm/module_job:276:33)
    at ModuleJob.link (node:internal/modules/esm/module_job:381:17) {
  code: 'ERR_MODULE_NOT_FOUND',
  url: 'file:///Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow/.bkit/core/engine/shared/json.js'
}

Node.js v24.22.0
✖ scripts/harvest/bkit-harvest.test.mjs (152.334542ms)
ℹ tests 1
ℹ suites 0
ℹ pass 0
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 162.683375

✖ failing tests:

test at scripts/harvest/bkit-harvest.test.mjs:1:1
✖ scripts/harvest/bkit-harvest.test.mjs (152.334542ms)
  'test failed'
 ELIFECYCLE  Command failed with exit code 1.
```
