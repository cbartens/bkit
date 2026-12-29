# Brief: group 5 — Challenge round 1 findings (tests)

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
- Group 5: Challenge round 1 findings — this group
  - TASK 13: An Antigravity conversation database with an older or newer `steps` schema makes `bkit workflows close` throw after it has appended `workflow-done`, so the run gets no counter or outcome row, no report and no close commit — open
  - TASK 14: A Codex, Cursor or OpenCode run started from a Claude Code shell is recorded as `claude-code`, with the outer Claude chat as its `session` row and its "read" main chat, whenever the inner host has no hook record, because the inherited `CLAUDE_CODE_SESSION_ID` is hook-confirmed and step 1 returns before the parent-process walk — open
  - TASK 15: One empty Cursor CLI `store.db` (no `meta` table, as while the Cursor CLI creates a chat) anywhere under `~/.cursor/chats` makes `modelsBlock`'s single all-host listing throw, so a Claude Code run's own read chat is recorded with model and effort empty — open
  - TASK 16: A Cursor composer reused for a second run reports every subagent it ever spawned as this run's subagents, because Cursor model calls carry `time: null` and `runCalls` then counts all of a chat's calls whatever the run window — open
  - TASK 17: A chat that ran `/bkit-plan 12` yesterday and gets one more message during today's `/bkit-build 12` is added to the build's `models` as a `matched` main entry, because matching checks only that the chat names the issue somewhere and that its whole span overlaps the run — open
- Group 6: Challenge round 1 findings — next
  - TASK 18: Every `bkit workflows close` copies and parses every host's chat database on the machine (Cursor's `state.vscdb`, often gigabytes, every Antigravity conversation `.db` and `opencode.db`) even for a Claude Code-only run, so a large Cursor install can push the close past the agent's shell timeout after `workflow-done` is appended — open
  - TASK 19: One Antigravity chat database with a renamed column or a host-bearing file URL (`file://server/...`, `%2F`) makes every `bkit workflows close` throw, so no run on that machine can close — open

## The work

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** An Antigravity conversation database with an older or newer `steps` schema makes `bkit workflows close` throw after it has appended `workflow-done`, so the run gets no counter or outcome row, no report and no close commit
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:509` · **Round:** 1
  - **DONE WHEN:** `hostContextBlock` catches a listing or reading error (per host, and per chat in `readChatSync`), logs it and returns what it did read, so `agentContextBlock` keeps its "Never throws" contract; `listAntigravity` skips one conversation whose `steps` query (`.bkit/core/engine/shared/chats.ts:1545`) or `agyMeta` / `fileOf` (`chats.ts:1409`, `chats.ts:380`; the harvest's old `fileOf` had a try/catch) throws, instead of failing the whole listing; a close on a machine holding such a database still writes its counter and outcome rows and its commit, so the comment at `.bkit/core/engine/commands/workflow/workflows.ts:1526` ("a refusal comes before any row is appended, so the re-run ... writes each row once") holds again. Today the default roots (`~/.gemini/antigravity*`) are scanned on every Codex, Cursor and OpenCode close with `session` rows, and on every Claude Code close whose chat has no subagent call in the run; the old `antigravityContextBlock` read nothing without `ANTIGRAVITY_APP_DATA_DIR`. Use the logged-catch shape `modelsBlock` already uses and run `slop:delta` (knowledge row `fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock returns undefined instead of throwing when an Antigravity conversation database has a steps table without step_type` fails on `no such column: step_payload` escaping `listAntigravity` when `appDataDir/conversations/<SID>.db` holds `create table steps(idx integer, data blob)` and the call passes `{ conversationId: SID, appDataDir }`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `close writes its outcome row when an Antigravity conversation database cannot be queried` fails on `closeWorkflow` throwing after `workflows.ts:1558` appended `workflow-done`, with `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` stubbed to that database

<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** A Codex, Cursor or OpenCode run started from a Claude Code shell is recorded as `claude-code`, with the outer Claude chat as its `session` row and its "read" main chat, whenever the inner host has no hook record, because the inherited `CLAUDE_CODE_SESSION_ID` is hook-confirmed and step 1 returns before the parent-process walk
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:437` · **Round:** 1
  - **DONE WHEN:** one hook-confirmed variable decides only when no other host program sits nearer in the ancestry than the confirmed host's own program; a confirmed host whose program appears farther up the parent chain than another host's program is an inherited variable and yields to the nearer host (the walk then reads only that host's variable). The existing case at `.bkit/core/engine/commands/workflow/run-facts.test.ts:1502` (Codex confirmed, no Codex program in the ancestry) still returns codex. `recordChat` (`.bkit/core/engine/commands/workflow/workflows.ts:243`) and the close (`workflows.ts:1623`) both get the inner host. Today the outer session's record always exists, so the Success Criterion "a nested Codex/Cursor/OpenCode run started from a Claude Code shell is recorded as that host" and the edge case "hook session id differs from the chat-id variable → the parent-process walk decides" hold only while the inner host's hook record exists (it is missing when that host's hooks are not installed or enabled, or its fail-open write failed).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a Codex run from a Claude Code shell is codex even when only the inherited Claude Code chat has a hook record` fails on `hostChat({ CLAUDE_CODE_SESSION_ID: CL, CODEX_THREAD_ID: CX }, { ancestry: ["/bin/zsh", "/opt/homebrew/bin/codex", "/bin/zsh", CLAUDE_APP], hooks: [{ host: "claude-code", session: CL }] })` returning `{ platform: "claude-code", id: CL }` instead of `{ platform: "codex", id: CX }`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a Cursor run launched by bkit cursor from a Claude Code shell is cursor when only the Claude Code hook record exists` fails on the same call with `CURSOR_CONVERSATION_ID: CU` and ancestry `["/bin/zsh", "/usr/local/bin/cursor-agent", "node", "/bin/zsh", CLAUDE_APP]` returning `claude-code`

