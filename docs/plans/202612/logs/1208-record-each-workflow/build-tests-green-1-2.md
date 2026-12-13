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

- Task 4 `not-green` — the named test "tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave" did not run; the report holds "slugFromRemote reads ssh and https remotes", "bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose", "expandedCommand reads opencode's anchor and Cursor's command block", "modelFamily gives one name per model across hosts", "versionAt is null before the first recorded version", … — Fixable: true — log: TASK 4: `scripts/harvest/bkit-harvest.test.mjs` `tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave` — not-green — Fixable: true
- Task 4 `not-green` — the named test "the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them" did not run; the report holds "slugFromRemote reads ssh and https remotes", "bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose", "expandedCommand reads opencode's anchor and Cursor's command block", "modelFamily gives one name per model across hosts", "versionAt is null before the first recorded version", … — Fixable: true — log: TASK 4: `scripts/harvest/bkit-harvest.test.mjs` `the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them` — not-green — Fixable: true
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
- Task 5 `delete-still-referenced` — DELETE `claudeContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts` is still referenced: `docs/plans/202611/1122-support-antigravity-jsonl-plan.md:349`, `docs/plans/202611/logs/1122-support-antigravity-jsonl/build-brief-2-1.md:56`, `docs/plans/202611/logs/1122-support-antigravity-jsonl/build-brief-tests-2-1.md:56`, `docs/plans/202611/logs/1122-support-antigravity-jsonl/build-diff-1-1.md:394`, `docs/plans/202611/logs/1122-support-antigravity-jsonl/build-diff-1-1.md:472`, and 19 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `antigravityContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts` is still referenced: `docs/plans/202611/1122-support-antigravity-jsonl-plan.md:349`, `docs/plans/202611/logs/1122-support-antigravity-jsonl/build-brief-2-1.md:56`, `docs/plans/202611/logs/1122-support-antigravity-jsonl/build-brief-tests-2-1.md:56`, `docs/plans/202611/logs/1122-support-antigravity-jsonl/build-diff-1-1.md:416`, `docs/plans/202611/logs/1122-support-antigravity-jsonl/build-diff-1-1.md:476`, and 20 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null

## Runner output — `scripts/harvest/bkit-harvest.test.mjs`

```
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (611.819792ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.188333ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (1.982333ms)
  ✔ plan marker and fence regexes are the TS parser's (0.467041ms)
  ✔ buildFacts keys verify rounds by group (0.641792ms)
  ✔ buildFacts still reads an old subPlan run (0.558917ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (2.560125ms)
  ✔ planShape reads groups (1.447667ms)
  ✔ planShape still reads an old sub-plan run (2.131125ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (2.119ms)
  ✔ validateTotals accepts every row the scans wrote (0.850041ms)
  ✔ validateTotals refuses each kind of mismatched total (16.23275ms)
  ✔ the writer skips a row that fails validateTotals and says why (1.062417ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (0.888625ms)
  ✔ a schema-2 chat row reads with context names (0.21525ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.772708ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.197209ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.183542ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.154708ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.3895ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (2.854292ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.690416ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (1.142875ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.367042ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.448083ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.1795ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.191ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.560792ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.085125ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.382584ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.341ms)
  ✔ run usage splits one chat by turn time (1.034125ms)
ℹ tests 67
ℹ suites 0
ℹ pass 67
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1444.28825
```
