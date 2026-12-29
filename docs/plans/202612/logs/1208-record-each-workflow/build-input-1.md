## Session Prompt — this run's, newer than everything below

/bkit-build #1208

## Issue description — oldest

### Problem

After a workflow run, bkit often cannot say which host (Claude Code, Codex, Cursor, OpenCode or Antigravity) ran it, which model did the work, or at what effort. A real case: a consumer's build run had no record of its host, and its ship run had one. The best answer was "probably Codex", because the build commits had no Claude co-author lines. Nothing named it.

Three gaps cause this:

1. **Only Claude Code and Antigravity get a host row.** `recordChat` in `.bkit/core/engine/commands/workflow/workflows.ts` appends a `session` row only when `hostChat` in `.bkit/core/engine/commands/workflow/run-facts.ts` finds `CLAUDE_CODE_SESSION_ID` or `ANTIGRAVITY_CONVERSATION_ID`. On the other three hosts it writes nothing, so "no row" means both "another host" and "unknown".
2. **The Claude Code check can name the wrong host.** Hosts pass their environment down to whatever they launch. `codex exec` started from a Claude Code shell sees `CLAUDE_CODE_SESSION_ID` next to its own `CODEX_THREAD_ID`, so that Codex run is recorded as the Claude chat. `bkit cursor` and `bkit opencode` (`.bkit/core/engine/commands/launch.ts`) pass `process.env` through as well.
3. **Nothing records the model or effort.** The `outcome` row in `.bkit/stats.jsonl` (built in `closeWorkflow`, `workflows.ts`) has no host, model or effort. Its `context` block covers Claude Code and Antigravity context size only.

The harvest (`scripts/harvest/bkit-harvest.mjs`) already reads all five hosts' chat files and gets the model on every turn, and the effort on every host but Antigravity. But it runs only in bkit's own checkout and is never shipped, so consumer repos get nothing.

### Outcome

More workflow runs record which host ran them, and which model at which effort did the work, both for the workflow itself and for each subagent prompt. Gaps are accepted: when a host's files don't hold a value, the field is left empty or marked as bkit's configured value, never guessed.

### Scope: how each fact is recorded

<!-- prettier-ignore -->
| What | When | How | When it can't be read |
| --- | --- | --- | --- |
| Workflow host | Workflow start, and each resume | The host's session-start hook knows its own host for certain. Without the hook, walk up the parent processes to the nearest host program. Then read that host's own chat-id setting, and ignore other hosts' settings it inherited. A run resumed in another host gets a second `session` row. | `platform: "unknown"` row, never no row |
| Workflow model and effort | Workflow close | The shared chat reader (below) reads the run's main chat, call by call, because model and effort can change mid-chat. Effort comes from each turn's `effort` on Claude Code, each turn's `turn_context` on Codex, each message's `model.variant` on OpenCode, the per-message model name on Cursor (else the chat's own setting), and the `(Low\|Medium\|High\|XHigh)` suffix of the model's display name on Antigravity. | Chat not found: model and effort left empty. Effort not in the files: effort left empty. |
| Subagent host | Already known | Subagents run inside the workflow's host. | None |
| Subagent model and effort | Workflow close | The same reader. It finds which bkit agent each subagent ran as from the host's own files: Claude Code `agentType`, Codex `agent_role`, OpenCode each message's `agent`, Cursor `subagentTypeName` (IDE) or `subagentInfo.typeName` (CLI), and on Antigravity the bkit agent file path `.agents/plugins/bkit/agents/<name>.md` in the subagent's brief. A readable subagent chat always gives a `read` entry with the model and effort read from it; its agent is empty when the host's files don't name one (an Antigravity brief that names no bkit agent, or several). Subagent chat unreadable and its agent known: a separate entry with the model and effort bkit sets for that agent (`.bkit/core/engine/render/models.ts` model pins and effort map), marked "configured, not confirmed". Unreadable and agent unknown: no entry, since there is nothing to look up. |

**Linking a chat to its run:** use the host's chat id where it gives one. Otherwise take the chat in the same repo that worked on the same issue while the run was open (the harvest's `chatRuns` match), marked "matched by time".

**Where it is stored:** the run's `outcome` row in `.bkit/stats.jsonl` gets one entry for the main chat and one per subagent prompt. Each entry holds host, model, effort, the agent name where known, and how the values were found: read from the chat, matched by time, or configured. `bkit stats` shows host, model and effort per run.

### One shared chat reader, built from the harvest

Three chat-file readers exist today: the harvest (all five hosts, model and effort, not shipped), the workflow close in `run-facts.ts` (Claude Code and Antigravity, context size only), and the stopped build's `.bkit/core/engine/ledgers/model-evidence.ts` (models only). This issue replaces them with one module, `.bkit/core/engine/shared/chats.ts`. The harvest, the close and the close's context-size readers all use it.

<!-- prettier-ignore -->
| Part of the harvest | About how many lines | Moves into `shared/chats.ts`? |
| --- | --- | --- |
| Find chats and their subagents per host (`listClaude`, `listCodex`, `listOpencode`, `listCursor`, `listAntigravity`) | 400 | Yes. One call takes either one run (the close) or every chat on the machine (the harvest). The move fixes two listing gaps: the harvest lists every Antigravity subagent and every Cursor CLI subagent as a main chat of its own. |
| Read a chat per host (`scanTranscript`, `scanCodex`, `scanOpencode`, `scanCursor`, `scanAntigravity`) | 450 | Yes. Each read gives back every record in one shape: model calls (model, effort, agent name, time, tokens), tool calls and tool results. The close keeps only the model calls; the harvest passes the rest to `Tally`. |
| Format helpers: `openDb`, `pbFields`, `pbAll`, the Codex `.zst` reader | 120 | Yes. All built into Node 24 (`engines.node >=24`), so nothing new is installed. |
| Linking a chat to a run (`chatRuns`) | 20 | Yes |
| What a chat did (`Tally`: tool mix, bkit commands, shell classes, files read), chat and run rows, the old-row normaliser, `scanRuns`, the `harvest/stats.md` report, the run check, version history | 3260 | No. This is harvest-only reporting, and none of it opens a host's chat files. |

The harvest imports the TypeScript source of `shared/chats.ts`, as it already does for `commands/analysis.ts` and `commands/stats.ts` (`scripts/harvest/bkit-harvest.mjs:4944`). The reader also returns token counts, so the close's Claude Code and Antigravity context-size readers in `run-facts.ts` move onto it. After this change, `shared/chats.ts` is the only code that opens a host's chat files.

### Success criteria

- A run on each of the five hosts writes a `session` row naming that host, with a chat fingerprint whenever the host gives a chat id. A host that can't be told apart writes `platform: "unknown"`.
- A Codex, Cursor or OpenCode run started from a Claude Code shell, including through `bkit cursor` / `bkit opencode`, is recorded as that host, not `claude-code`.
- The `session` row lookup used at close filters by workflow and run, so one run never takes another run's host.
- The `outcome` row lists host, model and effort for the main chat and for each subagent prompt, each marked read, matched by time or configured. Fields the host doesn't keep are empty.
- `bkit stats` shows host, model and effort per run.
- The harvest, the close and the context-size readers all use `shared/chats.ts`; no other code in the engine or the harvest opens a host's chat files. The harvest's `harvest/stats.md` output is unchanged by the move, except these intended fixes:
  - A Codex subagent's counts no longer include the parent history Codex copies into the start of the subagent's file.
  - Antigravity and Cursor CLI subagents are listed under the chat that started them, not as main chats of their own.
  - Antigravity thinking tokens (`1.4.9`) are recorded on their own; output stays `1.4.3`, which already includes them. Antigravity cache-write, which the files never hold, is left empty instead of 0.
  - Antigravity model calls gain their effort and their time.
  - `openDb` no longer uses immutable mode, so rows still in a host database's `-wal` file are counted.

### Constraints and non-goals

