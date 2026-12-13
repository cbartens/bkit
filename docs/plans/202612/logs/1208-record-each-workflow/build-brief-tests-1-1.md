# Brief: group 1 — One shared chat reader (tests)

Plan: Record each workflow's host, model and effort from one chat reader Implementation Plan

## Why and what

### Context & Goals

After a workflow run, bkit often cannot say which host (Claude Code, Codex, Cursor, OpenCode or Antigravity) ran it, which model did the work, or at what effort. Three gaps cause this: only Claude Code and Antigravity get a `session` row; the Claude Code check can name the wrong host when a host launches another from its shell; and the `outcome` row holds no host, model or effort. This plan builds one shared chat reader (`.bkit/core/engine/shared/chats.ts`) out of the harvest's readers, moves the harvest and the close's context-size readers onto it, records the host on all five hosts (or `unknown`), and records host, model and effort for the main chat and each subagent prompt in the `outcome` row. Gaps are accepted: a value a host's files do not hold is left empty or marked `configured`, never guessed.

**Related Issues:**

- #1208 — Record each workflow's host, model and effort from one chat reader (Ready, `next:build`) — https://github.com/cbartens/bkit/issues/1208
- #836 — Record which host and model ran each workflow, on every host (closed as not planned; stopped branch `feat/836-record-host-model`) — https://github.com/cbartens/bkit/issues/836
- #1207 — Ship the harvest as bkit harvest stats and bkit harvest friction (waits on this issue) — https://github.com/cbartens/bkit/issues/1207
- #1201 — Record live subscription quota and usage on every workflow run (reads tokens through `shared/chats.ts`) — https://github.com/cbartens/bkit/issues/1201
- #526 — Telemetry: record per-workflow OpenCode cost in stats.jsonl — https://github.com/cbartens/bkit/issues/526
- #1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity — https://github.com/cbartens/bkit/issues/1046

---

### Narrative

A maintainer or consumer runs a bkit workflow on any of the five hosts. When the run closes, `.bkit/stats.jsonl` names the host that ran it, and the model and effort that did the work, for the main chat and for each subagent prompt, and `bkit stats` shows them per run.

### Success Criteria

- A run on each of the five hosts writes a `session` row naming that host, with a chat fingerprint whenever the host gives a chat id. A host that can't be told apart writes `platform: "unknown"`.
- A Codex, Cursor or OpenCode run started from a Claude Code shell, including through `bkit cursor` / `bkit opencode`, is recorded as that host, not `claude-code`.
- The `session` row lookup used at close filters by workflow and run, so one run never takes another run's host.
- The `outcome` row lists host, model and effort for the main chat and for each subagent prompt, each marked read, matched by time or configured. Fields the host doesn't keep are empty. `bkit stats` shows host, model and effort per run.
- The harvest, the close and the context-size readers all use `shared/chats.ts`; no other code in the engine or the harvest opens a host's chat files. The harvest's `harvest/stats.md` output is unchanged by the move, except these intended fixes:
  - A Codex subagent's counts no longer include the parent history Codex copies into the start of the subagent's file.
  - Antigravity and Cursor CLI subagents are listed under the chat that started them, not as main chats of their own.
  - Antigravity thinking tokens (`1.4.9`) are recorded on their own; output stays `1.4.3`, which already includes them. Antigravity cache-write, which the files never hold, is left empty instead of 0.
  - Antigravity model calls gain their effort and their time.
  - `openDb` no longer uses immutable mode, so rows still in a host database's `-wal` file are counted.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Per-agent-call snapshot lines in the workflows | `Exempt`: the close-time reader meets the goal | #836 re-scope comment |
| A `bkit-host` commit trailer | `Exempt`: the `session` row and `outcome.models` meet the goal | Future phase |
| Reading chat files during the run, with checkpoints, a cache or crash handling | `Exempt`: the close reads once | Future phase |
| An exact match of every model to the single agent call that used it | `Exempt`: the agent name is still recorded wherever the host's files give it | Future phase |
| Shipping the rest of the harvest (`bkit harvest stats`, `bkit harvest friction`) | `Exempt`: `shared/chats.ts` is built so it can serve it | #1207 |
| Run cost and idle time | `Exempt`: they read the records this plan returns | #526, #1046 |
| Quota and usage tokens per workflow | `Exempt`: reads tokens through `shared/chats.ts` | #1201 |

