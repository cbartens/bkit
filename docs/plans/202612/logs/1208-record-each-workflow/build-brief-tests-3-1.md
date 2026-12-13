# Brief: group 3 — Host, model and effort per run (tests)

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
- Group 3: Host, model and effort per run — this group
  - TASK 6: Detect the host at workflow start and resume, `unknown` included — open
  - TASK 7: Let each host's session-start hook confirm its own host — open
  - TASK 8: Add the `outcome.models` entries and the configured-value reader — open
  - TASK 9: Record host, model and effort for the main chat and each subagent prompt at close — open
  - TASK 10: Show host, model and effort per run in `bkit stats`, and update the docs — open

## The work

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

### Earlier tasks this group depends on

- TASK 5 (group 1, done): Move the close's context-size readers onto `shared/chats.ts` — `.bkit/core/engine/commands/workflow/run-facts.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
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
