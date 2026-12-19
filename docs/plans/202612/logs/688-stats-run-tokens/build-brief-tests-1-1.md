# Brief: group 1 — Five-host subagent context peaks (tests)

Plan: Stats: five-host subagent context peaks in the close's `context` block — Implementation Plan

## Why and what

### Context

#688 was built and closed in October 2026. Its run-log rows, owner-wait rows, `ctx` → `context` rename and harvest arithmetic are on this branch: `type: "session"` rows in `.bkit/core/engine/commands/workflow/workflows.ts:295`, `owner-pause` rows in `.bkit/core/workflows/bkit-build.md`, `bkit-plan.md` and `bkit-debug.md`, `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`, and 37 `contextAt10` / `planReads` / `byRun` / `waitBeforeMinutes` hits in `scripts/harvest/bkit-harvest.mjs`.

The 2026-12-18 comment reopened #688 under #1283 for one remaining gap, and that comment sets this plan's scope. The gap is that `agentContextBlock` (`.bkit/core/engine/commands/workflow/run-facts.ts:1164-1234`) builds `outcome.context` from only three hosts:

- **Codex:** absent. `ContextHost` (`run-facts.ts:975`) is `"claude-code" | "antigravity" | "opencode"`, `contextSource` (`run-facts.ts:671-686`) drops a Codex chat id, and `CONTEXT_HOSTS` (`.bkit/core/engine/ledgers/telemetry.ts:654-658`) refuses `host: "codex"`.
- **Antigravity and OpenCode:** `hostContextBlock` (`run-facts.ts:1072-1092`) reads only the run's named conversation or the root conversation, and files every call under `byAgent.orchestrator`. The subagent conversations that `shared/chats.ts` `groupByRoot` already folds into each entry's `members`, with their agent names, are never read.
- **Cursor:** stays omitted, because local Cursor files hold no per-call token counts. The plan documents this as a verified limitation.
- **Claude Code:** records subagent peaks only. The owner's answer to Q3 (B, #688 comment 7856454689) adds `byAgent.orchestrator` from the main conversation, so all four hosts that record tokens write the same `byAgent` shape. `hostContextBlock` already calls `readChatSync(entry)` (`run-facts.ts:1056`), whose `main` holds the main chat's `model-call` records with `time` and `tokens` (`.bkit/core/engine/shared/chats.ts:138-141`, `:1892-1898`), so no host limitation stands in the way.

Planning found one more gap on live data. Current Antigravity builds write `gen_metadata` field 2 (the step indices of a model call) as a packed repeated varint. `agyRecords` (`.bkit/core/engine/shared/chats.ts:1656-1659`) reads only unpacked varints, so every call from a `.db` conversation has `time: null`. `callsInRun` drops calls without a time, so Antigravity would get no subagent peak and no orchestrator peak. This was measured on this machine's `~/.gemini/antigravity` store: 9 chats with subagents, 2,179 subagent conversations and 86,784 subagent model calls, none with a time. One sampled `.db` had 63 packed field-2 values, and each one resolved to a timed step.

The plan's Success Criteria are the issue criterion that this scope changes, plus the three gap bullets from the 2026-12-18 comment, all copied word for word. The issue's other eight criteria are already met on this branch.

**Related Issues:**

- #688 — Stats: per-run tokens, context, plan reads, owner waits (OPEN) — https://github.com/cbartens/bkit/issues/688
- #1283 — Feature: Close five-host parity gaps and gate them pre-release (OPEN) — https://github.com/cbartens/bkit/issues/1283
- #1208 — Record each workflow's host, model and effort from one chat reader (CLOSED) — https://github.com/cbartens/bkit/issues/1208
- #1122 — Support Antigravity 2.0 JSONL telemetry and clarify agent files (CLOSED) — https://github.com/cbartens/bkit/issues/1122
- #663 — Feature: Workflow prompt process token optimisation (CLOSED) — https://github.com/cbartens/bkit/issues/663
- #504 — Feature: Demonstrate and benchmark the design-to-ship lifecycle (OPEN) — https://github.com/cbartens/bkit/issues/504
- #668 — Build in task slices: symbol refs per task, 160k cap per agent (CLOSED) — https://github.com/cbartens/bkit/issues/668
- #671 — Decision Pause: per-point ask and limits; headless goes ahead (CLOSED) — https://github.com/cbartens/bkit/issues/671
- #672 — Decision Pause: keep building work that doesn't need the answer (CLOSED) — https://github.com/cbartens/bkit/issues/672
- #526 — Telemetry: record per-workflow OpenCode cost in stats.jsonl (OPEN) — https://github.com/cbartens/bkit/issues/526
- #754 — Area: Workflow analysis, stats and harvest (OPEN) — https://github.com/cbartens/bkit/issues/754
- #1083 — Area: Project memory, records and ledgers (OPEN) — https://github.com/cbartens/bkit/issues/1083