## Where it fits

- Group 1: One shared chat reader — this group
  - TASK 1: Create `shared/chats.ts` with the format helpers and the Claude Code and Codex readers — open
  - TASK 2: Add the OpenCode and Cursor readers and link chats to a run — open
  - TASK 3: Add the Antigravity reader — open
  - TASK 4: Point the harvest at `shared/chats.ts`, with `harvest/stats.md` changed only by the listed fixes — open
  - TASK 5: Move the close's context-size readers onto `shared/chats.ts` — open
- Group 2: Host, model and effort per run — next
  - TASK 6: Detect the host at workflow start and resume, `unknown` included — open
  - TASK 7: Let each host's session-start hook confirm its own host — open
  - TASK 8: Add the `outcome.models` entries and the configured-value reader — open
  - TASK 9: Record host, model and effort for the main chat and each subagent prompt at close — open
  - TASK 10: Show host, model and effort per run in `bkit stats`, and update the docs — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Create `shared/chats.ts` with the format helpers and the Claude Code and Codex readers
  - **CREATE:** `.bkit/core/engine/shared/chats.ts`: a `ChatRecord` tagged union (model call: id, time, model, effort, agent, tokens `{input, cacheWrite, cacheRead, output, thinking}`, each null when the host does not keep it; tool call; tool result; and the other events the harvest's `Tally` takes today: meta, text length, user text, skill call, summary text, compaction, close output, time stamp), `listChats(home, {platforms?, run?})` (every chat on the machine, or one run's chats) and `readChat(entry)` (`{main, subs: [{agent, records}]}`); move in `openDb` (always copying a database that has a `-wal` with that `-wal`, never immutable mode, which misses rows still in the `-wal`), `pbFields`, `pbAll` (with `pbStr`, `pbNum`, `pbTime`), `jsonLines` (the Codex `.zst` reader), `walkFiles` and `groupByRoot` as TypeScript; port the Claude Code and Codex readers to return records instead of feeding a `Tally`. Claude Code: one model-call record per `message.id`, the last usage seen. Codex: model and effort per turn from `turn_context.payload.model` and `turn_context.payload.effort`; skip the lines before `session_meta.payload.subagent_history_start_ordinal`; a subagent's thread id leads to its main chat through `parent_thread_id`. Honour `CLAUDE_CONFIG_DIR` and `CODEX_HOME` the way the close and the harvest do today.
  - **CREATE:** `.bkit/core/engine/shared/chats.test.ts`: fixture chats under a temp home.
  - **READ:** `listClaude` in `scripts/harvest/bkit-harvest.mjs`: Claude Code chat and subagent discovery.
  - **READ:** `scanTranscript` in `scripts/harvest/bkit-harvest.mjs`: Claude Code fields read today.
  - **READ:** `listCodex` in `scripts/harvest/bkit-harvest.mjs`: rollout discovery, archived copies, `parent_thread_id` and `agent_role`.
  - **READ:** `scanCodex` in `scripts/harvest/bkit-harvest.mjs`: `turn_context` model and effort, `token_count` turns.
  - **READ:** `Tally` in `scripts/harvest/bkit-harvest.mjs`: every event the records must carry so the harvest's counts stay the same.
  - **DONE WHEN:** `chats.test.ts` passes; `listChats` and `readChat` cover Claude Code and Codex, with no `Tally` in `shared/chats.ts`.
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/chats.test.ts` `listChats lists every Claude Code chat with its subagents, and only the named chat for one run` fails on `shared/chats.ts` not existing
    - `.bkit/core/engine/shared/chats.test.ts` `readChat returns one model-call record per Claude Code message.id with the last usage, model, effort and time` fails on a streamed message giving one record per line
    - `.bkit/core/engine/shared/chats.test.ts` `readChat names a Claude Code subagent's agent from its .meta.json agentType` fails on the subagent record having no agent
    - `.bkit/core/engine/shared/chats.test.ts` `readChat reads a Codex rollout and its .zst copy to the same records, with model and effort per turn from turn_context.payload` fails on no Codex reader
    - `.bkit/core/engine/shared/chats.test.ts` `readChat skips the copied parent history before subagent_history_start_ordinal in a Codex subagent rollout` fails on the parent's last token_count being counted as a subagent call
    - `.bkit/core/engine/shared/chats.test.ts` `listChats keys a Codex chat by session_meta.payload.id, folds subagents into it by parent_thread_id with agent from agent_role, and leads a subagent's id to its main chat` fails on no Codex listing
    - `.bkit/core/engine/shared/chats.test.ts` `readChat returns tool-call and tool-result records with the shell command, read path and error flag` fails on no tool records
    - `.bkit/core/engine/shared/chats.test.ts` `openDb reads a host database without creating -wal or -shm files beside it and sees rows still in its -wal` fails on `openDb` not exported from `shared/chats.ts`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Add the OpenCode and Cursor readers and link chats to a run
  - **DEPENDS ON:** 1
  - **UPDATE:** `.bkit/core/engine/shared/chats.ts`: port the OpenCode reader to records. Model, effort and agent are read per message, because main sessions switch them mid-session: `session_message` `data.model.id`, `data.model.variant` and `data.agent` (`session_v2.model` and `session_v2.agent` are only the current picks). Subagents fold under `session_v2.parent_id`, and a subagent's id leads to its main session.
  - **UPDATE:** `.bkit/core/engine/shared/chats.ts`: port the Cursor reader to records. Model from the per-message name (`providerOptions.cursor.modelName`); effort from that name's suffix, else from the chat setting `composerData.modelConfig.selectedModels[].parameters[]` (`effort` / `reasoning_effort`); `-fast` is not effort. Tokens null: no Cursor file holds per-call counts. A CLI chat's id is its `store.db` folder name; a CLI subagent folds under `meta` key `0` (hex JSON) `subagentInfo.parentAgentId`, agent from `subagentInfo.typeName`. An IDE chat's id is its `composerHeaders.composerId`; a subagent (`isSubagent`) folds under `subagentInfo.parentComposerId`, agent from `subagentTypeName`. A subagent's id leads to its main chat. An archived IDE parent with no `composerData` keeps model and effort null.
  - **UPDATE:** `.bkit/core/engine/shared/chats.ts`: move in `chatRuns` and `issueRef`, and add `chatIssues(records)` (the issues the chat's `/bkit-*` workflow starts name, by the `issueRef` rule). `listChats` with a run links a chat named by the run's `session` fingerprints or the host's chat id as `read`, else a chat `chatRuns` matches by repo, issue and time as `matched`.
  - **UPDATE:** `.bkit/core/engine/shared/chats.test.ts`: the OpenCode, Cursor and run-linking fixtures.
  - **READ:** `listOpencode` in `scripts/harvest/bkit-harvest.mjs`: forks counted from `time_created` on.
  - **READ:** `scanOpencode` in `scripts/harvest/bkit-harvest.mjs`: model, `variant` and tokens.
  - **READ:** `listCursor` in `scripts/harvest/bkit-harvest.mjs`: `state.vscdb` composers, CLI `store.db` chats (listed today with no parent and no agent), archived transcripts.
  - **READ:** `scanCursor` in `scripts/harvest/bkit-harvest.mjs`: `modelName` per message.
  - **READ:** `chatRuns` in `scripts/harvest/bkit-harvest.mjs`: the time-match rule.
  - **DONE WHEN:** `chats.test.ts` passes for OpenCode and Cursor, and `listChats` with a run returns each chat with how it was linked.
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/chats.test.ts` `readChat reads OpenCode model, effort from model.variant and agent per message, with tokens, and folds subagents by session_v2.parent_id` fails on no OpenCode reader
    - `.bkit/core/engine/shared/chats.test.ts` `listChats folds a Cursor CLI subagent under the chat its store.db meta subagentInfo.parentAgentId names, with agent from typeName` fails on no Cursor listing
    - `.bkit/core/engine/shared/chats.test.ts` `listChats finds the Cursor CLI chat whose store.db folder is the CURSOR_CONVERSATION_ID value` fails on no Cursor listing
    - `.bkit/core/engine/shared/chats.test.ts` `listChats finds a Cursor IDE chat by its composer id and folds subagents by subagentInfo.parentComposerId, with agent from subagentTypeName` fails on no Cursor listing
    - `.bkit/core/engine/shared/chats.test.ts` `readChat takes Cursor effort from the model name, else from the chat's selectedModels parameters, and never from -fast` fails on no Cursor reader
    - `.bkit/core/engine/shared/chats.test.ts` `readChat gives Cursor records no tokens, and an archived IDE parent with no composerData an empty model and effort` fails on no Cursor reader
    - `.bkit/core/engine/shared/chats.test.ts` `listChats links a run's chat by fingerprint as read, and otherwise by repo, issue and time as matched` fails on `listChats` ignoring the run
    - `.bkit/core/engine/shared/chats.test.ts` `chatIssues names the issues the chat's /bkit-* workflow starts name` fails on `chatIssues` not existing

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Add the Antigravity reader
  - **DEPENDS ON:** 1
  - **UPDATE:** `.bkit/core/engine/shared/chats.ts`: port the Antigravity reader to records, reading the conversation `.db` only. Model is `gen_metadata` `1.19` with any effort suffix removed; effort is the `(Low|Medium|High|XHigh)` suffix of `1.21`, else an effort suffix on `1.19`. Tokens: input `1.4.2`, cache-read `1.4.5`, output `1.4.3`, thinking `1.4.9`; cache-write null (`1.4.4` is never present). Context: `1.4.2` + `1.4.5`. Each call's time is the `metadata` field `1` of the steps its field `2` lists.
  - **UPDATE:** `.bkit/core/engine/shared/chats.ts`: Antigravity subagents. A child chat's spawner is the sender in its step 1 (`step_type` 101) field `114.4.3`; `conversation_summaries.parent_conversation_id`, `nesting_depth` and `gen_metadata` `1.20` point at the manager chat, so they are not used. The agent is the one bkit agent path `.agents/plugins/bkit/agents/<name>.md` in field `114.4.4`; none or several gives null.
  - **UPDATE:** `.bkit/core/engine/shared/chats.ts`: Antigravity roots. List `~/.gemini/antigravity`, `~/.gemini/antigravity-cli` and `~/.gemini/antigravity-ide`, plus `ANTIGRAVITY_APP_DATA_DIR` when set; dedupe by id; skip `.pb` files. Copy each `.db` with its `-wal` before reading, as `openDb` does. When `node:sqlite` cannot load or the `.db` is missing, read `brain/<id>/.system_generated/logs/transcript.jsonl`: model and effort from `PLANNER_RESPONSE.model` (`<model>-<effort>`, except names such as `gemini-3.5-flash-lite`), time and context from its token fields, agent from entry 1 (`SYSTEM_MESSAGE`).
  - **UPDATE:** `.bkit/core/engine/shared/chats.test.ts`: the Antigravity `.db` and transcript fixtures.
  - **READ:** `listAntigravity` in `scripts/harvest/bkit-harvest.mjs`: the three roots; it lists every child as a main chat of its own today.
  - **READ:** `scanAntigravity` in `scripts/harvest/bkit-harvest.mjs`: `gen_metadata` and `steps`.
  - **READ:** `antigravityContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: the transcript fields the fallback reads.
  - **DONE WHEN:** `chats.test.ts` passes for Antigravity, with model, effort, agent, tokens, context and time read from the `.db`, and from the transcript when the `.db` cannot be read.
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/chats.test.ts` `readChat reads an Antigravity model from 1.19 without its effort suffix, and effort from the 1.21 suffix, else the 1.19 suffix` fails on no Antigravity reader
    - `.bkit/core/engine/shared/chats.test.ts` `readChat reads Antigravity tokens, context and call times from the .db, with cache-write empty and thinking from 1.4.9` fails on no Antigravity reader
    - `.bkit/core/engine/shared/chats.test.ts` `readChat names an Antigravity subagent's agent from the one bkit agent path in its brief, and none when the brief names none or several` fails on no Antigravity reader
    - `.bkit/core/engine/shared/chats.test.ts` `listChats folds an Antigravity subagent under the chat its step 1 sender 114.4.3 names, not under the manager chat` fails on no Antigravity listing
    - `.bkit/core/engine/shared/chats.test.ts` `listChats lists Antigravity chats under all three roots once each and skips .pb files` fails on no Antigravity listing
    - `.bkit/core/engine/shared/chats.test.ts` `readChat falls back to the Antigravity transcript's PLANNER_RESPONSE.model for model and effort when the .db cannot be read` fails on no Antigravity reader

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Point the harvest at `shared/chats.ts`, with `harvest/stats.md` changed only by the listed fixes
  - **DEPENDS ON:** 2, 3
  - **UPDATE:** `HOSTS` in `scripts/harvest/bkit-harvest.mjs`: list each host through `listChats`; each chat's `load()` feeds `readChat` records into a `Tally` through a new `tallyOf(records)`. Import `shared/chats.ts` as TypeScript source, as the harvest already does for `commands/analysis.ts` and `commands/stats.ts`.
  - **DELETE:** `listClaude` in `scripts/harvest/bkit-harvest.mjs`: moved to `shared/chats.ts`.
  - **DELETE:** `scanTranscript` in `scripts/harvest/bkit-harvest.mjs`: moved to `shared/chats.ts`.
  - **DELETE:** `listCodex` in `scripts/harvest/bkit-harvest.mjs`: moved to `shared/chats.ts`.
  - **DELETE:** `scanCodex` in `scripts/harvest/bkit-harvest.mjs`: moved to `shared/chats.ts`.
  - **DELETE:** `listOpencode` in `scripts/harvest/bkit-harvest.mjs`: moved to `shared/chats.ts`.
  - **DELETE:** `scanOpencode` in `scripts/harvest/bkit-harvest.mjs`: moved to `shared/chats.ts`.
  - **DELETE:** `listCursor` in `scripts/harvest/bkit-harvest.mjs`: moved to `shared/chats.ts`.
  - **DELETE:** `scanCursor` in `scripts/harvest/bkit-harvest.mjs`: moved to `shared/chats.ts`.
  - **DELETE:** `listAntigravity` in `scripts/harvest/bkit-harvest.mjs`: moved to `shared/chats.ts`.
  - **DELETE:** `scanAntigravity` in `scripts/harvest/bkit-harvest.mjs`: moved to `shared/chats.ts`.
  - **DELETE:** `openDb` in `scripts/harvest/bkit-harvest.mjs`: moved to `shared/chats.ts`, with `pbFields`, `pbAll`, `jsonLines`, `walkFiles` and `groupByRoot`.
  - **DELETE:** `chatRuns` in `scripts/harvest/bkit-harvest.mjs`: moved to `shared/chats.ts`, with `issueRef`; the harvest imports both back.
  - **UPDATE:** `scripts/harvest/bkit-harvest.test.mjs`: move the readers' tests to `chats.test.ts`; keep every report and row test.
  - **UPDATE:** `package.json`: run `test:harvest` under `tsx`, because plain `node` cannot load the engine's TypeScript with its `.js` import paths.
  - **DONE WHEN:** the existing harvest tests pass unchanged apart from the moved reader tests; `harvest/stats.md` built from a fixture home of all five hosts differs before and after the move only by the fixes in § Success Criteria; the harvest holds no list or read code for any host.
  - **TEST FIRST:**
    - `scripts/harvest/bkit-harvest.test.mjs` `tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave` fails on `tallyOf` not existing
    - `scripts/harvest/bkit-harvest.test.mjs` `the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them` fails on each subagent being listed as a main chat

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Move the close's context-size readers onto `shared/chats.ts`
  - **DEPENDS ON:** 3, 4
  - **UPDATE:** `agentContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: build the Claude Code subagent peaks and the Antigravity orchestrator peak from `readChat` model-call records inside the run, with the same output as today.
  - **DELETE:** `subagentCalls` in `.bkit/core/engine/commands/workflow/run-facts.ts`: replaced by `readChat`.
  - **DELETE:** `plannerCalls` in `.bkit/core/engine/commands/workflow/run-facts.ts`: replaced by `readChat`.
  - **DELETE:** `claudeContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: its folder walk replaced by `listChats`.
  - **DELETE:** `antigravityContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: its folder walk replaced by `listChats`.
  - **UPDATE:** `claudeTranscripts` in `.bkit/core/engine/commands/workflow/run-facts.ts`: keep only the chat id; the folder comes from `shared/chats.ts`. Same for `antigravityTranscripts`.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.ts`: if #952 (Stats: split build time into work, tests, lock waits and owner waits) has landed, build its Claude Code idle timestamps (`claudeChatTimestamps`) on `readChat` records too, so no code outside `shared/chats.ts` opens a chat file. This task does not wait for #952.
  - **DONE WHEN:** the existing `agentContextBlock` tests in `run-facts.test.ts` pass unchanged, and only `shared/chats.ts` names a host's chat-file location in `.bkit/core/engine/` and `scripts/harvest/`.
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/chats.test.ts` `no engine or harvest file outside shared/chats.ts names a host's chat-file location` fails on `run-facts.ts` reading `projects/<project>/<session>/subagents` and `brain/<id>/.system_generated/logs/transcript.jsonl` itself

<!-- bkit:task 5 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Claude Code chats are listed with their subagents, or only one run's named chat | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| One Claude Code model-call record per `message.id`, last usage wins | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| A Claude Code subagent's agent comes from its `.meta.json` `agentType` | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| A Codex rollout and its `.zst` copy give the same records, with model and effort per turn from `turn_context.payload` | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| Codex copied parent history before `subagent_history_start_ordinal` is skipped | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| A Codex chat is keyed by `session_meta.payload.id`; subagents fold by `parent_thread_id`, agent from `agent_role`; a subagent's id leads to its main chat | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| Tool-call and tool-result records carry shell command, read path and error flag | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| A host database is read without creating `-wal` or `-shm` files beside it, and rows still in its `-wal` are seen | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| OpenCode model, effort (`model.variant`) and agent per message, tokens, subagents folded by `parent_id` | Unit | `.bkit/core/engine/shared/chats.test.ts` | 2 |
| A Cursor CLI subagent is folded under its spawner by `store.db` `meta` key `0` `subagentInfo.parentAgentId`, agent from `typeName` | Unit | `.bkit/core/engine/shared/chats.test.ts` | 2 |
| The Cursor CLI chat whose `store.db` folder is the `CURSOR_CONVERSATION_ID` value is found by id | Unit | `.bkit/core/engine/shared/chats.test.ts` | 2 |
| A Cursor IDE chat is found by its composer id; subagents fold by `subagentInfo.parentComposerId`, agent from `subagentTypeName` | Unit | `.bkit/core/engine/shared/chats.test.ts` | 2 |
| Cursor effort comes from the model name, else the chat setting; `-fast` is not effort | Unit | `.bkit/core/engine/shared/chats.test.ts` | 2 |
| Cursor records carry no tokens; an archived IDE parent with no `composerData` has model and effort empty | Unit | `.bkit/core/engine/shared/chats.test.ts` | 2 |
| A run's chat links by fingerprint as `read`, else by repo, issue and time as `matched` | Unit | `.bkit/core/engine/shared/chats.test.ts` | 2 |
| `chatIssues` names the issues the chat's `/bkit-*` workflow starts name | Unit | `.bkit/core/engine/shared/chats.test.ts` | 2 |
| Antigravity model is `1.19` without its effort suffix; effort from the `1.21` suffix, else the `1.19` suffix | Unit | `.bkit/core/engine/shared/chats.test.ts` | 3 |
| Antigravity tokens, context and call times come from the `.db`; cache-write is empty; thinking tokens are `1.4.9` | Unit | `.bkit/core/engine/shared/chats.test.ts` | 3 |
| An Antigravity subagent's agent comes from the one bkit agent path in its brief; none or several leaves it empty | Unit | `.bkit/core/engine/shared/chats.test.ts` | 3 |
| Antigravity subagents fold under the chat their step 1 sender `114.4.3` names, not the manager | Unit | `.bkit/core/engine/shared/chats.test.ts` | 3 |
| Antigravity chats under all three roots are listed once each, and `.pb` files are skipped | Unit | `.bkit/core/engine/shared/chats.test.ts` | 3 |
| Without a readable `.db`, the Antigravity reader takes model and effort from the transcript's `PLANNER_RESPONSE.model` | Unit | `.bkit/core/engine/shared/chats.test.ts` | 3 |
| The harvest's `Tally` counts from `shared/chats.ts` records equal the old scanner's | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 4 |
| The harvest lists Antigravity and Cursor CLI subagents under their spawner | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 4 |
| No engine or harvest file outside `shared/chats.ts` names a host's chat-file location | Unit | `.bkit/core/engine/shared/chats.test.ts` | 5 |
