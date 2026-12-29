# Brief: group 3 — Challenge round 1 findings (tests)

Plan: Once-Per-Chat Compaction Recommendation and Close-Time Signal Implementation Plan

## Why and what

### Context

**Workstreams covered:** WS-4, WS-5, WS-6, WS-7 from `docs/plans/202612/1198-use-one-compaction-design.md` (Suggested Plan **P-2** for [#1240 — Once-per-chat compaction recommendation and close-time signal](https://github.com/cbartens/bkit/issues/1240)).

**Workstream dependencies (already landed):**

- **P-1 (WS-1, WS-2, WS-3)** — [#1239](https://github.com/cbartens/bkit/issues/1239) landed at `33c50001c` (`bkit.autoCompactWindow` in `package.json`, default `300000`, validated integer `100,000`–`1,000,000`, rendered Claude `bkit-*` frontmatter, `compaction-window` tip, and `bkit check` drift summary).
- **#1193** — landed at `b49b9400d` (decision `1193-directed-status-rows`, establishing `DIRECTED_ROW_TYPES`, reserved prefixes, and `ENGINE_ROW_TYPES` in `.bkit/core/engine/ledgers/status.ts`).
- **Chat reader consolidation (`shared/chats.ts`)** — `hostChat` in `.bkit/core/engine/commands/workflow/run-facts.ts` already resolves `opencode` via `OPENCODE_SESSION_ID` with `SESSION_ID` validation, and `.bkit/core/engine/shared/chats.ts` already owns `agyTranscriptRecords`, `opencodeRecords`, `withDbSync`, and `transcriptFile`.

Hosts without automatic threshold compaction at `bkit.autoCompactWindow` (Antigravity App, Antigravity CLI without `AGY_CLI_AUTO_COMPACT_OVERRIDE`, and OpenCode) can grow past the configured window silently until context degrades or nears ~512k tokens. This plan adds live context-size readers for Antigravity and OpenCode, a once-per-chat-per-run `/compact` recommendation in `bkit steps finish` (on the progress line, in the step progress comment with pending delivery carry, and as a committed `compaction-advice` status row, fail-open with a `BKIT_COMPACTION_ADVICE=off` kill switch), close-time per-chat advised/unadvised/unreadable counts in `bkit workflows close` and `bkit stats` (with the `> 1/5` mid-step decision flag), and the per-host compaction behaviour table in `.bkit/core/.bkit/providers.md` held to the engine by a parity test.

**Related Issues:**

- #1198 — Use one compaction threshold for Cursor, Antigravity and other hosts (open) — https://github.com/cbartens/bkit/issues/1198
- #1239 — One configurable compaction window (closed) — https://github.com/cbartens/bkit/issues/1239
- #1193 — Status rows: one set of types for owner and manager directions (closed) — https://github.com/cbartens/bkit/issues/1193
- #690 — Determine context window and compaction options by host (open) — https://github.com/cbartens/bkit/issues/690
- #1132 — Support and document Antigravity auto-compaction settings (open) — https://github.com/cbartens/bkit/issues/1132
- #549 — Reduce context rereads by orchestrators and subagents (closed) — https://github.com/cbartens/bkit/issues/549
- #947 — After compaction, agents skip re-reading the rules file (closed) — https://github.com/cbartens/bkit/issues/947

---

### Narrative

I set one number, `bkit.autoCompactWindow` in `package.json`, or leave the `300000` default, and run upgrade: every bkit subagent file and setup tip that states a compaction window now states my number, and hosts with their own automatic setting use it from there. When a bkit workflow runs in a chat whose host cannot compact at that size but whose size bkit can read (an Antigravity App or Antigravity CLI orchestrator chat without `AGY_CLI_AUTO_COMPACT_OVERRIDE`, or an opencode chat), the next finished step's progress line tells me once to run `/compact` and the workflow keeps going; the same note lands in the issue's progress comment and the status log, attended or not. Where bkit cannot read a chat's size (Cursor, whose local files hold no token count), nothing happens, and `.bkit/core/.bkit/providers.md` § Context compaction says so for that host.

### Success Criteria

Parent design Criterion 1 (setting, rendered frontmatter, tip, drift) was delivered by P-1 (#1239, `33c50001c`). Criteria 1–5 below are verbatim Criteria 2–6 of `docs/plans/202612/1198-use-one-compaction-design.md` covering WS-4, WS-5, WS-6, and WS-7:

1. On a host in the "recommend once" state, the first `bkit steps finish` that finds the chat at or above the window gives exactly one recommendation: one advice status row committed with that step, one sentence on the progress line, and one line in that step's progress comment. If that step posts no comment or its post fails, the line stays pending and the next `steps finish` whose comment is posted carries it. The run continues without a pause. Below the window bkit does nothing. `steps done` and `steps gate` never check. Attended and unattended runs behave the same.
2. In Cursor, bkit adds no automatic `/summarize` and gives no recommendation: the spike showed that no local file holds a Cursor chat's token count and that a `stop` hook's follow-up `/summarize` reaches the model as plain text (`design-spike.md` claims 3 and 4). Criterion 4's documented limitation applies (Grill Q2).
3. An explicit environment variable still wins over the `package.json` value (decision `549-compaction-threshold-is-a-tip-not-shipped`): with `AGY_CLI_AUTO_COMPACT_OVERRIDE` set, bkit gives no recommendation; Claude Code and Codex chats never get one; `CLAUDE_CODE_AUTO_COMPACT_WINDOW` still beats the rendered frontmatter.
4. `.bkit/core/.bkit/providers.md` § Context compaction states for each host which case applies (native setting, recommend once, documented limitation), the size source where one exists, and why; a test fails when that table and the engine's host table disagree, and the same test feeds the engine's lookup each host's observable inputs (`hostChat` platform and the override variable) and checks the state it returns.
5. `bkit workflows close` reports, per run, how many chats were advised, how many crossed the window with no advice, and how many had an unreadable size, and `bkit stats` prints the three counts together.

### Out of Scope

All deferred items below were already declared out of scope in `docs/plans/202612/1198-use-one-compaction-design.md` § Out of Scope and carry existing `docs/deferrals.jsonl` rows (or settled owner decisions):

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| A handover to a fresh worker or chat at the window | `Exempt`: settled by Grill Q1, Grill Q3, and decision `1198-keep-interactive-antigravity-chat`; hosts without automatic compaction get the single recommendation only. | `docs/plans/202612/1198-use-one-compaction-design.md` § Out of Scope (`1198-keep-interactive-antigravity-chat`) |
| Writing the threshold into `.claude/settings.json` or `.codex/config.toml` | `Exempt`: decision `549-compaction-threshold-is-a-tip-not-shipped` keeps main-session compaction a consumer-owned setup tip. | `docs/plans/202612/1198-use-one-compaction-design.md` § Out of Scope (`549-compaction-threshold-is-a-tip-not-shipped`) |
| Recommendations inside Antigravity subagents and swarm workers | `Exempt`: only a human can run `/compact`, workers never run step verbs, and child conversation discovery belongs to #1046 (`1198-antigravity-workers-compaction-out-of-scope`). | `docs/deferrals.jsonl` (`1198-compaction-advice-antigravity-workers`) |
| Checking chat size mid-step through host hooks | `Exempt`: decision `1198-compaction-advice-at-steps-finish-only` defers mid-step hooks until `bkit stats` shows `> 1/5` crossing chats going unadvised across 20 runs on `recommend-once` hosts. | `docs/deferrals.jsonl` (`1198-compaction-advice-mid-step-hooks`) |
| Repo-only release agents (`.claude/agents/utility-new-release.md`, `.claude/agents/utility-pre-release-check.md`) | `Exempt`: decision `1198-release-agents-out-of-scope` keeps these hand-authored bkit-repo files untouched. | `docs/plans/202612/1198-use-one-compaction-design.md` § Out of Scope (`1198-release-agents-out-of-scope`) |
| Automatic Cursor `/summarize` and any Cursor recommendation | `Exempt`: spike proved no local file holds Cursor token counts and `stop` follow-ups reach the model as plain text; blocked upstream (`1198-cursor-compaction-documented-limitation`). | `docs/deferrals.jsonl` (`1198-cursor-live-context-size-source`) |
| Re-pointing `providers.md`'s Cursor doc links | `Exempt`: Cursor hooks pages redirected to `docs.grok.com`; rechecking belongs to #690. | `docs/deferrals.jsonl` (`1198-cursor-docs-moved-to-grok-build`) and #690 |
| Shipped Cursor `sessionStop` hook registration | `Exempt`: unrelated possible defect outside compaction scope. | `docs/deferrals.jsonl` (`1198-cursor-hooks-sessionstop-event-unknown`) |
| Scheduled canary for upstream Antigravity transcript-format changes | `Exempt`: live `sizeUnreadable` signal catches format changes on the first affected run; no scheduled Antigravity runner exists. | `docs/deferrals.jsonl` (`1198-antigravity-transcript-format-canary`) |
| Pager, hosted dashboard, or log drain for the new signals | `Exempt`: bkit operates no hosted log drain (`docs/observability.md` § Scope). | `docs/deferrals.jsonl` (`1198-compaction-signals-pager-dashboard`) |
| Automatic OpenCode summarize through its plugin SDK | `Exempt`: departs from Grill Q3 and `549-compaction-threshold-is-a-tip-not-shipped`. | `docs/plans/202612/1198-use-one-compaction-design.md` § Out of Scope |
| Cursor `model: <id>[context=N]` and OpenCode per-model `limit.input` alias | `Exempt`: kept out by owner on 2026-10-24 (#690). | #690 |
| `agy conversations compact` as a live-turn substitute | `Exempt`: shrinks idle conversations on disk, not a live turn's context. | `docs/plans/202612/1198-use-one-compaction-design.md` § Out of Scope |
| Breaking the pre-existing `run-facts.ts` → `tests.ts` → `steps.ts` → `run-facts.ts` ESM import cycle beyond keeping `compaction-advice.ts` out of it | `Exempt`: restructuring shared exports across 4+ pre-existing workflow command modules is plan-sized refactor work outside `#1240` (this plan keeps `compaction-advice.ts` strictly below `run-facts.ts` with zero workflow-command imports). | `docs/deferrals.jsonl` (`1240-break-preexisting-workflow-esm-cycle`) |

## Where it fits

- Group 1: Live context-size readers and once-per-chat compaction advice at `steps finish` — done
  - TASK 1: Add shared token parsers and bounded live context-size readers for Antigravity and OpenCode — done
  - TASK 2: Register the `compaction-advice` moment row, CLI refusal, `MARK_ROWS` / `HELPER_SOURCES` parity, and build the leaf host lookup and fail-open advice module — done
  - TASK 3: Wire compaction advice into `bkit steps finish`, isolate test env, rebuild `dist/` for Group 1, and document status/observability contracts — done
  - TASK 7: Rewrite the Task 3 `steps done` / `steps gate` silence test fixture to call a `steps done`-allowed step — done
- Group 2: Close-time counts, `bkit stats` mid-step flag, and per-host `providers.md` parity — done
  - TASK 4: Extend telemetry schema, close-time per-fingerprint peaks, OpenCode context support, and undelivered warning — done
  - TASK 5: Print compaction counts and the `> 1/5` mid-step hook flag in `bkit stats`, guard empty-`byAgent` agent peaks, and update telemetry/observability docs — done
  - TASK 6: Document the per-host compaction table in `providers.md`, add the core+mirror parity test, draft `#690` comment, rebuild `dist/`, upgrade mirrors, refresh graph, and verify hosts on a scratch consumer — done
- Group 3: Challenge round 1 findings — this group
  - TASK 8: Running `steps finish` in the same UTC second as `workflow-started` drops `compaction-advice` rows because `buildAdviceRow` writes millisecond ISO timestamps instead of `statusTimestamp()` — open
  - TASK 9: Running a workflow in a forked OpenCode session or spawned Antigravity conversation causes `hostContextBlock` to read the parent chat instead of the linked member, miscounting the real chat as unreadable and injecting the parent into close counts — open
  - TASK 10: Tokenless `gen_metadata` rows in Antigravity's primary `.db` store coerce `input: null` to `peak: 0` in `callsInRun`, hiding `.db` token-schema breakage as below-window instead of `sizeUnreadable` — open
  - TASK 11: OpenCode SQLite schema drift or mid-DB corruption throws an unhandled `SqliteError` out of `readOpencodeContextSize`, breaking its `ContextSizeResult` contract and dropping the once-per-chat `unreadable` status row — open
  - TASK 12: Running `bkit steps finish` from a repository subdirectory reads `package.json` from `ctx.cwd` instead of the git checkout root, silently drifting to the default 300,000-token compaction window — open
- Group 4: Challenge round 1 findings — next
  - TASK 13: Closing a cross-host run from a Claude Code chat with no subagents discards an unreadable or advised-only `recommend-once` fallback block in `pickWithFallback`, losing `sizeUnreadable` and `windowCrossedAdvised` — open

## The work

<!-- bkit:task 8 start -->
- [ ] **TASK 8:** Running `steps finish` in the same UTC second as `workflow-started` drops `compaction-advice` rows because `buildAdviceRow` writes millisecond ISO timestamps instead of `statusTimestamp()`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/compaction-advice.ts:217` · **Round:** 1
  - **DONE WHEN:** `buildAdviceRow` defaults `at` to `statusTimestamp()` (whole-second UTC `Z`, matching `workflow-started` and every other `status.jsonl` writer in `.bkit/core/engine/ledgers/status.ts`) so `runStatusRows` (`e.at >= startAt`, where ASCII `.` < `Z` previously filtered out `.sssZ` rows) retains same-second `compaction-advice` rows in subsequent `steps finish` and `workflows close` reads without firing duplicate recommendations, dropping carried comments, miscounting advised chats as unadvised, or inverting same-second `advised`/`delivered` sort order
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `finalizeCompactionAdvice stamps statusTimestamp so runStatusRows keeps same-second advice rows` fails on `finalizeCompactionAdvice` writing millisecond `.sssZ` timestamps that `runStatusRows` filters out against a same-second whole-second `workflow-started` row
<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->
- [ ] **TASK 9:** Running a workflow in a forked OpenCode session or spawned Antigravity conversation causes `hostContextBlock` to read the parent chat instead of the linked member, miscounting the real chat as unreadable and injecting the parent into close counts
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:700` · **Round:** 1
  - **DONE WHEN:** For `antigravity` and `opencode` entries grouped under a parent by `groupByRoot`, `hostContextBlock` evaluates only the `entry.members` matching the run's linked session fingerprints (`wanted`, `chatId`, or `compaction.rows` sessions, falling back to `entry.members[0]` only when matched by root), records `peakBySession` and `byAgent.orchestrator` from those matched members rather than unconditionally reading `chat.main` (`entry.id`), and never injects an unlinked parent/spawner fingerprint into `knownSessions`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent` fails on `hostContextBlock` reading `chat.main` of `ses_parent` instead of linked member `ses_fork`, returning `byAgent: {}`, `windowCrossedUnadvised: 0`, and `sizeUnreadable: 2`
<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->
- [ ] **TASK 10:** Tokenless `gen_metadata` rows in Antigravity's primary `.db` store coerce `input: null` to `peak: 0` in `callsInRun`, hiding `.db` token-schema breakage as below-window instead of `sizeUnreadable`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:619` · **Round:** 1
  - **DONE WHEN:** `agyRecords` in `.bkit/core/engine/shared/chats.ts` emits `tokens: null` when protobuf `input` tokens (`1.4.2`) are absent or invalid (matching `parseAntigravityPlannerTokens`) and `callsInRun` skips `antigravity`/`opencode` `model-call` records whose `tokens.input` is `null` instead of coercing to `0`, so an Antigravity `.db` chat with only tokenless in-run `gen_metadata` rows classifies as `sizeUnreadable: 1` with `byAgent: {}` rather than `byAgent.orchestrator.peak: 0`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock classifies an Antigravity db chat with tokenless gen_metadata as sizeUnreadable instead of peak 0` fails on `agyRecords` emitting a non-null `tokens` object with `input: null` and `callsInRun` coercing it to `peak: 0` and `sizeUnreadable: 0`
<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->
- [ ] **TASK 11:** OpenCode SQLite schema drift or mid-DB corruption throws an unhandled `SqliteError` out of `readOpencodeContextSize`, breaking its `ContextSizeResult` contract and dropping the once-per-chat `unreadable` status row
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/shared/chats.ts:2012` · **Round:** 1
  - **DONE WHEN:** `readOpencodeContextSize` wraps its SQLite inspection and query calls inside `withDbSync` in a `try/catch` returning `{ ok: false, reason: "unparseable" }` (matching `readAntigravityContextSize`), so missing/renamed columns on `session_message` or `session_v2` or corrupt table pages never throw to callers and record one `compaction-advice` (`result: "unreadable"`, `reason: "unparseable"`) row in `steps finish`
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/chats.test.ts` `readOpencodeContextSize returns unparseable instead of throwing when session_message schema lacks expected columns` fails on `readOpencodeContextSize` throwing `SqliteError: no such column` instead of returning `{ ok: false, reason: "unparseable" }`
<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->
- [ ] **TASK 12:** Running `bkit steps finish` from a repository subdirectory reads `package.json` from `ctx.cwd` instead of the git checkout root, silently drifting to the default 300,000-token compaction window
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2188` · **Round:** 1
  - **DONE WHEN:** `steps finish` resolves `const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd` and passes `cwd: top` to `prepareCompactionAdvice`, matching `workflows close` (`where.tree`) and other config reads in `steps.ts` so `bkit.autoCompactWindow` in the repository root's `package.json` applies consistently from any subdirectory
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish reads bkit.autoCompactWindow from repo root when invoked from a subdirectory` fails on running `steps finish` from a subdirectory of a repo whose root `package.json` sets `bkit.autoCompactWindow: 150000` with a 200,000-token chat and emitting no advice because `readBkitConfig(ctx.cwd)` falls back to 300,000
<!-- bkit:task 12 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Antigravity live tail reader reads the last `PLANNER_RESPONSE` (`input_tokens + cache_read_tokens`) inside a 256 KiB tail budget on files larger than 256 KiB | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| Antigravity live tail reader returns `missing`, `unparseable`, `no-tokens` (including `< 256 KiB` valid JSONL without `PLANNER_RESPONSE`), `oversize-record`, and rejects invalid `SESSION_ID` values without returning `0` | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| `agyTranscriptRecords` and `opencodeRecords` share token validation, preserve `model`/`effort` and absent `cacheRead: null`, and reject negative, non-finite, or missing token fields as `tokens: null` | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| OpenCode live SQLite reader opens `opencode.db` read-only and returns `input + cache.read` from the latest completed assistant `session_message` row carrying numeric `tokens.input` (skipping a newer tokenless aborted/tool-only row) | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| OpenCode live SQLite reader returns `missing`, `unparseable`, `no-tokens`, and rejects invalid `SESSION_ID` values | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| `listOpencode` honours `ListOptions.opencodeDb` override for isolated test fixtures | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| `stepsBlock` skips `compaction-advice` moment rows via `MARK_ROWS` (kept in parity with `scripts/harvest/bkit-harvest.mjs`) | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| `compactionStateFor` maps every `(platform, overrideSet)` pair (`claude-code`, `codex`, `antigravity` with/without override, `opencode`, `cursor`, `unknown`) to `native`, `recommend-once`, or `limitation` | Unit | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` | 2 |
| `prepareCompactionAdvice` returns `null` for `BKIT_COMPACTION_ADVICE=off`, paused rebase, unknown chat, `native` host, and `limitation` host | Unit | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` | 2 |
| `prepareCompactionAdvice` stays silent below window and fires once per chat fingerprint per run with no re-arm | Unit | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` | 2 |
| `prepareCompactionAdvice` carries a pending `posted: false` advice row preserving its original `stepLabel` until a later posted step writes `delivered` | Unit | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` | 2 |
| `prepareCompactionAdvice` logs one `[bkit-steps]` unreadable line and records one `unreadable` row per chat per run with the reason | Unit | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` | 2 |
| `prepareCompactionAdvice` fires identically for an OpenCode session at or above the window | Unit | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` | 2 |
| `prepareCompactionAdvice` and `finalizeCompactionAdvice` fail open on thrown errors, logging one stderr line and returning cleanly | Unit | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` | 2 |
| `steps finish` appends the recommendation sentence (handling omitted `--number` fallback) to the step comment and `progressLine`, and commits the `compaction-advice` row in the step commit | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| `steps finish` carries an unposted advice sentence (`posted: false`) preserving its original step label from a non-posted or failed-post step to the next posted step comment and writes `delivered` without repeating `progressLine` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| `steps finish` emits compaction advice on an active over-window chat and skips it when a rebase is paused or `BKIT_COMPACTION_ADVICE=off` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| `steps finish` writes one `unreadable` row and one `[bkit-steps]` stderr line per chat without changing exit code or commit | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| `steps finish` fails open when compaction advice throws, emitting the `[bkit-steps] compaction advice error (fail-open):` stderr line while keeping step exit code, comment, and commit intact | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| On the same over-window fixture where `steps finish` emits compaction advice, `steps done` and `steps gate` emit no recommendation and write no `compaction-advice` rows | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| `vitest.setup.ts` strips inherited `BKIT_COMPACTION_ADVICE` alongside host session env vars | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 3 |
| `steps finish advises on an over-window fixture while steps done and steps gate stay silent` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 7 |
| `contextSource` populates `opencodeSessionId` only when `hostChat` names `opencode` (dropping inherited `OPENCODE_SESSION_ID` under other hosts) and sets `overrideSet: true` only when `AGY_CLI_AUTO_COMPACT_OVERRIDE` is non-empty | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| `agentContextBlock` reads OpenCode session peaks using `input + cacheRead` (excluding `cacheWrite` to match live reads) and counts advised, unadvised, and unreadable per chat fingerprint | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| `agentContextBlock` tracks per-fingerprint peaks across multiple Antigravity chats (so an advised chat never hides an unadvised chat) and counts a chat with both an earlier `unreadable` row and a later `advised` row in both `windowCrossedAdvised` and `sizeUnreadable` (Q1) | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| `agentContextBlock` emits `context` with `sizeUnreadable` when `recommend-once` chats are unreadable at close or carry only `tokens: null` calls (`byAgent: {}`), while preserving cross-host fallback when another recorded host has readable calls | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| `agentContextBlock` emits `recommend-once` counts when `AGY_CLI_AUTO_COMPACT_OVERRIDE` is unset and omits them when it is set | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| finalizeCompactionAdvice stamps statusTimestamp so runStatusRows keeps same-second advice rows | Unit | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` | 8 |
| agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| agentContextBlock classifies an Antigravity db chat with tokenless gen_metadata as sizeUnreadable instead of peak 0 | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 10 |
| readOpencodeContextSize returns unparseable instead of throwing when session_message schema lacks expected columns | Unit | `.bkit/core/engine/shared/chats.test.ts` | 11 |
| steps finish reads bkit.autoCompactWindow from repo root when invoked from a subdirectory | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 12 |
| agentContextBlock preserves unreadable recommend-once fallback block when closing Claude Code chat has no subagents | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 13 |
