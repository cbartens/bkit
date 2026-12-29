# Brief: group 7 — Challenge round 2 findings (tests)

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

- Group 1: One shared chat reader — done
  - TASK 1: Create `shared/chats.ts` with the format helpers and the Claude Code and Codex readers — done
  - TASK 2: Add the OpenCode and Cursor readers and link chats to a run — done
  - TASK 3: Add the Antigravity reader — done
  - TASK 4: Point the harvest at `shared/chats.ts`, with `harvest/stats.md` changed only by the listed fixes — done
  - TASK 5: Move the close's context-size readers onto `shared/chats.ts` — done
- Group 2: Prove the harvest output is unchanged by the move — done
  - TASK 11: Compare `harvest/stats.md` from a five-host fixture home before and after the move, and settle the Codex count change — done
- Group 3: Host, model and effort per run — done
  - TASK 6: Detect the host at workflow start and resume, `unknown` included — done
  - TASK 7: Let each host's session-start hook confirm its own host — done
  - TASK 8: Add the `outcome.models` entries and the configured-value reader — done
  - TASK 9: Record host, model and effort for the main chat and each subagent prompt at close — done
  - TASK 10: Show host, model and effort per run in `bkit stats`, and update the docs — done
- Group 4: Prove the `bkit stats` hosts table with a test that reads it — done
  - TASK 12: Rewrite the `bkit stats` hosts-table test so it reads the hosts table row, not the row-count table — done
- Group 5: Challenge round 1 findings — done
  - TASK 13: An Antigravity conversation database with an older or newer `steps` schema makes `bkit workflows close` throw after it has appended `workflow-done`, so the run gets no counter or outcome row, no report and no close commit — done
  - TASK 14: A Codex, Cursor or OpenCode run started from a Claude Code shell is recorded as `claude-code`, with the outer Claude chat as its `session` row and its "read" main chat, whenever the inner host has no hook record, because the inherited `CLAUDE_CODE_SESSION_ID` is hook-confirmed and step 1 returns before the parent-process walk — done
  - TASK 15: One empty Cursor CLI `store.db` (no `meta` table, as while the Cursor CLI creates a chat) anywhere under `~/.cursor/chats` makes `modelsBlock`'s single all-host listing throw, so a Claude Code run's own read chat is recorded with model and effort empty — done
  - TASK 16: A Cursor composer reused for a second run reports every subagent it ever spawned as this run's subagents, because Cursor model calls carry `time: null` and `runCalls` then counts all of a chat's calls whatever the run window — done
  - TASK 17: A chat that ran `/bkit-plan 12` yesterday and gets one more message during today's `/bkit-build 12` is added to the build's `models` as a `matched` main entry, because matching checks only that the chat names the issue somewhere and that its whole span overlaps the run — done
- Group 6: Challenge round 1 findings — done
  - TASK 18: Every `bkit workflows close` copies and parses every host's chat database on the machine (Cursor's `state.vscdb`, often gigabytes, every Antigravity conversation `.db` and `opencode.db`) even for a Claude Code-only run, so a large Cursor install can push the close past the agent's shell timeout after `workflow-done` is appended — done
  - TASK 19: One Antigravity chat database with a renamed column or a host-bearing file URL (`file://server/...`, `%2F`) makes every `bkit workflows close` throw, so no run on that machine can close — done
- Group 7: Challenge round 2 findings — this group
  - TASK 20: Closing an Antigravity run copies every Antigravity conversation database on the machine into the temp folder (every conversation database on the machine, often several gigabytes) before any time or chat-id filter, so the close can run past the agent's shell timeout, fill the disk, and a killed close leaves the copies behind — open
  - TASK 21: A run whose `session` rows all say `unknown` (or that has none) and whose closing chat is also `unknown` still makes `bkit workflows close` copy every host's databases (Cursor `state.vscdb`, `opencode.db` and every Antigravity conversation, several gigabytes), the exact close-past-the-shell-timeout failure Task 18 fixed only for runs that name a host — open

## The work

<!-- bkit:task 20 start -->