---

### Narrative

Two things record what a workflow run cost. The workflow close (`bkit workflows close`) writes each run's `outcome` row to the repo's `.bkit/stats.jsonl`, including a `context` block: the largest context each type of subagent reached.

### Success Criteria

- The close's `context` block counts each subagent model call by its own timestamp, across every chat named on the run's `session` rows.
- **Codex is completely missing from `agentContextBlock`:** `ContextHost` supports only `"claude-code"`, `"antigravity"`, and `"opencode"`. Add Codex (`CODEX_THREAD_ID`, rollout + subagent rollout peaks via `shared/chats.ts`).
- **Antigravity and OpenCode record `byAgent.orchestrator` only:** Claude Code records per-subagent peaks, while Antigravity and OpenCode drop subagent peaks even though `shared/chats.ts` already folds subagents with agent names for both hosts.
- **Cursor:** keep cleanly omitted and explicitly documented as a verified host limitation (local Cursor files hold no per-call token counts).

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Dollar figures. | `Exempt` — the plan records tokens and context peaks; prices add a separate concern on top of them. Deferral `688-oos-dollar-figures`. | A later stats issue |
| Whether the built app meets its brief, or which planted traps were caught. That's the owner's check on the trial, and #504's analysis prompt later. | `Exempt` — this judges output quality, not run cost. Deferral `688-oos-trial-brief-check`. | #504 |
| Token counts for Cursor, which records none. | `Exempt` — hard-blocked: local Cursor files hold no per-call token counts, so a Cursor run gets no `context` block; TASK 2 (`.bkit/jsonl.md`) and TASK 3 (`.bkit/providers.md`) document the limitation. Deferral `688-oos-cursor-token-counts`. | `.bkit/providers.md` § Per-surface compaction behaviour; recheck with `1198-cursor-live-context-size-source` |
| Changing how a Decision Pause behaves: #671 — Decision Pause: headless runs go ahead on the recommendation — https://github.com/cbartens/bkit/issues/671 and #672 — Decision Pause: keep building work that doesn't need the answer — https://github.com/cbartens/bkit/issues/672. The rows here record whatever pauses they leave. | `Exempt` — pause behaviour is not run telemetry. Deferral `688-oos-decision-pause-behaviour` (`CLOSED`: both issues are closed). | #671, #672 |
| #526 — Telemetry: record per-workflow OpenCode cost in stats.jsonl — https://github.com/cbartens/bkit/issues/526: Task 5 gives every host that records tokens, OpenCode included, its per-run tokens through the harvest. #526 stays open for anything it asks beyond that. | `Exempt` — this plan adds OpenCode subagent context peaks only; per-workflow cost is #526's. Deferral `688-oos-526-opencode-cost`. | #526 |
| Read each chat member once per close and share the records between `modelsBlock` and `agentContextBlock`. | `Exempt` — a refactor of how the close reads chats, beyond adding context peaks; TASK 2 reads members a second time, as the existing two blocks already each read their chats. Deferral `688-oos-close-reads-chat-members-once`. | With the close's chat-store cost work, deferral `1208-record-each-workflow-challenge-out-of-goal-bkit-core-engine-commands-workflow-run-facts-ts-682-df0d208b` |
| Skip reading a member whose files were last written before the run started. | `Exempt` — needs `mtime` on the exported `Member` type, which `scripts/harvest/bkit-harvest.mjs` also consumes; calls outside the run are already left out by their own time. Deferral `688-oos-skip-members-written-before-run`. | A later close-performance change under #754 |
| Every close copies every host's databases, Cursor `state.vscdb` included; with TASK 3, Codex rollouts join the stores a close opens when the run names Codex or names no host. | `Exempt` — the copy-and-cleanup cost is the existing out-of-goal finding's, not this plan's. Deferral `1208-record-each-workflow-challenge-out-of-goal-bkit-core-engine-commands-workflow-run-facts-ts-682-df0d208b`. | That deferral |
| A pre-release check that fails when a `Platform` has no `outcome.context` branch and no `.bkit/providers.md` limitation row. | `Exempt` — a parity gate across features, already placed in `Alternative Approaches & Recommendations` § Future phase. Deferral `688-oos-1283-context-parity-gate`. | #1283's pre-release parity gate |
| Reading a live Cursor chat's context size. | `Exempt` — hard-blocked: Cursor exposes no local token count for a chat. Deferral `1198-cursor-live-context-size-source`. | #690, with that deferral |
| A one-time forced re-read of Antigravity chats that the harvest split before TASK 1, so they stop showing run `usage: null`. | `Exempt` — the harvest recomputes a chat's split only when it reads that chat again; a forced re-read is a harvest change, not part of the close. Deferral `688-oos-harvest-resplit-antigravity-chats`. | A follow-up under #754 |