<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** One empty Cursor CLI `store.db` (no `meta` table, as while the Cursor CLI creates a chat) anywhere under `~/.cursor/chats` makes `modelsBlock`'s single all-host listing throw, so a Claude Code run's own read chat is recorded with model and effort empty
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:681` · **Round:** 1
  - **DONE WHEN:** one host's listing error leaves only that host's entries empty: `modelsBlock` lists each platform in its own call and catch (or `listChatsSync` isolates each lister), and `listCursor` skips a `store.db` without a `meta` or `blobs` table (`.bkit/core/engine/shared/chats.ts:1289`, `chats.ts:1291`) instead of throwing. Today the whole `listChatsSync` call throws, `entries` stays `[]`, and the run's read chat falls through to the `named` loop with `model: null, effort: null`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `an empty Cursor CLI store.db does not blank the Claude Code chat's model and effort` fails on the `main` `claude-code` entry carrying `model: null, effort: null` instead of `claude-opus-5-5` / `high` when `home/.cursor/chats/h1/c1/store.db` is a zero-byte file beside the read Claude chat

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** A Cursor composer reused for a second run reports every subagent it ever spawned as this run's subagents, because Cursor model calls carry `time: null` and `runCalls` then counts all of a chat's calls whatever the run window
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:614` · **Round:** 1
  - **DONE WHEN:** a chat whose model calls carry no time counts only when its own `time` records (the start and end `cursorRecords` writes at `.bkit/core/engine/shared/chats.ts:1099`) overlap `[startMs, endMs]`; a Cursor subagent chat that ended before the run or started after it gets no `subagent` entry, matching the plan's edge case "a chat spans several runs → only calls inside this run count"; a time-less main chat inside the window still gives its `main` entry.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a Cursor subagent transcript last written before the run gets no subagent entry` fails on a `subagent` entry with host `cursor` for `agent-transcripts/<P>/subagents/<S>.jsonl` whose mtime (its only time) is set 30 minutes before `startMs`, while the main transcript `<P>/<P>.jsonl` is linked by the run's `session` row

<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** A chat that ran `/bkit-plan 12` yesterday and gets one more message during today's `/bkit-build 12` is added to the build's `models` as a `matched` main entry, because matching checks only that the chat names the issue somewhere and that its whole span overlaps the run
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/shared/chats.ts:1615` · **Round:** 1
  - **DONE WHEN:** `linkOf` marks a chat `matched` only when it starts this run's workflow for this issue at a time inside `[run.start, run.end]` (the run's workflow is passed in, and both the workflow and the start time are checked); `chatIssues` ignores the workflow name and `chatRuns` compares the chat's whole span, so today any chat that once named the issue and was active in the window is taken, against the Success Criterion "one run never takes another run's host". The existing case at `.bkit/core/engine/commands/workflow/run-facts.test.ts:1725` (the other chat starts `/bkit-build 12` at minute 2) stays `matched`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `a chat that ran /bkit-plan for the issue before the run and was active during it is not matched to the build` fails on an extra `main` entry with `source: "matched"` for a chat holding `user(-120, "/bkit-plan 12", repoDir)` and `assistant(5, ...)`, with `repo: "acme/widget"` and `issue: 12`

<!-- bkit:task 17 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A Codex run from a Claude Code shell is `codex`; the inherited Claude id is ignored | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| A Cursor or OpenCode run launched by `bkit cursor` / `bkit opencode` from a Claude Code shell is that host | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| Each host's chat id comes from its own variable | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| One hook-confirmed variable decides the host; two confirmed fall back to the walk | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| No hook, no host program and no variable gives `unknown` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| `workflows start` writes a `platform: "unknown"` `session` row when no host is found | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| A run resumed in another host gets a second `session` row | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| A hook record confirms only the matching host's chat-id variable | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 7 |
| One main entry and one entry per subagent prompt, each with host, model, effort, agent and source `read` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| A chat found only by repo, issue and time is marked `matched` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| An unreadable subagent chat with a known agent gets a separate `configured` entry; with no known agent it gets no entry | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| Antigravity entries carry the effort and agent read; a brief naming no or several bkit agents gives a `read` entry with the agent empty; an unreadable main chat leaves model and effort empty | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| Two runs in one status file each record their own host | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 9 |
| An unreadable chat file never fails the close | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 9 |
| agentContextBlock returns undefined instead of throwing when an Antigravity conversation database has a steps table without step_type | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 13 |
| close writes its outcome row when an Antigravity conversation database cannot be queried | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 13 |
| a Codex run from a Claude Code shell is codex even when only the inherited Claude Code chat has a hook record | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 14 |
| a Cursor run launched by bkit cursor from a Claude Code shell is cursor when only the Claude Code hook record exists | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 14 |
| an empty Cursor CLI store.db does not blank the Claude Code chat's model and effort | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 15 |
| a Cursor subagent transcript last written before the run gets no subagent entry | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 16 |
| a chat that ran /bkit-plan for the issue before the run and was active during it is not matched to the build | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 17 |
| a Claude Code run's models block copies no other host's chat database | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 18 |
| agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 19 |