- [ ] **TASK 20:** Closing an Antigravity run copies every Antigravity conversation database on the machine into the temp folder (every conversation database on the machine, often several gigabytes) before any time or chat-id filter, so the close can run past the agent's shell timeout, fill the disk, and a killed close leaves the copies behind
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/shared/chats.ts:1601` · **Round:** 2
  - **DONE WHEN:** `listAntigravity` calls `openDbSync` (through `headOf`) only for a conversation that can link to the run: with `opts.run.start` set, a conversation whose `mtime` is before the run start is skipped before its database is opened, unless the run's `session` rows or `opts.run.chat` name its id; `hostContextBlock` (`.bkit/core/engine/commands/workflow/run-facts.ts:545`) passes the run's start so its sessions-only listing gets the same filter. Task 18 kept other hosts out of a close; this keeps the run's own host from copying conversations that cannot belong to the run. `linkOf` already skips `e.mtime < start`, but only after `headOf` has copied and opened every database.
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/chats.test.ts` `an Antigravity run listing copies no conversation database last written before the run started` fails on a `bkit-chats-db-*` folder in a private `TMPDIR` holding a copy of the conversation `.db` whose mtime (set with `fs.utimesSync`) is before `run.start`, after `listChatsSync(home, { platforms: ["antigravity"], antigravityDir, run: { sessions: [], repo, issue, start, end } })`

<!-- bkit:task 20 end -->

<!-- bkit:task 21 start -->

- [ ] **TASK 21:** A run whose `session` rows all say `unknown` (or that has none) and whose closing chat is also `unknown` still makes `bkit workflows close` copy every host's databases (Cursor `state.vscdb`, `opencode.db` and every Antigravity conversation, several gigabytes), the exact close-past-the-shell-timeout failure Task 18 fixed only for runs that name a host
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:772` · **Round:** 2
  - **DONE WHEN:** When the run's `session` rows name no host and the closing chat names none either, the close lists only the hosts whose chat store it reads without copying a database: Claude Code and Codex. `modelsBlock` (`.bkit/core/engine/commands/workflow/run-facts.ts:772`) uses `["claude-code", "codex"]` in place of `PLATFORMS` when `namedHosts` is empty, so OpenCode, Cursor and Antigravity stores are not opened and no `bkit-chats-db-*` copy is made. A Claude Code or Codex chat that links to such a run is still reported `matched`. A run that names a host keeps today's behaviour.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a run naming no host copies no host's chat database at close` fails on a `bkit-chats-db-*` folder in a private `TMPDIR` holding a copy of `home/.local/share/opencode/opencode.db` after `modelsBlock` runs for rows whose only `session` row has `platform: "unknown"`, with `repo` and `issue` set and no `chat`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a run naming no host still reports its Codex chat as matched at close` fails on a `modelsBlock` result with no `matched` entry for a Codex fixture chat that starts the run's workflow for the run's issue inside the run, for rows whose only `session` row has `platform: "unknown"`, with `repo` and `issue` set and no `chat`

<!-- bkit:task 21 end -->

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
| No engine or harvest file outside `shared/chats.ts` names a host's chat-file location | Unit | `.bkit/core/engine/shared/chats.test.ts` | 5 |
| A Codex run from a Claude Code shell is `codex`; the inherited Claude id is ignored | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| A Cursor or OpenCode run launched by `bkit cursor` / `bkit opencode` from a Claude Code shell is that host | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| Each host's chat id comes from its own variable | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| One hook-confirmed variable decides the host; two confirmed fall back to the walk | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| No hook, no host program and no variable gives `unknown` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| A hook record confirms only the matching host's chat-id variable | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 7 |
| One main entry and one entry per subagent prompt, each with host, model, effort, agent and source `read` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| A chat found only by repo, issue and time is marked `matched` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| An unreadable subagent chat with a known agent gets a separate `configured` entry; with no known agent it gets no entry | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| Antigravity entries carry the effort and agent read; a brief naming no or several bkit agents gives a `read` entry with the agent empty; an unreadable main chat leaves model and effort empty | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| agentContextBlock returns undefined instead of throwing when an Antigravity conversation database has a steps table without step_type | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 13 |
| a Codex run from a Claude Code shell is codex even when only the inherited Claude Code chat has a hook record | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 14 |
| a Cursor run launched by bkit cursor from a Claude Code shell is cursor when only the Claude Code hook record exists | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 14 |
| an empty Cursor CLI store.db does not blank the Claude Code chat's model and effort | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 15 |
| a Cursor subagent transcript last written before the run gets no subagent entry | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 16 |
| a chat that ran /bkit-plan for the issue before the run and was active during it is not matched to the build | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 17 |
| a Claude Code run's models block copies no other host's chat database | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 18 |
| agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 19 |
| listChats skips an Antigravity conversation whose workspace file URL cannot be turned into a path and still lists the others | Unit | `.bkit/core/engine/shared/chats.test.ts` | 19 |
| an Antigravity run listing copies no conversation database last written before the run started | Unit | `.bkit/core/engine/shared/chats.test.ts` | 20 |
| a run naming no host copies no host's chat database at close | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 21 |
| a run naming no host still reports its Codex chat as matched at close | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 21 |