- Stack-agnostic and POSIX-portable (`.agents/rules.md` § Provider parity).
- Read-only on the hosts' files, and fail-open: a file that can't be read leaves the field empty and never fails the close.
- No raw chat ids in the ledgers; keep `chatFingerprint` (`run-facts.ts`).
- Not in scope:
  - per-agent-call snapshot lines in the workflows;
  - a `bkit-host` commit trailer;
  - reading chat files during the run, with checkpoints, a cache or crash handling;
  - an exact match of every model to the single agent call that used it (the agent name is still recorded wherever the host's files give it);
  - shipping the rest of the harvest (`bkit harvest stats`, `bkit harvest friction`): [#1207 — Ship the harvest as bkit harvest stats and bkit harvest friction](https://github.com/cbartens/bkit/issues/1207), which waits on this issue. `shared/chats.ts` is built here so that it can serve the whole harvest: it lists one run's chats or every chat on the machine, and gives back every record it reads;
  - run cost and idle time: #526 — Telemetry: record per-workflow OpenCode cost in stats.jsonl (https://github.com/cbartens/bkit/issues/526) adds each OpenCode reply's cost to this reader's records, and #1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity (https://github.com/cbartens/bkit/issues/1046) takes its timestamps from them.

### What each host exposes

<!-- prettier-ignore -->
| Host | Chat id in the shell's environment | Where model and effort are recorded | How sure |
| --- | --- | --- | --- |
| Claude Code | `CLAUDE_CODE_SESSION_ID` (used today) | transcript `message.model` and each turn's `effort`; subagent agent from `.meta.json` `agentType` | confirmed live |
| Codex | `CODEX_THREAD_ID` = the rollout id (`session_meta.payload.id`, also the file name) | each turn's `turn_context.payload.model` and `turn_context.payload.effort` (also `collaboration_mode.settings.reasoning_effort`). 247 threads change effort and 286 change model mid-thread, so it is read per turn. Agent from `agent_role`. | Main chat confirmed live: 4 rollouts ran `printenv CODEX_THREAD_ID` and printed their own id. File name = `session_meta.payload.id` in 2260 of 2260 rollouts. Subagent confirmed live (codex 0.166.0, `codex exec` with multi_agent): the subagent printed its own rollout id, and that rollout's `session_meta.payload.source.subagent.thread_spawn.parent_thread_id` is the main id. |
| OpenCode | `OPENCODE_SESSION_ID` = `session_v2.id`; `OPENCODE=1` | each `session_message`'s `data.model.id`, `data.model.variant` (effort) and `data.agent`; main sessions switch both mid-session, and `session_v2.model` / `.agent` are only the current picks. Parent from `session_v2.parent_id`. | Main chat confirmed live: the program sets it per shell call, and 3 of 3 sessions printed their own id. Subagent confirmed live (opencode 2.1.4, `opencode run` with a task-tool subagent): the subagent printed its own session id, whose `session_v2.parent_id` is the main id. New sessions can sit only in `opencode.db-wal`, so the reader must read the WAL. |
| Cursor | `CURSOR_CONVERSATION_ID` = the CLI chat's `store.db` folder name, or the IDE composer id (`composerHeaders.composerId`) | per-message model name (an effort suffix such as `claude-opus-5-5-high`; `-fast` is speed, not effort), else the chat setting `composerData.modelConfig.selectedModels[].parameters[]` (`effort` / `reasoning_effort`). Subagents: IDE `composerHeaders.isSubagent`, `subagentTypeName`, `subagentInfo.parentComposerId`; CLI `store.db` `meta` key `0` `subagentInfo` (`typeName`, `parentAgentId`). No per-call token counts in any Cursor file. | CLI: read from the installed program (cursor-agent 2026.10.01). IDE: from the app's own code (`getSafeConversationId(args.conversationId)`), not seen live. Value in a subagent's shell not seen: Cursor is the only host where it is unobserved. `CURSOR_AGENT_CHAT_ID` comes from a shell snippet that child processes inherit, so it is not used. |
| Antigravity (app, `agy`) | `ANTIGRAVITY_CONVERSATION_ID` = the `conversations/<id>.db` and `brain/<id>/` id | the `.db`: `gen_metadata` `1.19` (model), `1.21` (display name with the effort suffix), tokens under `1.4`, and each call's steps (field `2`) whose `metadata` field `1` is the time. Subagent agent from the bkit agent path in its brief. Fallback when the `.db` is missing or `node:sqlite` can't load: `brain/<id>/.system_generated/logs/transcript.jsonl` `PLANNER_RESPONSE.model` (`<model>-<effort>`). | Confirmed: all 106 recorded bkit chat fingerprints match a `.db`. |

### Decisions already made

- The `session` row stays where the host is recorded.
- Owner, 2026-12-11:
  1. The shared reader returns tokens too, and the close's context-size readers move onto it.
  2. Chat id first; otherwise match by repo, issue and time, marked "matched by time".
  3. Antigravity effort and agent names are read. Effort comes from the `(Low|Medium|High|XHigh)` suffix of `gen_metadata` `1.21` (the model's display name), else from an effort suffix on `1.19`. The model is `1.19` with any effort suffix removed. The agent name comes from the bkit agent path `.agents/plugins/bkit/agents/<name>.md` in the subagent's brief: step 1's field `114.4.4` in the `.db`, or transcript entry 1 (`SYSTEM_MESSAGE`) in the fallback. When the brief names no bkit agent, or several, the agent is left empty.
  Owner, 2026-12-11, on every host: "record what we read as read and what we cannot read we record as configured separately". Every subagent whose chat can be read gets an entry with the model and effort read from it, marked read. A configured entry is written only for a subagent whose chat cannot be read, as its own entry, and only when its agent is known. With no agent there is no configured value to look up, so no entry is written for it.
  4. The reader lives at `.bkit/core/engine/shared/chats.ts`, and the harvest imports its TypeScript source.
  5. #1201 — Record live subscription quota and usage on every workflow run (https://github.com/cbartens/bkit/issues/1201) reads its per-workflow token counts through `shared/chats.ts`, not through readers of its own. Its token part waits on this issue; its quota part does not.
  6. #526 (OpenCode cost) and #1046 (idle time) also read through `shared/chats.ts`, with no readers of their own and no `opencode api get` call.
  7. Cursor effort: the per-message model name wins (for example `claude-opus-5-5-high`). The chat's setting `composerData.modelConfig.selectedModels[].parameters[]` (`effort` / `reasoning_effort`) is used only when the name carries no effort. `-fast` is speed, not effort.

### Reuse from the stopped build

The branch `feat/836-record-host-model` (at `1cf80dd8c`) is kept on this machine only: it is not pushed, and its worktree is removed. Read its files with `git show feat/836-record-host-model:<path>`. Reuse only what fits this scope:

- the parent-process walk (`platformOfProcess`) and the session-start hook detection. Not `resolveCaller`'s per-call receipts, which belong to the dropped per-call snapshots;
- the caller-identity work in plan group 1, where it doesn't depend on those receipts;
- the native readers in plan group 2, checked against the harvest readers first.

The fix for gap 1 in #836's handover is in the success criteria above. `latestRunHost`, which ignored the run filter, exists only on that branch; on `dev` the close reads `runStatusRows`, already filtered by workflow and run, and Task 9 uses it.

Once this issue ships, delete the local branch `feat/836-record-host-model`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A Codex, Cursor or OpenCode run started from a Claude Code shell, including through `bkit cursor` / `bkit opencode` (`launchApp` passes `process.env` through) | Recorded as that host with its own chat id; the inherited `CLAUDE_CODE_SESSION_ID` is ignored |
| No hook record, no host program among the parent processes, and no chat-id variable | One `session` row with `platform: "unknown"` and no `session` field; never no row |
| Two chat-id variables are each confirmed by a hook record (one inherited from a parent host) | The parent-process walk decides: the nearest host program wins, and only that host's own variable is read |
| A hook payload's session id differs from the host's chat-id variable | No confirmation for that chat; the parent-process walk decides |
| `ps` is missing, fails or takes over 250 ms | The walk returns no ancestors; detection falls back to a single hook-confirmed variable, else `unknown` |
| A run is resumed in another host | A second `session` row names the new host and chat |
| A run is resumed in the same chat | No new `session` row |
| Two runs of the same workflow in one `status.jsonl`, on different hosts | Each close reads only its own run's `session` rows (from its own `workflow-started` row on) and records its own host |
| The chat-id variable in a subagent's shell names the subagent's own chat (seen live on Codex and OpenCode; on Cursor assumed, not seen) | The reader walks up to the main chat: Codex `parent_thread_id`, Cursor IDE `subagentInfo.parentComposerId`, Cursor CLI `subagentInfo.parentAgentId`, OpenCode `session_v2.parent_id`. An id that already names a main chat is used as is. |
| `ANTIGRAVITY_CONVERSATION_ID` in a worker chat's shell names that worker | The worker is the workflow's main chat; no walk up to the manager chat |
| An Antigravity workflow chat is itself a worker under a manager chat | Its subagents are the chats whose step 1 (`step_type` 101) sender, field `114.4.3`, is the workflow chat. `conversation_summaries.parent_conversation_id`, `nesting_depth` and `gen_metadata` `1.20` point at the manager, so they are not used. |
| An Antigravity subagent's brief names one bkit agent path `.agents/plugins/bkit/agents/<name>.md` | The entry's agent is `<name>`, with model and effort read from the subagent's chat |
| An Antigravity subagent's brief names no bkit agent, or several | The entry keeps the model and effort read from the subagent's chat, marked `read`, with the agent empty |
| The same Antigravity chat id exists under `~/.gemini/antigravity` and `~/.gemini/antigravity-ide` | Read once (dedupe by id). `~/.gemini/antigravity-cli` (`agy`) chats are found even when `ANTIGRAVITY_APP_DATA_DIR` is unset. Legacy `.pb` files stay skipped. |
| `node:sqlite` cannot load, or an Antigravity `.db` is missing | The reader falls back to `brain/<id>/.system_generated/logs/transcript.jsonl`: model and effort from `PLANNER_RESPONSE.model` (`<model>-<effort>`; a name like `gemini-3.5-flash-lite` carries no effort). Some subagents have no transcript; their fields stay empty. |
| An archived Cursor IDE parent chat keeps no `composerData` | The main entry's model and effort stay empty; its subagents are still read |
| Any Cursor chat | Tokens are empty on every record: no Cursor file holds per-call token counts |
| A Codex subagent rollout starts with copied parent history (`session_meta.payload.subagent_history_start_ordinal`) | Lines before the ordinal are skipped: no parent `token_count`, compaction or tool call is counted for the subagent |
| Claude Code writes one streamed message over several transcript lines | One model-call record per `message.id`, carrying the last usage seen |
| The host gives no chat id, or the id names no chat the reader can find | The chat in the same repo that started this workflow for this issue while the run was open is used, marked `matched` |
| No chat is found for the run | The main entry holds the host, with model and effort empty |
| The main chat used several models or efforts during the run | The main entry takes the model and effort of most of its model calls inside the run; a tie goes to the later call |
| A subagent prompt's chat cannot be read, and its agent is known | A separate entry takes the model and effort from the agent file bkit installed for that host, marked `configured` |
| A subagent prompt's chat cannot be read, and its agent is unknown | No entry is written for it: there is no configured value to look up, and no entry with an empty agent is invented |
| The installed agent file is also missing or unreadable | The `configured` entry keeps model and effort empty |
| A chat file is locked, half-written, malformed or needs `node:sqlite` that cannot load | The field stays empty; the close never fails; no `-wal` or `-shm` file is created beside a host database |
| A host database holds new chats only in its `-wal` file (seen live on `opencode.db`: `?immutable=1` missed both new sessions) | The reader never opens a host database in immutable mode; it copies the database with its `-wal` and reads the copy, so those chats are found |
| A chat spans several runs | Only model calls whose time falls inside this run count |
| The harvest reads older `outcome` rows with no `models` block | `bkit stats` and `harvest/stats.md` omit the hosts table, so their output is unchanged |
| #952 (Stats: split build time into work, tests, lock waits and owner waits) lands before this issue | Its Claude Code idle-timestamp reader in `run-facts.ts` moves onto `shared/chats.ts` with the context-size readers |

### Derived Test Matrix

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
| A Codex run from a Claude Code shell is `codex`; the inherited Claude id is ignored | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| A Cursor or OpenCode run launched by `bkit cursor` / `bkit opencode` from a Claude Code shell is that host | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| Each host's chat id comes from its own variable | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| One hook-confirmed variable decides the host; two confirmed fall back to the walk | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| No hook, no host program and no variable gives `unknown` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| `readAncestry` lists ancestors nearest first, empty when `ps` fails | Unit | `.bkit/core/engine/commands/lib.test.ts` | 6 |
| `workflows start` writes a `platform: "unknown"` `session` row when no host is found | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| A run resumed in another host gets a second `session` row | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| Each host's session-start hook records its host for its session id | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 7 |
| A hook that cannot write the record still emits its advisory and exits 0 | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 7 |
| A hook record confirms only the matching host's chat-id variable | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 7 |
| `validate` accepts `outcome.models` entries and refuses a bad `role` or `source` | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 8 |
| `configuredModel` reads each host's installed agent model and effort; null without exiting when unreadable | Unit | `.bkit/core/engine/render/models.test.ts` | 8 |
| `configuredModel` reads OpenCode `variant` and Codex `model_reasoning_effort` as effort | Unit | `.bkit/core/engine/render/models.test.ts` | 8 |
| One main entry and one entry per subagent prompt, each with host, model, effort, agent and source `read` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| A chat found only by repo, issue and time is marked `matched` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| An unreadable subagent chat with a known agent gets a separate `configured` entry; with no known agent it gets no entry | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| Antigravity entries carry the effort and agent read; a brief naming no or several bkit agents gives a `read` entry with the agent empty; an unreadable main chat leaves model and effort empty | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| Two runs in one status file each record their own host | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 9 |
| An unreadable chat file never fails the close | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 9 |
| `computeRunFigures` lists one host row per run, none when no row has `models` | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 10 |
| `renderStatsMarkdown` shows host, model and effort per run | Unit | `.bkit/core/engine/commands/stats.test.ts` | 10 |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: One shared chat reader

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
  - **DONE WHEN:** the existing harvest tests pass unchanged apart from the moved reader tests; `harvest/stats.md` built from a fixture home of all five hosts differs before and after the move only by the fixes in § Success criteria; the harvest holds no list or read code for any host.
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->
### TASK GROUP 2: Host, model and effort per run

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** Detect the host at workflow start and resume, `unknown` included
  - **UPDATE:** `hostChat` in `.bkit/core/engine/commands/workflow/run-facts.ts`: return `{platform, id?}` for all five hosts or `platform: "unknown"`. Order: a single chat-id variable a hook record confirms (Task 7); else the nearest host program among the parent processes; then read only that host's own variable (`CLAUDE_CODE_SESSION_ID`, `CODEX_THREAD_ID`, `OPENCODE_SESSION_ID`, `CURSOR_CONVERSATION_ID`, `ANTIGRAVITY_CONVERSATION_ID`) and ignore the others. Port `platformOfProcess` from `feat/836-record-host-model:.bkit/core/engine/commands/workflow/run-facts.ts`, adding `agy` for Antigravity. Rewrite the doc comment that says no variable names the chat on Codex, OpenCode or Cursor.
  - **UPDATE:** `.bkit/core/engine/commands/lib.ts`: add `readAncestry`, ported from `feat/836-record-host-model:.bkit/core/engine/commands/lib.ts` (one `ps -A -o pid=,ppid=,lstart=,comm=` call, nearest first, at most 16 ancestors and 250 ms, empty on failure). Do not port `resolveCaller` or its receipts.
  - **UPDATE:** `recordChat` in `.bkit/core/engine/commands/workflow/workflows.ts`: always append a `session` row: `platform: "unknown"` with no `session` field when no host is found; append again when the platform or the chat differs from the run's last `session` row.
  - **READ:** `launchApp` in `.bkit/core/engine/commands/launch.ts`: it passes `process.env` through, so detection, not the launcher, drops inherited ids.
  - **DONE WHEN:** a start or resume on each host writes a `session` row naming it, with a chat fingerprint whenever that host's own variable is set; a run with no host found writes `platform: "unknown"`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a Codex run started from a Claude Code shell is codex: the nearest host process wins and the inherited CLAUDE_CODE_SESSION_ID is ignored` fails on `hostChat` returning `claude-code`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a Cursor or OpenCode run launched by bkit cursor or bkit opencode from a Claude Code shell is recorded as that host with its own chat id` fails on `hostChat` returning `claude-code`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `each host's chat id comes from its own variable` fails on Codex, OpenCode and Cursor giving no chat
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `one hook-confirmed variable decides the host, and two confirmed fall back to the parent-process walk` fails on `hostChat` taking no hook records
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `no hook record, no host program and no variable gives platform unknown` fails on `hostChat` returning undefined
    - `.bkit/core/engine/commands/lib.test.ts` `readAncestry lists ancestor names nearest first and is empty when ps fails` fails on `readAncestry` not existing
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start writes a session row with platform unknown when no host is found` fails on no row being written
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a run resumed in another host gets a second session row naming that host` fails on Codex not being detected
<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->
- [ ] **TASK 7:** Let each host's session-start hook confirm its own host
  - **DEPENDS ON:** 6
  - **UPDATE:** `rulesReadAdviceOnce` in `.bkit/core/hooks/session-rules-advisory.js`: at session start, also write the host name into the session's state file in the per-user state dir (`rulesAdvisoryStateDir`), keyed by the session id from the host's payload; fail-open.
  - **UPDATE:** `.bkit/core/hooks/preflight-rules.sh`: the same for the shell hooks, into the same state dir.
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-rules.cjs`: pass `codex` as the host.
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-rules.js`: pass `opencode` as the host.
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs`: pass `antigravity` as the host.
  - **UPDATE:** `.bkit/core/.claude/hooks/bkit-preflight.sh`: pass `claude-code` as the host.
  - **UPDATE:** `.bkit/core/.cursor/hooks/bkit-preflight.sh`: pass `cursor` as the host. Cursor's `sessionStart` payload holds `conversation_id` (the composer id), `model_id` and `model_params`; its session id is `conversation_id`.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.ts`: add the reader of those records that `hostChat` takes as hook confirmations: a record confirms a variable only when it names the same host and id.
  - **DONE WHEN:** after a session start on each host, `bkit workflows start` in that chat sees its chat confirmed; a hook that cannot write still emits its advisory and exits 0.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `each host's session-start hook records its host for its session id in the state dir` fails on no host being recorded
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `a hook that cannot write its host record still emits the advisory and exits 0` fails on the host write throwing
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a hook record confirms only the chat-id variable of the host and id it names` fails on no reader for the records
<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->
- [ ] **TASK 8:** Add the `outcome.models` entries and the configured-value reader
  - **UPDATE:** `OutcomePayload` in `.bkit/core/engine/ledgers/telemetry.ts`: add `models?: Array<{role: "main" | "subagent", host, model: string | null, effort: string | null, agent: string | null, source: "read" | "matched" | "configured"}>`.
  - **UPDATE:** `validate` in `.bkit/core/engine/ledgers/telemetry.ts`: check each `models` entry's `role`, `source`, `host` and field types.
  - **UPDATE:** `.bkit/core/engine/render/models.ts`: add `configuredModel(root, platform, agent)`: the model and effort in the agent file bkit installed for that host (`.claude/agents/<agent>.md` `model` / `effort`, `.cursor/agents/<agent>.md` `model` / `effort`, `.opencode/agents/<agent>.md` `model` / `variant`, `.codex/agents/<agent>.toml` `model` / `model_reasoning_effort`, the Antigravity file under `ANTIGRAVITY_AGENTS_DIR`), which install renders from the § Models pins and the effort map; null when unreadable; never exits.
  - **READ:** `parseModelLookupForColumn` in `.bkit/core/engine/render/models.ts`: it exits the process on a missing table, so the close must not call it.
  - **DONE WHEN:** `telemetry.test.ts` and `models.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validate accepts outcome.models entries and refuses an unknown role or source` fails on a bad entry being accepted
    - `.bkit/core/engine/render/models.test.ts` `configuredModel reads each host's installed agent model and effort, and returns null for a missing or unreadable file without exiting` fails on `configuredModel` not existing
    - `.bkit/core/engine/render/models.test.ts` `configuredModel reads OpenCode variant and Codex model_reasoning_effort as the effort` fails on `configuredModel` not existing
<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->
- [ ] **TASK 9:** Record host, model and effort for the main chat and each subagent prompt at close
  - **DEPENDS ON:** 5, 6, 8
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.ts`: add `modelsBlock`: the host from the run's own `session` rows (`runStatusRows`, so filtered by workflow and run) plus the closing chat; the run's chats from `listChats` (`read` or `matched`); one main entry (the model and effort of most of its model calls inside the run, a tie to the later call) and one entry per subagent prompt with a model call inside the run, model and effort read from that chat, marked `read`, agent from the host's files or empty when they name none (an Antigravity brief naming no bkit agent, or several); a separate `configured` entry from `configuredModel` only for an agent call in the main chat whose subagent chat cannot be read and whose agent is known, and no entry when the agent is unknown. Fail-open: any read error leaves fields empty.
  - **UPDATE:** `closeWorkflow` in `.bkit/core/engine/commands/workflow/workflows.ts`: write `models` on the `outcome` row.
  - **READ:** `runChats` in `.bkit/core/engine/commands/workflow/run-facts.ts`: the run's `session` fingerprints.
  - **READ:** `chatFingerprint` in `.bkit/core/engine/commands/workflow/run-facts.ts`: no raw chat id goes into a ledger.
  - **DONE WHEN:** a close on each host writes `outcome.models` with host, model and effort for the main chat and each subagent prompt, each marked `read`, `matched` or `configured`, and fields the host does not keep are empty.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `modelsBlock gives one main entry and one entry per subagent prompt with host, model, effort, agent and source read` fails on `modelsBlock` not existing
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a chat found only by repo, issue and time is marked matched` fails on `modelsBlock` not existing
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a subagent prompt whose chat cannot be read gets a separate configured entry when its agent is known, and no entry when it is not` fails on `modelsBlock` not existing
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `Antigravity entries carry the effort and agent read, a brief naming no or several bkit agents gives a read entry with the agent empty, and an unreadable main chat leaves model and effort empty` fails on `modelsBlock` not existing
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `two runs in one status file each record their own host in outcome.models` fails on the outcome row having no `models`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `an unreadable chat file never fails the close and the outcome row is still written` fails on the close throwing on a locked chat database
<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->
- [ ] **TASK 10:** Show host, model and effort per run in `bkit stats`, and update the docs
  - **DEPENDS ON:** 9
  - **UPDATE:** `RunFigures` in `.bkit/core/engine/commands/analysis.ts`: add one row per run (workflow, run, host, model, effort, source) from `outcome.models`.
  - **UPDATE:** `computeRunFigures` in `.bkit/core/engine/commands/analysis.ts`: fill those rows.
  - **UPDATE:** `runFigureSections` in `.bkit/core/engine/commands/stats.ts`: a hosts-and-models table, omitted when no `outcome` row carries `models`, so `harvest/stats.md` over older rows does not change.
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: document `outcome.models` and the `session` row's `platform: "unknown"`.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `session` row is written on all five hosts or as `unknown`, from the hook record, else the parent-process walk, then the host's own chat-id variable; a resume in another host adds a row; the close records host, model and effort. Rebuild `dist/`, then refresh the installed copies with `bkit upgrade`.
  - **DONE WHEN:** `analysis.test.ts` and `stats.test.ts` pass, and the docs match the fields written.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computeRunFigures lists one host row per run from outcome.models and none when no row has models` fails on `RunFigures` having no host rows
    - `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown shows host, model and effort per run` fails on no hosts table
<!-- bkit:task 10 end -->

<!-- bkit:group 2 end -->

### Open questions

Every host's chat id in a main chat's shell is confirmed (§ What each host exposes). In a subagent's shell, live runs on 2026-12-11 showed the variable names the subagent's own chat on Codex 0.166.0 and OpenCode 2.1.4, and Antigravity's worker ids are confirmed from disk. The reader therefore walks up from a subagent's id to the main chat (Codex `parent_thread_id`, OpenCode `session_v2.parent_id`). An id that already names a main chat is used as is. Two things are still unseen, both on Cursor:

- **The value in a Cursor subagent's shell.** The Cursor CLI was not logged in, so no subagent has printed it. The rule stays the same as on Codex and OpenCode: walk up through `subagentInfo.parentAgentId` (CLI) or `subagentInfo.parentComposerId` (IDE).
- **`CURSOR_CONVERSATION_ID` in the Cursor IDE.** The app's own code sets it to the composer id (`getSafeConversationId(args.conversationId)`, which leaves a uuid unchanged), but no IDE run has printed it. Meanwhile IDE chats link by composer id; if no composer has that id, the repo, issue and time match applies, as on every host.

Two choices in the tasks, accepted by the owner on 2026-12-11:

- **How the session-start hook tells the engine its host (Task 7):** the hook writes its host name and the session id from its payload into the per-session state file it already keeps (`rulesAdvisoryStateDir`). A chat-id variable counts as confirmed only when such a record names the same host and id.
- **`test:harvest` runs under `tsx` (Task 4):** once the harvest imports `shared/chats.ts`, plain `node` cannot load it, because the engine's imports end in `.js`. `pnpm harvest` already runs under `tsx`.

### References

- `.bkit/core/engine/commands/workflow/run-facts.ts` § `hostChat`, `chatFingerprint`, `agentContextBlock`
- `.bkit/core/engine/commands/workflow/workflows.ts` § `recordChat`, `closeWorkflow`
- `.bkit/core/engine/commands/launch.ts` § `bkit cursor` / `bkit opencode` environment merge
- `scripts/harvest/bkit-harvest.mjs` header § Hosts read, `chatRuns`
- #836 — Record which host and model ran each workflow, on every host (https://github.com/cbartens/bkit/issues/836), closed as not planned: its design (`docs/plans/202611/836-record-host-model-design.md`) and plan cover the larger scope listed under non-goals. Re-scope comment: https://github.com/cbartens/bkit/issues/836#issuecomment-7602512489. Handover: https://github.com/cbartens/bkit/issues/836#issuecomment-7602448582
- #526 — Telemetry: record per-workflow OpenCode cost in stats.jsonl (https://github.com/cbartens/bkit/issues/526)
- #721 — Model audit (https://github.com/cbartens/bkit/issues/721)
- #752 — Area: Agent hosts and model providers (https://github.com/cbartens/bkit/issues/752)

## Issue comment — posted 2026-12-10T23:36:48.000Z

Task list written into the body, so this goes straight to `/bkit-build` with no `/bkit-plan` run. Label changed from `next:plan` to `next:build`.

- **Size:** 9 tasks in 2 groups. Group 1 builds the shared chat reader and moves the harvest and the close onto it. Group 2 adds host detection, the model and effort entries, and `bkit stats`. All within the task and test caps. The repo's plan checker found every file and symbol the tasks name on `dev`. Its only complaints were the reuse and replacement tables that plan files carry, which an issue body doesn't have.
- **Open facts checked:** Codex and Cursor chat ids. Findings are under Open questions.
- **Found while planning:**
  - The close's Claude Code reader counts a streamed reply once per line, not once per reply.
  - Neither reader skips the parent history Codex copies into a subagent's file. In 9 or more local subagent files, this counts a token total in the millions as the subagent's own.
  
  Task 1 fixes both. That is the one intended change to `harvest/stats.md`.
- **Corrected:** `latestRunHost` exists only on the old branch. On `dev` the close already reads rows filtered by workflow and run (`runStatusRows`), and Task 8 uses that.
- **Two proposals await the owner:** how the session-start hook tells the engine its host (Task 6), and running `test:harvest` under `tsx` (Task 3).

## Issue comment — posted 2026-12-11T00:00:48.000Z

**Owner decision, 2026-12-11:** both proposals listed under Open questions are accepted as written. Nothing is left for the owner before the build.

- **Task 6:** each host's session-start hook writes its host name and the session id from its payload into the per-session state file it already keeps (`rulesAdvisoryStateDir`). A chat-id variable counts as confirmed only when such a record names the same host and id.
- **Task 3:** `test:harvest` runs under `tsx`.

## Issue comment — posted 2026-12-11T00:29:40.000Z

### Plan revised, 2026-12-11

The plan in the issue description is revised in place. The changes follow the host research and live checks run on 2026-12-11, and the owner's decisions on Antigravity, Cursor and unreadable subagents.

Changed:

- **Problem:** the harvest gets effort on every host but Antigravity.
- **Scope table:**
  - Model and effort are read call by call, because both change mid-chat.
  - Effort sources per host: Cursor takes the message's model name, else the chat setting; Antigravity takes the `1.21` display-name suffix.
  - Agent sources per host: OpenCode takes each message's `agent`; Cursor CLI takes `subagentInfo.typeName`; Antigravity takes the bkit agent path in the brief.
  - A readable subagent chat gives a `read` entry, with the agent empty when none is named. A `configured` entry is written only when the chat is unreadable and the agent is known.
- **Shared reader table:** the move fixes two listing gaps. Antigravity and Cursor CLI subagents are listed as main chats today.
- **Success criteria:** `harvest/stats.md` may change only by five listed fixes:
  - Codex copied history is no longer counted.
  - Subagents are listed under the chat that started them.
  - Antigravity thinking and cache-write tokens are recorded correctly.
  - Antigravity calls gain their effort and time.
  - `openDb` no longer uses immutable mode.
- **What each host exposes:** rewritten from the research.
  - Codex and OpenCode: main and subagent chat ids confirmed live.
  - Cursor: CLI and IDE ids, the effort order and the subagent fields are given; Cursor keeps no token counts.
  - Antigravity: one `.db` store, with the transcript as fallback.
- **Decisions:** decision 3 is replaced: Antigravity effort and agent are read, under the owner's read / configured rule. Decision 7 is new: the order Cursor effort is taken in.
- **Edge Cases:**
  - New rows: the Antigravity worker id; the worker-under-manager spawner; Antigravity briefs naming one agent, none or several; the three Antigravity roots and the `.pb` skip; the transcript fallback; an archived Cursor parent; Cursor tokens empty; an unreadable subagent with its agent known or unknown; a database whose new rows sit only in its `-wal`.
  - The subagent walk-up row now covers Codex, Cursor and OpenCode.
- **Derived Test Matrix:** 47 rows, including the rows for the new Tasks 2 and 3.
- **Tasks:**
  - Task 1 reads Codex model and effort per turn and walks a subagent's id up to its main chat. It also adds `thinking` tokens and copies each `-wal` file with its database.
  - Task 2 reads OpenCode per message and folds Cursor CLI subagents under their parents.
  - Task 3 is new: the Antigravity reader.
  - Task 4 adds the spawner-listing test and allows only the listed fixes.
  - Task 7 notes what Cursor's `sessionStart` payload holds.
  - Task 9 follows the owner's read / configured rule.
- **Open questions:** only the two Cursor gaps remain. The two task choices (the hook's host record, and `test:harvest` under `tsx`) are now recorded as accepted.

### Renumbered

<!-- prettier-ignore -->
| Old task | New task |
| --- | --- |
| 2 | 2 (OpenCode and Cursor readers, run linking) and 3 (Antigravity reader) |
| 3 | 4 |
| 4 | 5 |
| 5 | 6 |
| 6 | 7 |
| 7 | 8 |
| 8 | 9 |
| 9 | 10 |

### Dropped

Items in the #1208 body as it stood this morning (the live issue body) that the revised body no longer says, with the reason for each.

- **"The harvest ... gets model and effort on every turn"** (Problem). It gets no effort on Antigravity, so the sentence was wrong.
- **Old decision 3, "Antigravity effort and subagent names stay empty"**. The local chats hold both: effort is the suffix of `gen_metadata` `1.21`, and the agent is the bkit agent path in the subagent's brief (owner, 2026-12-11).
- **Old decision 3, second clause: "an unreadable subagent chat records bkit's configured model and effort"** (unconditional). A configured entry is now written only when the agent is known, as a separate entry. With no agent there is nothing to look up, so no entry is written (owner, 2026-12-11).
- **Scope table: "Antigravity effort left empty"** and **"Antigravity names no subagent, so its agent name is left empty"**. Both were overturned with decision 3.
- **Scope table: OpenCode agent from `session_v2.agent`** (and **old Task 2: "agent from `session_v2.agent`"**). Main sessions switch agent and effort mid-session, so both are read per message (`data.agent`, `data.model.variant`). `session_v2.agent` is only the current pick.
- **Host table: the "Codex 0.165.0" version pin.** The rollout id is confirmed across 2260 rollouts and live on 0.166.0, so the pin adds nothing.
- **Host table: Codex "rollout file id = `CODEX_THREAD_ID` by strong local evidence"**. It is now confirmed live, for the main chat and for a subagent.
- **Host table: OpenCode "confirmed live in #526"**. It is replaced by this issue's own live checks: the main chat 3 of 3, and a subagent on opencode 2.1.4.
- **Host table: `CURSOR_AGENT_CHAT_ID` as a Cursor chat-id variable.** It is set by a shell snippet that child processes inherit, so it is not used. It is still named in the table, but only to say that.
- **Host table: Cursor "IDE chats not checked"**. The app's own code sets `CURSOR_CONVERSATION_ID` to the composer id. It has not been seen live; this is stated in Open questions.
- **Host table: Antigravity "effort not confirmed" and "model field from the harvest only"**. Model, effort, tokens and call times are confirmed in the `.db`, and all 106 recorded fingerprints match a `.db`.
- **Antigravity read from two stores** (old Task 2: `conversations/<id>.db` for the harvest's numbers, plus `brain/<id>/.../transcript.jsonl` for the close's times and context). One store is enough: the `.db` has per-call times through each `gen_metadata` row's steps. The transcript is now only the fallback, for when the `.db` is missing or `node:sqlite` can't load.
- **Old Task 2: Antigravity "effort and agent null"** and its test **"... from the brain transcript, with effort and agent empty"**. Overturned with decision 3.
- **Old Task 8 test: "Antigravity entries leave effort and agent empty"** (and its matrix row). Overturned with decision 3.
- **Old matrix row: "Cursor CLI ... subagent agent from `subagentTypeName`"**. `subagentTypeName` is the IDE field. The CLI keeps the agent in `store.db` `meta` key `0` `subagentInfo.typeName`.
- **Edge case: "Antigravity chat → `effort` and `agent` empty on every entry"**. Overturned with decision 3.
- **Edge case example: "a Cursor IDE chat whose id is not a `~/.cursor/chats/*/<id>/store.db` folder"** (as the case for the time match). The IDE composer id is the chat id, so IDE chats link by id; the time match stays only as the general fallback.
- **Edge case: "`CODEX_THREAD_ID` in a subagent shell names the subagent's thread"** (Codex only). It is merged into one walk-up row for Codex, OpenCode and Cursor.
- **Success criterion: "`harvest/stats.md` unchanged ... except one fix"**. There are now six intended fixes:
  - Codex copied history is no longer counted.
  - Antigravity subagents are listed under the chat that started them.
  - Cursor CLI subagents are listed the same way.
  - Antigravity thinking and cache-write tokens are recorded correctly.
  - Antigravity calls gain their effort and their time.
  - `openDb` no longer uses immutable mode.
- **Old Task 3 DONE WHEN: `harvest/stats.md` "byte-identical before and after the move"**. It now reads "differs only by the fixes in § Success criteria", for the same reason.
- **Open questions: the Codex paragraph** ("almost certainly ... no rollout records the variable's value itself"). Confirmed live, for the main chat and for a subagent.
- **Open questions: the Cursor paragraph** ("Not checked for Cursor IDE chats ...; those fall back to the repo, issue and time match"). The IDE composer id is the chat id. What remains open is now only that the IDE value was not seen live, and the value in a Cursor subagent's shell.

## Plan — docs/plans/202612/1208-record-each-workflow-plan.md — uncommitted changes, newer than any commit

# Record each workflow's host, model and effort from one chat reader Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

After a workflow run, bkit often cannot say which host (Claude Code, Codex, Cursor, OpenCode or Antigravity) ran it, which model did the work, or at what effort. Three gaps cause this: only Claude Code and Antigravity get a `session` row; the Claude Code check can name the wrong host when a host launches another from its shell; and the `outcome` row holds no host, model or effort. This plan builds one shared chat reader (`.bkit/core/engine/shared/chats.ts`) out of the harvest's readers, moves the harvest and the close's context-size readers onto it, records the host on all five hosts (or `unknown`), and records host, model and effort for the main chat and each subagent prompt in the `outcome` row. Gaps are accepted: a value a host's files do not hold is left empty or marked `configured`, never guessed.

**Related Issues:**

- #1208 — Record each workflow's host, model and effort from one chat reader (Ready, `next:build`) — https://github.com/cbartens/bkit/issues/1208
- #836 — Record which host and model ran each workflow, on every host (closed as not planned; stopped branch `feat/836-record-host-model`) — https://github.com/cbartens/bkit/issues/836
- #1207 — Ship the harvest as bkit harvest stats and bkit harvest friction (waits on this issue) — https://github.com/cbartens/bkit/issues/1207
- #1201 — Record live subscription quota and usage on every workflow run (reads tokens through `shared/chats.ts`) — https://github.com/cbartens/bkit/issues/1201
- #526 — Telemetry: record per-workflow OpenCode cost in stats.jsonl — https://github.com/cbartens/bkit/issues/526
- #1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity — https://github.com/cbartens/bkit/issues/1046

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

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

### Process Sketch

- **WHEN** a workflow starts or resumes on any host **→ THEN** a `session` row names that host (from the host's session-start hook, else the nearest host program among the parent processes) and, when the host's own chat-id variable is set, the chat fingerprint; with no host found the row says `platform: "unknown"`.
- **WHEN** a workflow closes **→ THEN** the `outcome` row gets a `models` list: one `main` entry and one `subagent` entry per subagent prompt, each with host, model, effort, agent and source `read`, `matched` or `configured`.
- **WHEN** the owner runs `bkit stats` **→ THEN** a hosts-and-models table shows host, model and effort per run.
- **IF** a chat file cannot be read **→ THEN** the field stays empty and the close still writes its `outcome` row.

### Concrete Example

**Setup:** A maintainer runs `/bkit-build 1208` in Codex, started by `codex exec` from a Claude Code shell. The shell holds `CLAUDE_CODE_SESSION_ID` and Codex's own `CODEX_THREAD_ID`. One subagent ran as `bkit-build-tests`.

**Steps:**

1. User starts the workflow → System walks up the parent processes, finds `codex` first, reads `CODEX_THREAD_ID`, and writes a `session` row with `platform: "codex"` and a chat fingerprint.
2. User closes the workflow → System reads the Codex rollout and its subagent rollout and writes `outcome.models` with a `main` entry (model and effort of most of its calls inside the run) and a `subagent` entry with agent `bkit-build-tests`, each marked `read`.
3. User runs `bkit stats` → System shows both entries per run.

**Outcome:** The run's host is `codex`, never `claude-code`, and its model and effort are on record.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A Codex, Cursor or OpenCode run started from a Claude Code shell, including through `bkit cursor` / `bkit opencode` (`launchApp` passes `process.env` through) | Recorded as that host with its own chat id; the inherited `CLAUDE_CODE_SESSION_ID` is ignored |
| No hook record, no host program among the parent processes, and no chat-id variable | One `session` row with `platform: "unknown"` and no `session` field; never no row |
| Two chat-id variables are each confirmed by a hook record (one inherited from a parent host) | The parent-process walk decides: the nearest host program wins, and only that host's own variable is read |
| A hook payload's session id differs from the host's chat-id variable | No confirmation for that chat; the parent-process walk decides |
| `ps` is missing, fails or takes over 250 ms | The walk returns no ancestors; detection falls back to a single hook-confirmed variable, else `unknown` |
| A run is resumed in another host | A second `session` row names the new host and chat |
| A run is resumed in the same chat | No new `session` row |
| Two runs of the same workflow in one `status.jsonl`, on different hosts | Each close reads only its own run's `session` rows (from its own `workflow-started` row on) and records its own host |
| The chat-id variable in a subagent's shell names the subagent's own chat (seen live on Codex and OpenCode; on Cursor assumed, not seen) | The reader walks up to the main chat: Codex `parent_thread_id`, Cursor IDE `subagentInfo.parentComposerId`, Cursor CLI `subagentInfo.parentAgentId`, OpenCode `session_v2.parent_id`. An id that already names a main chat is used as is. |
| `ANTIGRAVITY_CONVERSATION_ID` in a worker chat's shell names that worker | The worker is the workflow's main chat; no walk up to the manager chat |
| An Antigravity workflow chat is itself a worker under a manager chat | Its subagents are the chats whose step 1 (`step_type` 101) sender, field `114.4.3`, is the workflow chat. `conversation_summaries.parent_conversation_id`, `nesting_depth` and `gen_metadata` `1.20` point at the manager, so they are not used. |
| An Antigravity subagent's brief names one bkit agent path `.agents/plugins/bkit/agents/<name>.md` | The entry's agent is `<name>`, with model and effort read from the subagent's chat |
| An Antigravity subagent's brief names no bkit agent, or several | The entry keeps the model and effort read from the subagent's chat, marked `read`, with the agent empty |
| The same Antigravity chat id exists under `~/.gemini/antigravity` and `~/.gemini/antigravity-ide` | Read once (dedupe by id). `~/.gemini/antigravity-cli` (`agy`) chats are found even when `ANTIGRAVITY_APP_DATA_DIR` is unset. Legacy `.pb` files stay skipped. |
| `node:sqlite` cannot load, or an Antigravity `.db` is missing | The reader falls back to `brain/<id>/.system_generated/logs/transcript.jsonl`: model and effort from `PLANNER_RESPONSE.model` (`<model>-<effort>`; a name like `gemini-3.5-flash-lite` carries no effort). Some subagents have no transcript; their fields stay empty. |
| An archived Cursor IDE parent chat keeps no `composerData` | The main entry's model and effort stay empty; its subagents are still read |
| Any Cursor chat | Tokens are empty on every record: no Cursor file holds per-call token counts |
| A Codex subagent rollout starts with copied parent history (`session_meta.payload.subagent_history_start_ordinal`) | Lines before the ordinal are skipped: no parent `token_count`, compaction or tool call is counted for the subagent |
| Claude Code writes one streamed message over several transcript lines | One model-call record per `message.id`, carrying the last usage seen |
| The host gives no chat id, or the id names no chat the reader can find | The chat in the same repo that started this workflow for this issue while the run was open is used, marked `matched` |
| No chat is found for the run | The main entry holds the host, with model and effort empty |
| The main chat used several models or efforts during the run | The main entry takes the model and effort of most of its model calls inside the run; a tie goes to the later call |
| A subagent prompt's chat cannot be read, and its agent is known | A separate entry takes the model and effort from the agent file bkit installed for that host, marked `configured` |
| A subagent prompt's chat cannot be read, and its agent is unknown | No entry is written for it: there is no configured value to look up, and no entry with an empty agent is invented |
| The installed agent file is also missing or unreadable | The `configured` entry keeps model and effort empty |
| A chat file is locked, half-written, malformed or needs `node:sqlite` that cannot load | The field stays empty; the close never fails; no `-wal` or `-shm` file is created beside a host database |
| A host database holds new chats only in its `-wal` file (seen live on `opencode.db`: `?immutable=1` missed both new sessions) | The reader never opens a host database in immutable mode; it copies the database with its `-wal` and reads the copy, so those chats are found |
| A chat spans several runs | Only model calls whose time falls inside this run count |
| The harvest reads older `outcome` rows with no `models` block | `bkit stats` and `harvest/stats.md` omit the hosts table, so their output is unchanged |
| #952 (Stats: split build time into work, tests, lock waits and owner waits) lands before this issue | Its Claude Code idle-timestamp reader in `run-facts.ts` moves onto `shared/chats.ts` with the context-size readers |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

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
| A Codex run from a Claude Code shell is `codex`; the inherited Claude id is ignored | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| A Cursor or OpenCode run launched by `bkit cursor` / `bkit opencode` from a Claude Code shell is that host | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| Each host's chat id comes from its own variable | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| One hook-confirmed variable decides the host; two confirmed fall back to the walk | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| No hook, no host program and no variable gives `unknown` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| `readAncestry` lists ancestors nearest first, empty when `ps` fails | Unit | `.bkit/core/engine/commands/lib.test.ts` | 6 |
| `workflows start` writes a `platform: "unknown"` `session` row when no host is found | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| A run resumed in another host gets a second `session` row | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| Each host's session-start hook records its host for its session id | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 7 |
| A hook that cannot write the record still emits its advisory and exits 0 | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 7 |
| A hook record confirms only the matching host's chat-id variable | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 7 |
| `validate` accepts `outcome.models` entries and refuses a bad `role` or `source` | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 8 |
| `configuredModel` reads each host's installed agent model and effort; null without exiting when unreadable | Unit | `.bkit/core/engine/render/models.test.ts` | 8 |
| `configuredModel` reads OpenCode `variant` and Codex `model_reasoning_effort` as effort | Unit | `.bkit/core/engine/render/models.test.ts` | 8 |
| One main entry and one entry per subagent prompt, each with host, model, effort, agent and source `read` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| A chat found only by repo, issue and time is marked `matched` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| An unreadable subagent chat with a known agent gets a separate `configured` entry; with no known agent it gets no entry | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| Antigravity entries carry the effort and agent read; a brief naming no or several bkit agents gives a `read` entry with the agent empty; an unreadable main chat leaves model and effort empty | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| Two runs in one status file each record their own host | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 9 |
| An unreadable chat file never fails the close | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 9 |
| `computeRunFigures` lists one host row per run, none when no row has `models` | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 10 |
| `renderStatsMarkdown` shows host, model and effort per run | Unit | `.bkit/core/engine/commands/stats.test.ts` | 10 |
| `harvest/stats.md` from a five-host fixture home matches the pre-move snapshot apart from the listed fixes | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 11 |
| `renderStatsMarkdown` shows host, model and effort per run | Unit | `.bkit/core/engine/commands/stats.test.ts` | 12 |
| The harvest counts each Codex chat and model call once across sessions, its `.zst` copy and `archived_sessions`, with subagents under their parent | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 11 |
| agentContextBlock returns undefined instead of throwing when an Antigravity conversation database has a steps table without step_type | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 13 |
| close writes its outcome row when an Antigravity conversation database cannot be queried | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 13 |
| a Codex run from a Claude Code shell is codex even when only the inherited Claude Code chat has a hook record | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 14 |
| a Cursor run launched by bkit cursor from a Claude Code shell is cursor when only the Claude Code hook record exists | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 14 |
| an empty Cursor CLI store.db does not blank the Claude Code chat's model and effort | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 15 |
| a Cursor subagent transcript last written before the run gets no subagent entry | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 16 |
| a chat that ran /bkit-plan for the issue before the run and was active during it is not matched to the build | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 17 |
| a Claude Code run's models block copies no other host's chat database | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 18 |
| agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 19 |
| listChats skips an Antigravity conversation whose workspace file URL cannot be turned into a path and still lists the others | Unit | `.bkit/core/engine/shared/chats.test.ts` | 19 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- **New file:** `.bkit/core/engine/shared/chats.ts` (and `chats.test.ts`), the only code that opens a host's chat files.
- **New ledger field:** `outcome.models` in `.bkit/stats.jsonl` (additive; older rows have none).
- **Changed behaviour:** the `session` row is now written on all five hosts, or as `platform: "unknown"`; a resume in another host adds a row.
- **Changed script:** `test:harvest` in `package.json` runs under `tsx` (owner accepted, 2026-12-11).
- **Harvest output:** `harvest/stats.md` changes only by the five fixes listed in Success Criteria.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- **Assumption:** In the Cursor IDE, `CURSOR_CONVERSATION_ID` is the composer id (from the app's own code, not seen live) → IDE chats then fall back to the repo, issue and time match, marked `matched`.
- **Assumption:** In a Cursor subagent's shell the variable names the subagent's own chat, as seen live on Codex and OpenCode → the walk-up through `subagentInfo.parentAgentId` / `parentComposerId` then does nothing harmful: an id that already names a main chat is used as is.
- **Decision (owner, 2026-12-11):** the session-start hook writes its host name and the payload's session id into its per-session state file (`rulesAdvisoryStateDir`); a chat-id variable counts as confirmed only when such a record names the same host and id.
- **Decision (owner, 2026-12-11):** `test:harvest` runs under `tsx`.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Keep the readers separate:** rejected, because three readers (harvest, close, the stopped build's model reader) already drift apart; one module serves #1207, #1201, #526 and #1046.
- **Reuse the stopped branch wholesale:** rejected; only `platformOfProcess`, `readAncestry` and the hook detection are taken from `feat/836-record-host-model`, not `resolveCaller`'s per-call receipts. After this issue ships, delete that local branch.

## Out of Scope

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

## Suggested Scope Expansion

None

## Security & Privacy

- [x] **PII** — no raw chat ids go into a ledger; `chatFingerprint` stays. Readers are read-only on host files and fail-open.

No new routes, DB writes, secrets or user input.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no new dependency; `node:sqlite` and `node:zlib` zstd are built into Node 24 (`engines.node >=24`).
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **Project Documents:** assessed in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — a new engine module and a harvest change | `docs/architecture.md` file placement rows (scripts under `scripts/harvest/`, harvest reports under `harvest/`) | covered | None |
| technology | `docs/technology.md` | yes — Node 24 built-ins, TypeScript engine | `docs/technology.md` § Stack, § Conventions (headings read; Node `>=24` from `package.json` `engines`) | partial | No conflicting convention found; no doc change |
| security | `docs/security.md` | yes — chat files hold private content | `docs/security.md` § PII (the chat session ID, timings and usage row names the session fingerprint and local-only harvest metrics) | covered | `outcome.models` holds no chat id or prompt text, so no row change |
| testing | `docs/testing.md` | yes — new unit tests and a harvest test change | `docs/testing.md` tier table (Unit: colocated `*.test.ts` under `.bkit/core/engine/`; `scripts/harvest/` `*.test.mjs`; `pnpm test:harvest`) | covered | `test:harvest` moves under `tsx` (Task 4); no doc change needed |
| data-schema | `docs/data-schema.md` | no — no database | none | none | The `outcome.models` shape is documented in `.bkit/jsonl.md` (Task 10) |
| design / observability / deployments | `docs/design.md`, `docs/observability.md`, `docs/deployments.md` | no — no UI, log names or release change | none | none | None |

Each required read and each doc update is carried into the runbook task that needs it.

## Data Schema Integration

None — no database. The `outcome` row of `.bkit/stats.jsonl` gains `models` (Task 8).

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| One reader for every host's chat files | `.bkit/core/engine/shared/chats.ts` | `rg -l -e 'subagents or \.gemini or antigravity or rollout- or opencode\.db or state\.vscdb'` over `.bkit/core/engine` and `scripts` (non-test files); `grep -n 'function listClaude' and the other list and scan functions in scripts/harvest/bkit-harvest.mjs`; `docs/capabilities.md` | `scripts/harvest/bkit-harvest.mjs` — covers all five hosts, not shipped; `run-facts.ts` `claudeContextBlock` / `antigravityContextBlock` — two hosts, context only | NEW | (c): the harvest's list and read functions and the close's readers are Supersession Inventory `DELETE`s; the code moves into the new module |
| Tests for the shared reader | `.bkit/core/engine/shared/chats.test.ts` | `ls .bkit/core/engine/shared/`; `rg -l 'listChats or readChat'` | None — the harvest's reader tests live in `scripts/harvest/bkit-harvest.test.mjs` and move here | NEW | (a): no existing test file covers a `shared/chats.ts` module |
| Link a chat to a run, and the issues a chat names | `.bkit/core/engine/shared/chats.ts` | `grep -n 'function chatRuns or function issueRef' scripts/harvest/bkit-harvest.mjs` | `scripts/harvest/bkit-harvest.mjs` `chatRuns`, `issueRef` | NEW | (c): both are Supersession Inventory `DELETE`s, moved into `shared/chats.ts` |
| Five-host fixture home for the harvest | `scripts/harvest/fixtures/five-hosts/` | `ls scripts/harvest/`; `rg -l 'fixtures' scripts/harvest` | None — the harvest tests build small temporary homes per test | NEW | (a): the before-and-after comparison needs one fixed home of all five hosts that both harvest versions read |
| Pre-move `harvest/stats.md` snapshot | `scripts/harvest/fixtures/five-hosts-stats.md` | `ls scripts/harvest/` | None — the old scanners are deleted, so the pre-move output exists only as a snapshot | NEW | (a): the comparison test needs the old harvest's output of the fixture home, built once at the group 1 start commit |
| Host detection at start and resume | `.bkit/core/engine/commands/workflow/run-facts.ts` | `rg -l 'hostChat or recordChat' --glob '*.ts' .bkit/core/engine`; read `hostChat`, `recordChat` | `hostChat` — Claude Code and Antigravity only | EXTEND | `hostChat` returns all five hosts or `unknown`; `platformOfProcess` ported from `feat/836-record-host-model` |
| Parent-process walk | `.bkit/core/engine/commands/lib.ts` | `grep -n 'readAncestry or platformOfProcess' .bkit/core/engine/commands/lib.ts`; `git show feat/836-record-host-model:.bkit/core/engine/commands/lib.ts` | `readAncestry` exists on the stopped branch only | EXTEND | Add `readAncestry` to the existing `lib.ts`, ported from the branch |
| Always write a `session` row | `.bkit/core/engine/commands/workflow/workflows.ts` | read `recordChat` | `recordChat` — writes nothing when no host is named | EXTEND | Always append, `unknown` included; append again when platform or chat changes |
| Hook tells the engine its host | `.bkit/core/hooks/session-rules-advisory.js` | `grep -n 'rulesAdvisoryStateDir' .bkit/core/hooks/session-rules-advisory.js`; listed each host's hook under `.bkit/core/` | `rulesReadAdviceOnce` — already keeps a per-session state file | EXTEND | Also write host name and session id into that state file |
| Hook records on shell hosts | `.bkit/core/hooks/preflight-rules.sh` | `ls .bkit/core/hooks .bkit/core/.claude/hooks .bkit/core/.cursor/hooks` | `preflight-rules.sh` and the per-host wrappers | EXTEND | Same host record from the shell hooks |
| `outcome.models` field and validation | `.bkit/core/engine/ledgers/telemetry.ts` | `grep -n 'OutcomePayload or function validate' .bkit/core/engine/ledgers/telemetry.ts` | `OutcomePayload`, `validate` | EXTEND | Add `models` and its checks |
| Configured model and effort of an installed agent | `.bkit/core/engine/render/models.ts` | `grep -n 'function parseModelLookupForColumn' .bkit/core/engine/render/models.ts` | `parseModelLookupForColumn` — exits the process on a missing table | EXTEND | Add non-exiting `configuredModel` beside the pins and effort map |
| Models block at close | `.bkit/core/engine/commands/workflow/run-facts.ts` | read `agentContextBlock`, `runChats`, `chatFingerprint`, `runStatusRows` | `agentContextBlock` — context size only | EXTEND | Add `modelsBlock`; `closeWorkflow` writes it |
| Host, model, effort per run in stats | `.bkit/core/engine/commands/analysis.ts` | `grep -n 'RunFigures or computeRunFigures' .bkit/core/engine/commands/analysis.ts`; `grep -n runFigureSections .bkit/core/engine/commands/stats.ts` | `RunFigures`, `computeRunFigures`, `runFigureSections` | EXTEND | One host row per run; table omitted without `models` |

## Architecture & Component Changes

**Ledger rows:** None

### Engine (shared reader)

#### [new] `.bkit/core/engine/shared/chats.ts`

- **Reuse Check:** `Reuse Inventory` rows 1 and 3, reason (c).
- `listChats`, `readChat`, `ChatRecord`, `chatRuns`, `issueRef`, `chatIssues` and the format helpers; the only code that opens a host's chat files.

#### [new] `.bkit/core/engine/shared/chats.test.ts`

- **Reuse Check:** `Reuse Inventory` row 2, reason (a).

### Engine (close and start)

#### [MODIFY] `.bkit/core/engine/commands/workflow/run-facts.ts`

- **Existence Check:** the file exists.
- `hostChat` for five hosts, `agentContextBlock` onto `readChat`, new `modelsBlock`, hook-record reader.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/lib.ts`, `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/render/models.ts`, `.bkit/core/engine/commands/analysis.ts`, `.bkit/core/engine/commands/stats.ts`

- **Existence Check:** each file exists.
- As named in Tasks 6 to 10.

### Hooks

#### [MODIFY] the session-start hooks under `.bkit/core/hooks/` and `.bkit/core/.{claude,codex,cursor,opencode,agents}/`

- **Existence Check:** each file exists (Task 7).

### Harvest

#### [MODIFY] `scripts/harvest/bkit-harvest.mjs`, `scripts/harvest/bkit-harvest.test.mjs`, `package.json`

- **Existence Check:** each file exists. The harvest imports `shared/chats.ts` TypeScript source (Task 4).

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `listClaude`, `scanTranscript`, `listCodex`, `scanCodex`, `listOpencode`, `scanOpencode`, `listCursor`, `scanCursor`, `listAntigravity`, `scanAntigravity`, `openDb`, `pbFields`, `pbAll`, `jsonLines`, `walkFiles`, `groupByRoot`, `chatRuns`, `issueRef` in `scripts/harvest/bkit-harvest.mjs` | `.bkit/core/engine/shared/chats.ts` | DELETE | One reader for every host |
| `subagentCalls`, `plannerCalls`, `claudeContextBlock`, `antigravityContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts` | `readChat` and `listChats` | DELETE | The close's two-host readers fold into the shared one |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/jsonl.md` | `outcome.models` and the `session` row's `platform: "unknown"` (Task 10) |
| `.bkit/core/.bkit/workflows.md` | How the host is detected and what the close records (Task 10) |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None | No database. `outcome.models` is additive; older readers ignore it. |
| **Code** | `git revert {COMMIT}` | Code-only — `git revert` sufficient. |
| **Risk window** | None | Local close-time writes only. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: One shared chat reader

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Create `shared/chats.ts` with the format helpers and the Claude Code and Codex readers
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

- [x] **TASK 2:** Add the OpenCode and Cursor readers and link chats to a run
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

- [x] **TASK 3:** Add the Antigravity reader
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

- [x] **TASK 4:** Point the harvest at `shared/chats.ts`, with `harvest/stats.md` changed only by the listed fixes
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

- [x] **TASK 5:** Move the close's context-size readers onto `shared/chats.ts`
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Prove the harvest output is unchanged by the move

<!-- bkit:task 11 start -->

- [x] **TASK 11:** Compare `harvest/stats.md` from a five-host fixture home before and after the move, and settle the Codex count change
  - **DEPENDS ON:** 4
  - **CREATE:** `scripts/harvest/fixtures/five-hosts/`: a fixture home with at least one main chat and one subagent chat for each of Claude Code, Codex, OpenCode, Cursor and Antigravity; Codex includes a `sessions/` rollout, its `.jsonl.zst` copy and an `archived_sessions/` rollout. Fixture data only: no real-home numbers, paths or chat ids.
  - **CREATE:** `scripts/harvest/fixtures/five-hosts-stats.md`: the pre-move `harvest/stats.md` of that fixture home, built by running `scripts/harvest/bkit-harvest.mjs` as it stood at the group 1 start commit, committed beside the fixture as the expected snapshot.
  - **UPDATE:** `scripts/harvest/bkit-harvest.test.mjs`: build `harvest/stats.md` from the fixture home with the current harvest and compare it to the snapshot; every differing line must match a fix listed in § Success Criteria.
  - **UPDATE:** `listCodex` in `.bkit/core/engine/shared/chats.ts`: find why the harvest's Codex count rose after the move (seen on a real home; record no real numbers). **If** it is a double count or a wrong fold → fix it there. **If** it is a fix (a chat or call the old scanner missed) → add it, with the reason, to § Success Criteria's listed fixes.
  - **DONE WHEN:** the fixture comparison is committed as a passing test; the Codex count change is either fixed or listed in § Success Criteria with its reason; no tracked file holds a real-home number or path.
  - **TEST FIRST:**
    - `scripts/harvest/bkit-harvest.test.mjs` `harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes` fails on the fixture home and its snapshot not existing
    - `scripts/harvest/bkit-harvest.test.mjs` `the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent` fails on a Codex chat or call counted more than once

<!-- bkit:task 11 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Host, model and effort per run

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Detect the host at workflow start and resume, `unknown` included
  - **UPDATE:** `hostChat` in `.bkit/core/engine/commands/workflow/run-facts.ts`: return `{platform, id?}` for all five hosts or `platform: "unknown"`. Order: a single chat-id variable a hook record confirms (Task 7); else the nearest host program among the parent processes; then read only that host's own variable (`CLAUDE_CODE_SESSION_ID`, `CODEX_THREAD_ID`, `OPENCODE_SESSION_ID`, `CURSOR_CONVERSATION_ID`, `ANTIGRAVITY_CONVERSATION_ID`) and ignore the others. Port `platformOfProcess` from `feat/836-record-host-model:.bkit/core/engine/commands/workflow/run-facts.ts`, adding `agy` for Antigravity. Rewrite the doc comment that says no variable names the chat on Codex, OpenCode or Cursor.
  - **UPDATE:** `.bkit/core/engine/commands/lib.ts`: add `readAncestry`, ported from `feat/836-record-host-model:.bkit/core/engine/commands/lib.ts` (one `ps -A -o pid=,ppid=,lstart=,comm=` call, nearest first, at most 16 ancestors and 250 ms, empty on failure). Do not port `resolveCaller` or its receipts.
  - **UPDATE:** `recordChat` in `.bkit/core/engine/commands/workflow/workflows.ts`: always append a `session` row: `platform: "unknown"` with no `session` field when no host is found; append again when the platform or the chat differs from the run's last `session` row.
  - **READ:** `launchApp` in `.bkit/core/engine/commands/launch.ts`: it passes `process.env` through, so detection, not the launcher, drops inherited ids.
  - **DONE WHEN:** a start or resume on each host writes a `session` row naming it, with a chat fingerprint whenever that host's own variable is set; a run with no host found writes `platform: "unknown"`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a Codex run started from a Claude Code shell is codex: the nearest host process wins and the inherited CLAUDE_CODE_SESSION_ID is ignored` fails on `hostChat` returning `claude-code`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a Cursor or OpenCode run launched by bkit cursor or bkit opencode from a Claude Code shell is recorded as that host with its own chat id` fails on `hostChat` returning `claude-code`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `each host's chat id comes from its own variable` fails on Codex, OpenCode and Cursor giving no chat
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `one hook-confirmed variable decides the host, and two confirmed fall back to the parent-process walk` fails on `hostChat` taking no hook records
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `no hook record, no host program and no variable gives platform unknown` fails on `hostChat` returning undefined
    - `.bkit/core/engine/commands/lib.test.ts` `readAncestry lists ancestor names nearest first and is empty when ps fails` fails on `readAncestry` not existing
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start writes a session row with platform unknown when no host is found` fails on no row being written
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a run resumed in another host gets a second session row naming that host` fails on Codex not being detected

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Let each host's session-start hook confirm its own host
  - **DEPENDS ON:** 6
  - **UPDATE:** `rulesReadAdviceOnce` in `.bkit/core/hooks/session-rules-advisory.js`: at session start, also write the host name into the session's state file in the per-user state dir (`rulesAdvisoryStateDir`), keyed by the session id from the host's payload; fail-open.
  - **UPDATE:** `.bkit/core/hooks/preflight-rules.sh`: the same for the shell hooks, into the same state dir.
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-rules.cjs`: pass `codex` as the host.
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-rules.js`: pass `opencode` as the host.
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs`: pass `antigravity` as the host.
  - **UPDATE:** `.bkit/core/.claude/hooks/bkit-preflight.sh`: pass `claude-code` as the host.
  - **UPDATE:** `.bkit/core/.cursor/hooks/bkit-preflight.sh`: pass `cursor` as the host. Cursor's `sessionStart` payload holds `conversation_id` (the composer id), `model_id` and `model_params`; its session id is `conversation_id`.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.ts`: add the reader of those records that `hostChat` takes as hook confirmations: a record confirms a variable only when it names the same host and id.
  - **DONE WHEN:** after a session start on each host, `bkit workflows start` in that chat sees its chat confirmed; a hook that cannot write still emits its advisory and exits 0.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `each host's session-start hook records its host for its session id in the state dir` fails on no host being recorded
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `a hook that cannot write its host record still emits the advisory and exits 0` fails on the host write throwing
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a hook record confirms only the chat-id variable of the host and id it names` fails on no reader for the records

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Add the `outcome.models` entries and the configured-value reader
  - **UPDATE:** `OutcomePayload` in `.bkit/core/engine/ledgers/telemetry.ts`: add `models?: Array<{role: "main" | "subagent", host, model: string | null, effort: string | null, agent: string | null, source: "read" | "matched" | "configured"}>`.
  - **UPDATE:** `validate` in `.bkit/core/engine/ledgers/telemetry.ts`: check each `models` entry's `role`, `source`, `host` and field types.
  - **UPDATE:** `.bkit/core/engine/render/models.ts`: add `configuredModel(root, platform, agent)`: the model and effort in the agent file bkit installed for that host (`.claude/agents/<agent>.md` `model` / `effort`, `.cursor/agents/<agent>.md` `model` / `effort`, `.opencode/agents/<agent>.md` `model` / `variant`, `.codex/agents/<agent>.toml` `model` / `model_reasoning_effort`, the Antigravity file under `ANTIGRAVITY_AGENTS_DIR`), which install renders from the § Models pins and the effort map; null when unreadable; never exits.
  - **READ:** `parseModelLookupForColumn` in `.bkit/core/engine/render/models.ts`: it exits the process on a missing table, so the close must not call it.
  - **DONE WHEN:** `telemetry.test.ts` and `models.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validate accepts outcome.models entries and refuses an unknown role or source` fails on a bad entry being accepted
    - `.bkit/core/engine/render/models.test.ts` `configuredModel reads each host's installed agent model and effort, and returns null for a missing or unreadable file without exiting` fails on `configuredModel` not existing
    - `.bkit/core/engine/render/models.test.ts` `configuredModel reads OpenCode variant and Codex model_reasoning_effort as the effort` fails on `configuredModel` not existing

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [x] **TASK 9:** Record host, model and effort for the main chat and each subagent prompt at close
  - **DEPENDS ON:** 5, 6, 8
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.ts`: add `modelsBlock`: the host from the run's own `session` rows (`runStatusRows`, so filtered by workflow and run) plus the closing chat; the run's chats from `listChats` (`read` or `matched`); one main entry (the model and effort of most of its model calls inside the run, a tie to the later call) and one entry per subagent prompt with a model call inside the run, model and effort read from that chat, marked `read`, agent from the host's files or empty when they name none (an Antigravity brief naming no bkit agent, or several); a separate `configured` entry from `configuredModel` only for an agent call in the main chat whose subagent chat cannot be read and whose agent is known, and no entry when the agent is unknown. Fail-open: any read error leaves fields empty.
  - **UPDATE:** `closeWorkflow` in `.bkit/core/engine/commands/workflow/workflows.ts`: write `models` on the `outcome` row.
  - **READ:** `runChats` in `.bkit/core/engine/commands/workflow/run-facts.ts`: the run's `session` fingerprints.
  - **READ:** `chatFingerprint` in `.bkit/core/engine/commands/workflow/run-facts.ts`: no raw chat id goes into a ledger.
  - **DONE WHEN:** a close on each host writes `outcome.models` with host, model and effort for the main chat and each subagent prompt, each marked `read`, `matched` or `configured`, and fields the host does not keep are empty.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `modelsBlock gives one main entry and one entry per subagent prompt with host, model, effort, agent and source read` fails on `modelsBlock` not existing
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a chat found only by repo, issue and time is marked matched` fails on `modelsBlock` not existing
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a subagent prompt whose chat cannot be read gets a separate configured entry when its agent is known, and no entry when it is not` fails on `modelsBlock` not existing
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `Antigravity entries carry the effort and agent read, a brief naming no or several bkit agents gives a read entry with the agent empty, and an unreadable main chat leaves model and effort empty` fails on `modelsBlock` not existing
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `two runs in one status file each record their own host in outcome.models` fails on the outcome row having no `models`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `an unreadable chat file never fails the close and the outcome row is still written` fails on the close throwing on a locked chat database

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [x] **TASK 10:** Show host, model and effort per run in `bkit stats`, and update the docs
  - **DEPENDS ON:** 9
  - **UPDATE:** `RunFigures` in `.bkit/core/engine/commands/analysis.ts`: add one row per run (workflow, run, host, model, effort, source) from `outcome.models`.
  - **UPDATE:** `computeRunFigures` in `.bkit/core/engine/commands/analysis.ts`: fill those rows.
  - **UPDATE:** `runFigureSections` in `.bkit/core/engine/commands/stats.ts`: a hosts-and-models table, omitted when no `outcome` row carries `models`, so `harvest/stats.md` over older rows does not change.
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: document `outcome.models` and the `session` row's `platform: "unknown"`.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `session` row is written on all five hosts or as `unknown`, from the hook record, else the parent-process walk, then the host's own chat-id variable; a resume in another host adds a row; the close records host, model and effort. Rebuild `dist/`, then refresh the installed copies with `bkit upgrade`.
  - **DONE WHEN:** `analysis.test.ts` and `stats.test.ts` pass, and the docs match the fields written.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computeRunFigures lists one host row per run from outcome.models and none when no row has models` fails on `RunFigures` having no host rows
    - `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown shows host, model and effort per run` fails on no hosts table

<!-- bkit:task 10 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Prove the `bkit stats` hosts table with a test that reads it

<!-- bkit:task 12 start -->

- [x] **TASK 12:** Rewrite the `bkit stats` hosts-table test so it reads the hosts table row, not the row-count table
  - **DEPENDS ON:** 10
  - **UPDATE:** `.bkit/core/engine/commands/stats.test.ts`: the test `renderStatsMarkdown shows host, model and effort per run` finds the `| build |` row that follows the `### Hosts and models per run` heading, and asserts its run, host, model, effort and source cells; the row-count table's `| build | 1 |` line printed earlier in the report never matches.
  - **DONE WHEN:** the rewritten test fails while the hosts table is missing or wrong, and passes against the current `runFigureSections` output; `stats.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown shows host, model and effort per run` fails on no hosts table row after the `### Hosts and models per run` heading

<!-- bkit:task 12 end -->

<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 1 findings

<!-- bkit:task 13 start -->

- [x] **TASK 13:** An Antigravity conversation database with an older or newer `steps` schema makes `bkit workflows close` throw after it has appended `workflow-done`, so the run gets no counter or outcome row, no report and no close commit
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:509` · **Round:** 1
  - **DONE WHEN:** `hostContextBlock` catches a listing or reading error (per host, and per chat in `readChatSync`), logs it and returns what it did read, so `agentContextBlock` keeps its "Never throws" contract; `listAntigravity` skips one conversation whose `steps` query (`.bkit/core/engine/shared/chats.ts:1545`) or `agyMeta` / `fileOf` (`chats.ts:1409`, `chats.ts:380`; the harvest's old `fileOf` had a try/catch) throws, instead of failing the whole listing; a close on a machine holding such a database still writes its counter and outcome rows and its commit, so the comment at `.bkit/core/engine/commands/workflow/workflows.ts:1526` ("a refusal comes before any row is appended, so the re-run ... writes each row once") holds again. Today the default roots (`~/.gemini/antigravity*`) are scanned on every Codex, Cursor and OpenCode close with `session` rows, and on every Claude Code close whose chat has no subagent call in the run; the old `antigravityContextBlock` read nothing without `ANTIGRAVITY_APP_DATA_DIR`. Use the logged-catch shape `modelsBlock` already uses and run `slop:delta` (knowledge row `fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock returns undefined instead of throwing when an Antigravity conversation database has a steps table without step_type` fails on `no such column: step_payload` escaping `listAntigravity` when `appDataDir/conversations/<SID>.db` holds `create table steps(idx integer, data blob)` and the call passes `{ conversationId: SID, appDataDir }`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `close writes its outcome row when an Antigravity conversation database cannot be queried` fails on `closeWorkflow` throwing after `workflows.ts:1558` appended `workflow-done`, with `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` stubbed to that database

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** A Codex, Cursor or OpenCode run started from a Claude Code shell is recorded as `claude-code`, with the outer Claude chat as its `session` row and its "read" main chat, whenever the inner host has no hook record, because the inherited `CLAUDE_CODE_SESSION_ID` is hook-confirmed and step 1 returns before the parent-process walk
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:437` · **Round:** 1
  - **DONE WHEN:** one hook-confirmed variable decides only when no other host program sits nearer in the ancestry than the confirmed host's own program; a confirmed host whose program appears farther up the parent chain than another host's program is an inherited variable and yields to the nearer host (the walk then reads only that host's variable). The existing case at `.bkit/core/engine/commands/workflow/run-facts.test.ts:1502` (Codex confirmed, no Codex program in the ancestry) still returns codex. `recordChat` (`.bkit/core/engine/commands/workflow/workflows.ts:243`) and the close (`workflows.ts:1623`) both get the inner host. Today the outer session's record always exists, so the Success Criterion "a nested Codex/Cursor/OpenCode run started from a Claude Code shell is recorded as that host" and the edge case "hook session id differs from the chat-id variable → the parent-process walk decides" hold only while the inner host's hook record exists (it is missing when that host's hooks are not installed or enabled, or its fail-open write failed).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a Codex run from a Claude Code shell is codex even when only the inherited Claude Code chat has a hook record` fails on `hostChat({ CLAUDE_CODE_SESSION_ID: CL, CODEX_THREAD_ID: CX }, { ancestry: ["/bin/zsh", "/opt/homebrew/bin/codex", "/bin/zsh", CLAUDE_APP], hooks: [{ host: "claude-code", session: CL }] })` returning `{ platform: "claude-code", id: CL }` instead of `{ platform: "codex", id: CX }`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a Cursor run launched by bkit cursor from a Claude Code shell is cursor when only the Claude Code hook record exists` fails on the same call with `CURSOR_CONVERSATION_ID: CU` and ancestry `["/bin/zsh", "/usr/local/bin/cursor-agent", "node", "/bin/zsh", CLAUDE_APP]` returning `claude-code`

<!-- bkit:task 14 end -->
<!-- bkit:task 15 start -->

- [x] **TASK 15:** One empty Cursor CLI `store.db` (no `meta` table, as while the Cursor CLI creates a chat) anywhere under `~/.cursor/chats` makes `modelsBlock`'s single all-host listing throw, so a Claude Code run's own read chat is recorded with model and effort empty
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:681` · **Round:** 1
  - **DONE WHEN:** one host's listing error leaves only that host's entries empty: `modelsBlock` lists each platform in its own call and catch (or `listChatsSync` isolates each lister), and `listCursor` skips a `store.db` without a `meta` or `blobs` table (`.bkit/core/engine/shared/chats.ts:1289`, `chats.ts:1291`) instead of throwing. Today the whole `listChatsSync` call throws, `entries` stays `[]`, and the run's read chat falls through to the `named` loop with `model: null, effort: null`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `an empty Cursor CLI store.db does not blank the Claude Code chat's model and effort` fails on the `main` `claude-code` entry carrying `model: null, effort: null` instead of `claude-opus-5-5` / `high` when `home/.cursor/chats/h1/c1/store.db` is a zero-byte file beside the read Claude chat

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** A Cursor composer reused for a second run reports every subagent it ever spawned as this run's subagents, because Cursor model calls carry `time: null` and `runCalls` then counts all of a chat's calls whatever the run window
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:614` · **Round:** 1
  - **DONE WHEN:** a chat whose model calls carry no time counts only when its own `time` records (the start and end `cursorRecords` writes at `.bkit/core/engine/shared/chats.ts:1099`) overlap `[startMs, endMs]`; a Cursor subagent chat that ended before the run or started after it gets no `subagent` entry, matching the plan's edge case "a chat spans several runs → only calls inside this run count"; a time-less main chat inside the window still gives its `main` entry.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a Cursor subagent transcript last written before the run gets no subagent entry` fails on a `subagent` entry with host `cursor` for `agent-transcripts/<P>/subagents/<S>.jsonl` whose mtime (its only time) is set 30 minutes before `startMs`, while the main transcript `<P>/<P>.jsonl` is linked by the run's `session` row

<!-- bkit:task 16 end -->
<!-- bkit:task 17 start -->

- [x] **TASK 17:** A chat that ran `/bkit-plan 12` yesterday and gets one more message during today's `/bkit-build 12` is added to the build's `models` as a `matched` main entry, because matching checks only that the chat names the issue somewhere and that its whole span overlaps the run
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/shared/chats.ts:1615` · **Round:** 1
  - **DONE WHEN:** `linkOf` marks a chat `matched` only when it starts this run's workflow for this issue at a time inside `[run.start, run.end]` (the run's workflow is passed in, and both the workflow and the start time are checked); `chatIssues` ignores the workflow name and `chatRuns` compares the chat's whole span, so today any chat that once named the issue and was active in the window is taken, against the Success Criterion "one run never takes another run's host". The existing case at `.bkit/core/engine/commands/workflow/run-facts.test.ts:1725` (the other chat starts `/bkit-build 12` at minute 2) stays `matched`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a chat that ran /bkit-plan for the issue before the run and was active during it is not matched to the build` fails on an extra `main` entry with `source: "matched"` for a chat holding `user(-120, "/bkit-plan 12", repoDir)` and `assistant(5, ...)`, with `repo: "acme/widget"` and `issue: 12`

<!-- bkit:task 17 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Challenge round 1 findings

<!-- bkit:task 18 start -->

- [x] **TASK 18:** Every `bkit workflows close` copies and parses every host's chat database on the machine (Cursor's `state.vscdb`, often gigabytes, every Antigravity conversation `.db` and `opencode.db`) even for a Claude Code-only run, so a large Cursor install can push the close past the agent's shell timeout after `workflow-done` is appended
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:682` · **Round:** 1
  - **DONE WHEN:** `modelsBlock` passes `platforms` = the hosts the run's `session` rows and the closing chat name, so no other host's store is opened or copied (`listChatsSync` at `.bkit/core/engine/shared/chats.ts:1631` runs all five listers when `platforms` is absent; `listCursor` then reads `composerData` for every composer, and `openDbSync` copies each database into the temp folder per process); a Claude Code-only run's close creates no `bkit-chats-db-*` copy. Matched linking for a host that names no chat id keeps working, because that host is still named by its `session` row's `platform`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a Claude Code run's models block copies no other host's chat database` fails on a `bkit-chats-db-*` folder holding a copy of `home/.local/share/opencode/opencode.db` appearing in a private `TMPDIR` after `modelsBlock` runs for rows naming only `claude-code`

<!-- bkit:task 18 end -->
<!-- bkit:task 19 start -->

- [x] **TASK 19:** One Antigravity chat database with a renamed column or a host-bearing file URL (`file://server/...`, `%2F`) makes every `bkit workflows close` throw, so no run on that machine can close
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:509` · **Round:** 1
  - **DONE WHEN:** `hostContextBlock` (and so `agentContextBlock`, called unguarded from `closeWorkflow` at `.bkit/core/engine/commands/workflow/workflows.ts:1606`) never throws: a `listChatsSync` or `readChatSync` error leaves the context block undefined and is logged, as `modelsBlock` already does; `fileOf` in `.bkit/core/engine/shared/chats.ts:380` returns null instead of throwing on a file URL `fileURLToPath` rejects, as the harvest's old `fileOf` did; and a per-conversation read error in `listAntigravity` (`agyMeta`, the step-1 brief query) skips that conversation instead of aborting the whole list. Probe on this tree: `listChatsSync(home, {platforms:["antigravity"]})` throws `File URL host must be "localhost" or empty on darwin`, `File URL path must not include encoded / characters` and `no such column: data`; `agentContextBlock(0, now, {conversationId, appDataDir}, [])` throws `no such column: data` for a database of another chat. Restores the plan's Security & Privacy claim "Readers are read-only on host files and fail-open" and the old reader's "Never throws" contract.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host` fails on the `no such column: data` / `ERR_INVALID_FILE_URL_HOST` exception escaping to the caller
    - `.bkit/core/engine/shared/chats.test.ts` `listChats skips an Antigravity conversation whose workspace file URL cannot be turned into a path and still lists the others` fails on `listChatsSync` throwing `ERR_INVALID_FILE_URL_HOST` for the whole platform

<!-- bkit:task 19 end -->
<!-- bkit:group 6 end -->