### Sensitive-file changes

**Sensitive-file changes:** None. The runbook changes no CI workflow, hook, guard, build or release config, secret, or environment file. `dist/` is rebuilt output that `.agents/rules.md` § Engine builds requires in the same change.

## Where it fits

- Group 1: Five-host subagent context peaks — this group
  - TASK 1: Time Antigravity `.db` model calls from packed step indices — open
  - TASK 2: Record Antigravity and OpenCode subagent peaks and a Claude Code orchestrator peak beside the existing entries, with bounded agent keys — open
  - TASK 3: Add Codex to `outcome.context` — open
  - TASK 4: Rebuild `dist/` and re-render the mirrors — no tests to write (code step still open)

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Time Antigravity `.db` model calls from packed step indices
  - **UPDATE:** `agyRecords` in `.bkit/core/engine/shared/chats.ts`: read `gen_metadata` field 2 as a packed varint run when `pbAll` returns a Buffer, and as one index when it returns a number; a malformed run gives no index, and the reader never throws
  - **READ:** `pbFields` in `.bkit/core/engine/shared/chats.ts`: the varint decode to mirror
  - **UPDATE:** `.bkit/core/engine/shared/chats.test.ts`: the `agyDb` fixture gains an option that writes field 2 packed; the new test below
  - **READ:** `.bkit/core/engine/shared/chats.test.ts`: test `readChat reads Antigravity tokens, context and call times from the .db, with cache-write empty and thinking from 1.4.9` (unpacked form, must stay green)
  - **READ:** `modelsBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: `runCalls` (`:1269-1277`) moves a chat with timed calls from the all-untimed span rule to the per-call window filter
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: the `modelsBlock` test below, over an Antigravity `.db` fixture written with field 2 packed (the `agyConversation` helper at `:2950-2983` writes it unpacked today)
  - **READ:** `scripts/harvest/bkit-harvest.mjs`: imports `listChatsSync`, `readChatSync` and `chatRuns` (`:156-167`), so Antigravity run `usage` changes; knowledge row `harvest-script-imports-shared-chats-exports-outside-vitest`
  - **UPDATE:** `docs/observability.md`: § Harvest — every repo, every chat, line 408: run `usage` is `null` for a chat whose calls carry no time, without naming every Antigravity chat as untimed
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: the `chat` row (line 161): the `null` example no longer names every Antigravity chat as untimed
  - **READ:** `docs/testing.md`: § Where tests live, § Test first, § Tiers this project has (row `Unit, shell and script checks`)
  - **DONE WHEN:** a `.db` model call whose field 2 is packed gets its first step's time; a call whose packed run is cut short stays `time: null` without throwing; the unpacked test above still passes; `modelsBlock` over a packed Antigravity chat counts only the calls timed inside the run; `pnpm test:harvest` passes, because `bkit:gate:static-unit-integration` does not run it
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/chats.test.ts` `readChat times an Antigravity model call from packed step indices in gen_metadata` fails on the packed call's time being null
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `modelsBlock leaves out a packed Antigravity call timed outside the run` fails on the out-of-window call being counted, because an untimed chat is counted whole when its span overlaps the run

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Record Antigravity and OpenCode subagent peaks and a Claude Code orchestrator peak beside the existing entries, with bounded agent keys
  - **UPDATE:** `hostContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: in the non-Claude branch, named members (else the root) feed `byAgent.orchestrator`, `entrySessions` and `peakBySession` as today; when a member is named but the root (`members[0]`, `agent: null`) is not, the root is skipped and is neither orchestrator nor subagent; every other member's in-run calls go to `byAgent[agent]`; subagents with model calls but none timed log `[bkit-telemetry] {host} subagent chat has no timed model calls; left out of outcome.context` once per host per close, however many there are; in both branches a key failing `MODEL_ENTRY_AGENT` becomes `unknown`
  - **UPDATE:** `hostContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: in the Claude Code branch, `chat.main` from the existing `readChatSync(entry)` call goes through `callsInRun` with host `claude-code` (input + cache write + cache read); each main chat with a call in the run adds 1 to `byAgent.orchestrator.runs`, and `peak` is the largest such call; `peakBySession` stays unfed, because Claude Code's compaction state is `native`
  - **READ:** `readChatSync` in `.bkit/core/engine/shared/chats.ts`: `main` is the entry's first member's records, timed `model-call` records with `tokens`
  - **READ:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: the `context peaks` tests (`:2562-2622`) write subagent transcripts only, so their exact `byAgent` assertions stay green
  - **UPDATE:** `agentContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: `hasAgents` counts a `claude-code` block only when it holds a key other than `orchestrator`, and a Claude Code block holding only `orchestrator` is returned only when no other candidate host gives a block, so today's fallback order is unchanged; the doc comment states the member roles on all four hosts, the Claude Code orchestrator formula, and that a primary non-Claude block whose only in-run calls are a subagent's passes `hasAgents` and no longer falls back
  - **READ:** `MODEL_ENTRY_AGENT` in `.bkit/core/engine/ledgers/telemetry.ts`: the key bound
  - **READ:** `groupByRoot` in `.bkit/core/engine/shared/chats.ts`: member order, root first
  - **READ:** `listOpencode` in `.bkit/core/engine/shared/chats.ts`: OpenCode child sessions and agent names
  - **READ:** `listAntigravity` in `.bkit/core/engine/shared/chats.ts`: Antigravity spawner links and agent names
  - **READ:** `.bkit/core/engine/shared/chats.test.ts`: `makeSpawnerTree` (an Antigravity child linked by spawner field `114.4.3`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: the eight tests below, built on `claudeDir`, `turn`, `opencodeDbFile` (with `parentId`), `antigravitySrc`, `pbEncode` and `pbTimestamp`; `opencodeDbFile` (`:1426-1477`) gains a per-session `agent` option, `null` included, in place of the hardcoded `'build'`, which stays the default so existing tests keep their data; `claudeDir` (`:865-882`) gains optional main-chat lines for `${SID}.jsonl`, empty by default so existing tests keep their data
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: the `outcome` row's `context?` field says that all four token-reporting hosts (Claude Code, Codex, Antigravity, OpenCode) record `byAgent.orchestrator` plus one entry per subagent type, with the Claude Code orchestrator read from the main transcript as input + cache write + cache read; it also gives the member-role rule, the `MODEL_ENTRY_AGENT` key bound, and Cursor's absence as a verified limitation (local Cursor files hold no per-call token counts)
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Antigravity row `Session + context telemetry` replaces "are not rolled up at close" with the spawner-linked rollup and the transcript-only exception
  - **UPDATE:** `docs/observability.md`: § `[bkit-telemetry]` prefix gets the untimed-subagent line
  - **READ:** `docs/security.md`: § PII
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **DEPENDS ON:** 1
  - **DONE WHEN:**
    - A subagent that started before the run but called the model inside it counts, and one from a second chat named on a `session` row counts, on OpenCode and Antigravity.
    - `byAgent` holds `orchestrator` plus each subagent type, and the `recommend-once` counts equal what the orchestrator chats alone give.
    - `agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent` still passes unchanged.
    - The Antigravity fixture writes field 2 packed, as current builds do.
    - The OpenCode and Antigravity tests each name a second chat on a `session` row and assert its subagent counts; both assert that `windowCrossedAdvised`, `windowCrossedUnadvised` and `sizeUnreadable` equal the orchestrator-only counts; the Antigravity test also asserts that a transcript-only conversation stays its own entry and is not rolled up.
    - The `unknown` test runs the Claude Code branch and the OpenCode branch, and no raw unsafe name appears in `byAgent` or a log line.
    - The untimed-subagent test has two untimed subagents and asserts exactly one log line.
    - A named OpenCode fork's unnamed root that calls the model inside the run adds no `byAgent` entry, while the fork's other unnamed child counts under its agent name.
    - A primary OpenCode block whose only in-run calls are a subagent's is returned with `host: "opencode"` and that subagent's entry, with no fallback.
    - A Claude Code close writes `byAgent.orchestrator` with `peak` = the largest input + cache write + cache read of one main-conversation call timed inside the run and `runs` = main chats with such a call, beside the subagent entries; a main call before the run's start is not counted, and a second Claude Code chat named on a `session` row adds its main calls.
    - A Claude Code block holding only `orchestrator` still falls back to an OpenCode chat the run names, and is returned with its `orchestrator` entry when no other host gives a block.
    - The existing Claude Code tests (`per agent type: the largest context of any of its subagents and how many ran`, `context block counts calls by their own time across the run's chats`, and the `context peaks` tests in `.bkit/core/engine/commands/workflow/workflows.test.ts`) still pass unchanged, because their main chats hold no model call.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock records OpenCode subagent peaks by agent type beside the orchestrator across the run's named chats` fails on `byAgent` holding only `orchestrator`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock records Antigravity subagent peaks by agent type beside the orchestrator across the run's named chats` fails on `byAgent` holding only `orchestrator`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock files a subagent with no agent name or an unsafe one under unknown on Claude Code and OpenCode` fails on the unsafe Claude Code agent type becoming a `byAgent` key
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock logs once per host for subagent chats whose model calls carry no time` fails on no "subagent chat has no timed model calls" line being logged
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock files a named OpenCode fork's other children as subagents and leaves its unnamed root out` fails on `byAgent` lacking the fork's unnamed child subagent
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock keeps a primary OpenCode block whose only in-run calls are a subagent's` fails on the block being undefined because the orchestrator alone has no in-run call
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock records the Claude Code orchestrator peak from the main chat's calls inside the run beside its subagents` fails on `byAgent` holding only the subagent entries, with no `orchestrator`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock falls back from a Claude Code block holding only orchestrator and keeps it when no other host gives a block` fails on the block being undefined when no other host gives a block, because the Claude Code main chat's calls are not read

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Add Codex to `outcome.context`
  - **UPDATE:** `ContextSource` in `.bkit/core/engine/commands/workflow/run-facts.ts`: adds `codexThreadId?: string`
  - **UPDATE:** `contextSource` in `.bkit/core/engine/commands/workflow/run-facts.ts`: sets `codexThreadId` when `chat.platform === "codex"`
  - **UPDATE:** `ContextHost` in `.bkit/core/engine/commands/workflow/run-facts.ts`: adds `"codex"`
  - **UPDATE:** `callsInRun` in `.bkit/core/engine/commands/workflow/run-facts.ts`: doc comment names Codex under `input + cacheRead`
  - **UPDATE:** `agentContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: a primary branch for `src.codexThreadId`, `codex` in each fallback list and in the final host loop behind `named(host)`, doc comment per host and Cursor's absence
  - **READ:** `listCodex` in `.bkit/core/engine/shared/chats.ts`: `CODEX_HOME` and subagent agent names
  - **READ:** `codexRecords` in `.bkit/core/engine/shared/chats.ts`: the duplicate and copied-history skips
  - **READ:** `HOST_CHAT_VARS` in `.bkit/core/engine/commands/workflow/run-facts.ts`: `CODEX_THREAD_ID`
  - **UPDATE:** `CONTEXT_HOSTS` in `.bkit/core/engine/ledgers/telemetry.ts`: adds `codex`
  - **UPDATE:** `ContextBlock` in `.bkit/core/engine/ledgers/telemetry.ts`: `host` adds `"codex"`; the doc comment states the member roles
  - **UPDATE:** `validate` in `.bkit/core/engine/ledgers/telemetry.ts`: the outcome `context` refusal message lists `codex`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: the Codex tests below, with rollouts shaped like the Codex `modelsBlock` fixture (`session_meta`, `turn_context`, `event_msg` `token_count`) under `vi.stubEnv("CODEX_HOME", dir)`; each passes an explicit `hosts` list to `agentContextBlock` (for example `["codex"]` or `["claude-code", "codex"]`), so neither the fallbacks nor the final host loop list the developer's real Claude Code, Antigravity or OpenCode stores (the file has no file-wide HOME stub)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: the existing test `drops a Claude Code chat id inherited by a Codex chat` now also expects `codexThreadId`, and no chat id for a Cursor chat
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.test.ts`: the existing test `validate accepts outcome context with opencode host and compaction advice counts, keeps legacy rows valid, and rejects unknown host`: `codex` moves from the refused hosts to the accepted ones; `cursor` stays refused
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: the real-CLI close test below, spawned through `runCli` / `cliEnv(home)` (`:591-604`) with a temporary HOME
  - **READ:** `hostChat` in `.bkit/core/engine/commands/workflow/run-facts.ts`: a hook record confirms the host before the parent-process check, so the test does not depend on which host program runs the suite
  - **READ:** `readHostHooks` in `.bkit/core/engine/commands/workflow/run-facts.ts`: reads `{"host": ...}` from each `<session>.json` in the state dir
  - **READ:** `rulesAdvisoryStateDir` in `.bkit/core/hooks/session-rules-advisory.js`: the state dir is `bkit-rules-advisory-<uid>` under `TMPDIR`
  - **READ:** `isTrustedRulesStateDir` in `.bkit/core/hooks/session-rules-advisory.js`: the state dir must be owned by the user and not group- or world-writable
  - **READ:** `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`: the held-close fixture that reads `.bkit/stats.jsonl` after a real close; do not copy its `...process.env` spawn, which keeps the developer's real HOME (knowledge row `close-reads-every-host-chat-under-home-isolate-home-in-tests`)
  - **READ:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: test `a Codex close started from a Claude Code shell reads no context from the inherited Claude chat` (`:2757-2770`) now runs the new Codex primary branch and must stay green; it stays green because `:68-74` gives every test an empty HOME and `closable()` writes no `session` row
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: `context.host` adds `codex`, with its source (`$CODEX_HOME/sessions` and `archived_sessions` rollouts) and formula (`last_token_usage.input_tokens`)
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Per-surface compaction behaviour, Cursor row Notes: `bkit workflows close` writes no `outcome.context`
  - **UPDATE:** `docs/data-schema.md`: § Checkout records, row `Outcome context` enum and `byAgent` note
  - **READ:** `docs/testing.md`: § Tiers this project has
  - **DEPENDS ON:** 2
  - **DONE WHEN:**
    - A Codex close writes `{host: "codex", byAgent}` with `orchestrator` and each subagent type.
    - A Codex subagent that started before the run but called the model inside it counts, and a second Codex chat named on a `session` row counts.
    - A Claude Code close without subagent calls falls back to a Codex chat the run names.
    - A Claude Code-only run opens no Codex store: with a Codex fixture under `CODEX_HOME` and a closing Claude Code chat with no subagent call, a run whose `session` rows name only Claude Code gets no block, while the same fixture gives a `codex` block to a run that names Codex.
    - `validate` accepts `codex` and refuses `cursor`.
    - The real-CLI close appends an outcome row whose `context.host` is `codex`, whatever host program runs the suite. Both `workflows start` and `workflows close` are spawned with:
      - a temporary HOME (`cliEnv(home)`), per knowledge row `close-reads-every-host-chat-under-home-isolate-home-in-tests`;
      - `CODEX_THREAD_ID` and a temporary `CODEX_HOME` set, and every other `HOST_CHAT_VARS` variable removed;
      - a private `TMPDIR` holding `bkit-rules-advisory-<uid>/<CODEX_THREAD_ID>.json` with `{"host":"codex"}`, the dir created with mode `0700`, so `hostChat` confirms Codex from the hook record instead of the real parent processes.
    - `context block counts calls by their own time across the run's chats` still passes.
    - `a Codex close started from a Claude Code shell reads no context from the inherited Claude chat` in `workflows.test.ts` still passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `context block counts calls by their own time across the run's Codex chats` fails on the block being undefined because no Codex chat is read
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `drops a Claude Code chat id inherited by a Codex chat` (updated existing test) fails on `codexThreadId` being absent
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock falls back to a Codex chat the run's session rows name when the closing Claude Code chat has no subagent calls` fails on the block being undefined
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock reads the Codex store only for a run whose session rows name Codex` fails on the run that names Codex getting no `codex` block; once the code lands, it fails if the Claude Code-only run reads the Codex fixture
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validate accepts outcome context with opencode host and compaction advice counts, keeps legacy rows valid, and rejects unknown host` (updated existing test) fails on a `codex` context being refused
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows close from a Codex chat writes a codex context block the stats ledger accepts` fails on the outcome row having no `context`

<!-- bkit:task 3 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Antigravity `.db` call timed from step indices stored packed in `gen_metadata` field 2 | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| `modelsBlock` over a packed Antigravity `.db` chat leaves out a call timed outside the run | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| OpenCode: subagent peaks by agent type beside `orchestrator`; a subagent that started before the run counts only its calls inside it; a second chat named on a `session` row counts; compaction counts unchanged | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| Antigravity: subagent peaks by agent type beside `orchestrator` from a spawner-linked `.db` child; a second chat named on a `session` row counts; compaction counts unchanged; a transcript-only conversation is not rolled up | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| A subagent with no agent name or a name outside `MODEL_ENTRY_AGENT` is filed under `unknown`, on the Claude Code branch and on OpenCode | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| Subagents whose calls carry no time are left out with exactly one `[bkit-telemetry]` line per host | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| A named OpenCode fork: its other unnamed children count as subagents, and its unnamed root is left out even when the root calls inside the run | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| A primary OpenCode block whose only in-run calls are a subagent's is kept and does not fall back to another host | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| Claude Code: `orchestrator` peak from the main conversation's calls inside the run (input + cache write + cache read) beside the subagent peaks; a main call before the run is left out; a second chat named on a `session` row counts | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| Claude Code: a block holding only `orchestrator` still falls back to an OpenCode chat the run names, and is written with its `orchestrator` entry when no other host gives a block | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| Close `context` block: per-call timestamps, every session on the run's rows | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 3 |
| Close `context` block on Codex: `orchestrator` from the main rollout and one entry per subagent type (`codex-guardian` included) | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 3 |
| `contextSource` passes a Codex chat id as `codexThreadId`, still drops an inherited Claude Code id, and passes no chat id for a Cursor chat | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 3 |
| A Claude Code close with no subagent call falls back to the Codex chat the run's `session` rows name | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 3 |
| A run whose `session` rows name only Claude Code reads no Codex chat under `CODEX_HOME`, while a run that names Codex does | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 3 |
| `validate` accepts `context.host: "codex"` and still refuses `cursor` and unknown hosts | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 3 |
| Real CLI: `workflows close` from a Codex chat writes a `codex` context block that `.bkit/stats.jsonl` accepts | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 3 |

### Planned tests that already exist

- TASK 3 `.bkit/core/engine/commands/workflow/run-facts.test.ts` `drops a Claude Code chat id inherited by a Codex chat` — exists at `.bkit/core/engine/commands/workflow/run-facts.test.ts:2071`; update that test in place: add expectations, never remove or loosen one
- TASK 3 `.bkit/core/engine/ledgers/telemetry.test.ts` `validate accepts outcome context with opencode host and compaction advice counts, keeps legacy rows valid, and rejects unknown host` — exists at `.bkit/core/engine/ledgers/telemetry.test.ts:4061`; update that test in place: add expectations, never remove or loosen one
