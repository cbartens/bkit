# Brief: group 2 — Close-time counts, `bkit stats` mid-step flag, and per-host `providers.md` parity (tests)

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
- Group 2: Close-time counts, `bkit stats` mid-step flag, and per-host `providers.md` parity — this group
  - TASK 4: Extend telemetry schema, close-time per-fingerprint peaks, OpenCode context support, and undelivered warning — open
  - TASK 5: Print compaction counts and the `> 1/5` mid-step hook flag in `bkit stats`, guard empty-`byAgent` agent peaks, and update telemetry/observability docs — open
  - TASK 6: Document the per-host compaction table in `providers.md`, add the core+mirror parity test, draft `#690` comment, rebuild `dist/`, upgrade mirrors, refresh graph, and verify hosts on a scratch consumer — open

## The work

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Extend telemetry schema, close-time per-fingerprint peaks, OpenCode context support, and undelivered warning
  - **READ:** `docs/data-schema.md`: § Checkout records
  - **READ:** `docs/observability.md`: § `[bkit-telemetry]` prefix and `[bkit-workflows]` diagnostics
  - **READ:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: `agentContextBlock` and `contextSource` test fixture conventions
  - **UPDATE:** `ContextBlock` in `.bkit/core/engine/ledgers/telemetry.ts`: widen `host` to `"claude-code" | "antigravity" | "opencode"` and add optional non-negative integer fields `windowCrossedAdvised`, `windowCrossedUnadvised`, `sizeUnreadable`
  - **UPDATE:** `validate` in `.bkit/core/engine/ledgers/telemetry.ts`: enforce allowed `context.host` values (`claude-code`, `antigravity`, `opencode`) and validate optional `windowCrossedAdvised`, `windowCrossedUnadvised`, and `sizeUnreadable` as finite non-negative integers while keeping legacy rows valid
  - **UPDATE:** `contextSource` in `.bkit/core/engine/commands/workflow/run-facts.ts`: populate optional `opencodeSessionId` (omitted unless `hostChat` names `opencode`, dropping inherited `OPENCODE_SESSION_ID`), optional `opencodeDb`, and optional `overrideSet: true` (omitted when `AGY_CLI_AUTO_COMPACT_OVERRIDE` is empty/unset to keep existing exact `.toEqual` tests passing)
  - **UPDATE:** `callsInRun` in `.bkit/core/engine/commands/workflow/run-facts.ts`: skip `model-call` records with `tokens: null` (tracking tokenless in-run records separately so `no-tokens` chats classify as `sizeUnreadable` rather than `peak: 0`), and compute `input + cacheRead` for `antigravity` and `opencode` (keeping `input + cacheWrite + cacheRead` for `claude-code`)
  - **UPDATE:** `agentContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: gate compaction-count emission on an optional compaction-options parameter (keeping 3–6 arg callers backwards-compatible), preserve cross-host fallback when another recorded host has readable in-run calls, support OpenCode context reading, track per-chat-fingerprint peaks for `recommend-once` chats against `autoCompactWindow` (including owner-confirmed Q1:A dual-counting on recovered unreadable chats and close-only unreadable chats per `1240-owner-confirmed-compaction-counts-and-690-comment`), emit `context` with `byAgent: {}` when all `recommend-once` chats are unreadable, and export `undeliveredCompactionAdvice`
  - **UPDATE:** `closeWorkflow` in `.bkit/core/engine/commands/workflow/workflows.ts`: pass `{ rows: runRowsOf, window: readBkitConfig(where.tree).autoCompactWindow, overrideSet }` into `agentContextBlock`, and emit one `[bkit-workflows]` stderr line per undelivered `advised` row
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: update the two existing Antigravity close tests (lines 2168–2242) for the new `recommend-once` counts (`windowCrossedAdvised`, `windowCrossedUnadvised`, `sizeUnreadable`) and use pre-warmed `launchedBy` + isolated `TMPDIR` for new close tests
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `workflows close` records per-fingerprint advised/unadvised/unreadable counts (including OpenCode, tokenless/unreadable-only runs, Q1 recovery, and cross-host fallback) in validated `outcome.context` rows and logs undelivered advice on `[bkit-workflows]` stderr, existing `run-facts.test.ts` and updated `workflows.test.ts` suites stay green, and all 9 unit tests across `telemetry.test.ts`, `run-facts.test.ts`, and `workflows.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validate accepts outcome context with opencode host and compaction advice counts, keeps legacy rows valid, and rejects unknown host` fails on `validate` accepting an unknown `context.host` string or rejecting `host: "opencode"` and valid compaction counts
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validate rejects negative or non-integer compaction advice counts on outcome context` fails on negative or fractional counts passing `validate`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `contextSource populates opencodeSessionId only for opencode hostChat and sets overrideSet only when override env is non-empty` fails on `contextSource` ignoring `opencode`, leaking inherited `OPENCODE_SESSION_ID`, or mishandling `AGY_CLI_AUTO_COMPACT_OVERRIDE`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock reads opencode session peaks using input plus cacheRead only and counts advised, unadvised, and unreadable per chat fingerprint` fails on OpenCode session returning `undefined`, including `cacheWrite` in peak, or omitting the three counts
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock evaluates per-fingerprint peaks across multiple antigravity chats and dual-counts a recovered unreadable chat` fails on single run-wide peak collapsing two chats (`windowCrossedUnadvised` 0) or dropping `sizeUnreadable` when a chat later gets advised
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock emits context with sizeUnreadable on unreadable or tokenless recommend-once chats while preserving cross-host fallback` fails on returning `undefined` or `peak: 0` for unreadable/tokenless `recommend-once` chats, or breaking fallback to a recorded readable Claude Code chat
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock emits recommend-once counts when AGY_CLI_AUTO_COMPACT_OVERRIDE is unset and omits them when set` fails on unset override omitting counts or native override emitting `windowCrossedUnadvised` / `sizeUnreadable`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr` fails on close omitting the counts from `.bkit/stats.jsonl` or omitting the `[bkit-workflows]` undelivered stderr line
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row` fails on close failing to warn for the unclosed chat or warning spuriously for the chat closed by a `delivered` row

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Print compaction counts and the `> 1/5` mid-step hook flag in `bkit stats`, guard empty-`byAgent` agent peaks, and update telemetry/observability docs
  - **UPDATE:** `computeAgentContext` in `.bkit/core/engine/commands/analysis.ts`: increment `recorded` only when `Object.keys(r.context.byAgent).length > 0` so unreadable-only `byAgent: {}` runs do not skew agent peak counts
  - **UPDATE:** `computeRunFigures` in `.bkit/core/engine/commands/analysis.ts`: add `CompactionAdviceReport` and `computeCompactionAdvice(outcomeRows)` summing advised, unadvised, and unreadable counts across runs and setting `midStepDecisionNeeded = recentUnadvised * 5 > recentAdvised + recentUnadvised` across the last 20 `recommend-once` runs, wired into `RunFigures` and `runFigureLines`
  - **UPDATE:** `runFigureSections` in `.bkit/core/engine/commands/stats.ts`: render `### Compaction recommendations` (through `renderStatsMarkdown`) printing `Runs`, `Advised`, `Unadvised`, and `Unreadable` together (omitted when `runs === 0` to keep `.bkit/stats.md` and `harvest/stats.md` unchanged when no `recommend-once` counts exist), plus the mid-step hook decision flag when `midStepDecisionNeeded` is true
  - **UPDATE:** `docs/data-schema.md`: document `outcome.context` `opencode` host and `windowCrossedAdvised`, `windowCrossedUnadvised`, `sizeUnreadable`
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: update `outcome` `context` field definition in § Per-Kind Fields with `opencode` and the three optional counts
  - **UPDATE:** `docs/observability.md`: add the three close counts and `bkit stats` mid-step flag to § Signals and the `[bkit-workflows]` undelivered grep pattern to § Log Format
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `bkit stats` prints advised, unadvised, and unreadable counts together (omitting the section when `runs === 0`), raises the mid-step decision flag strictly above 1 in 5 across the last 20 `recommend-once` runs, `computeAgentContext` ignores unreadable-only empty `byAgent` runs, telemetry/observability docs are updated, and all 6 unit tests across `analysis.test.ts` and `stats.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computeCompactionAdvice sums advised, unadvised, and unreadable counts across outcome rows and surfaces runFigureLines` fails on totals missing, mis-summed, or omitted from `runFigureLines`
    - `.bkit/core/engine/commands/analysis.test.ts` `computeCompactionAdvice flags midStepDecisionNeeded only when more than 1 in 5 crossing chats went unadvised over the last 20 runs` fails on `1/5` flagging or `2/9` failing to flag
    - `.bkit/core/engine/commands/analysis.test.ts` `computeCompactionAdvice ignores runs older than the last 20 recommend-once runs for the mid-step flag` fails on runs older than the newest 20 skewing `midStepDecisionNeeded`
    - `.bkit/core/engine/commands/analysis.test.ts` `computeAgentContext skips unreadable-only empty byAgent runs when counting recorded agent context runs` fails on `recorded` counting an unreadable-only `outcome.context` row with `byAgent: {}`
    - `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown prints advised, unadvised, and unreadable compaction counts together and omits section when runs is zero` fails on `renderStatsMarkdown` omitting the `### Compaction recommendations` table, missing any of the three counts, or emitting an empty section when `runs === 0`
    - `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown prints the mid-step decision flag when more than 1 in 5 crossing chats went unadvised` fails on `renderStatsMarkdown` omitting the mid-step hook decision callout when `midStepDecisionNeeded` is true

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Document the per-host compaction table in `providers.md`, add the core+mirror parity test, draft `#690` comment, rebuild `dist/`, upgrade mirrors, refresh graph, and verify hosts on a scratch consumer
  - **READ:** `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts`: heading-located core-plus-mirror `providers.md` section test pattern
  - **READ:** `parseMarkdownTable` in `.bkit/core/engine/shared/text.ts`: Markdown table parser and cell-escaping rules
  - **READ:** `docs/capabilities.md`: module graph refresh rules
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: add `### Per-surface compaction behaviour` with `<!-- prettier-ignore -->` above the 6-column table (`Host surface | bkit action | Engine key | Size source | Compact command | Notes`) in `## Context compaction` covering Claude Code, Codex, Antigravity App, Antigravity CLI (without override), Antigravity CLI (with `AGY_CLI_AUTO_COMPACT_OVERRIDE`), Antigravity IDE (pre-2.0, unverified note), Antigravity subagents and swarm workers, OpenCode (one call behind, `/compact` / `/summarize`), and Cursor (CLI and IDE limitation, `/summarize`), plus the nested Claude Code shell inheritance note and per-host verification notes (avoiding raw backslashes or bare `—` cells per `parseMarkdownTable`, and omitting internal issue numbers and ledger keys per the Rules header and `shipped-docs-refs.test.ts`)
  - **CREATE:** `.bkit/core/engine/audits/templates/compaction-parity.test.ts`: parse `### Per-surface compaction behaviour` (`| Host surface |`) under `## Context compaction` from both `.bkit/core/.bkit/providers.md` and `.bkit/providers.md` via `parseMarkdownTable`, assert both copies match, assert every row's `bkit action` matches `compactionStateFor(platform, overrideSet)`, and assert every `COMPACTION_HOST_TABLE` entry is documented
  - **CREATE:** `docs/plans/202612/logs/1240-chat-compaction-recommendation/690-recheck-comment.md`: draft the plain-markdown `#690` recheck comment (per-host lookup table, spike results, and open Cursor IDE / Antigravity IDE pre-2.0 probes) for the workflow orchestrator to post via GitHub MCP before close per owner-confirmed Q2:A (`1240-owner-confirmed-compaction-counts-and-690-comment`)
  - **UPDATE:** `.bkit/providers.md`: re-render via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/jsonl.md`: re-render via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/workflows.md`: re-render via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/version`: update managed hashes via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `dist/cli.js`: rebuild via `pnpm build` and confirm `node dist/cli.js help` exits 0
  - **UPDATE:** `docs/capabilities.md`: refresh working-tree module graph via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (never `pnpm bkit:graph:refresh` in an unstaged subagent step per `bkit-generate-graph-refresh-reads-index-not-worktree`)
  - **UPDATE:** `DETAILS.md`: capture any embedded packages diagram refresh written by `bkit-graphify.sh register` so `pnpm bkit:graph:check` passes
  - **DEPENDS ON:** 5
  - **DONE WHEN:** `.bkit/core/.bkit/providers.md` and `.bkit/providers.md` match, all 3 parity tests in `.bkit/core/engine/audits/templates/compaction-parity.test.ts` pass, `690-recheck-comment.md` is drafted, `dist/`, mirrors, `docs/capabilities.md`, and `DETAILS.md` are fresh (`node dist/cli.js check`, `pnpm format:tables:check`, `pnpm bkit:graph:check`, and `shipped-docs-refs.test.ts` pass), and a scratch-consumer dogfood run (`node dist/cli.js steps finish` / `workflows close` / `stats` with `PATH`-stubbed pre-warmed `ps` and isolated `TMPDIR` / `HOME`) confirms Claude Code, Codex, Antigravity (with and without override), OpenCode, and Cursor states
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/compaction-parity.test.ts` `core and mirror providers.md Context compaction tables match and parse cleanly` fails on missing `### Per-surface compaction behaviour` table or core/mirror drift
    - `.bkit/core/engine/audits/templates/compaction-parity.test.ts` `every host surface row in providers.md agrees with compactionStateFor` fails on any doc row's `bkit action` disagreeing with `compactionStateFor(platform, overrideSet)`
    - `.bkit/core/engine/audits/templates/compaction-parity.test.ts` `every COMPACTION_HOST_TABLE key is documented in providers.md Context compaction` fails on an engine table key lacking a matching doc row

<!-- bkit:task 6 end -->

### Earlier tasks this group depends on

- TASK 3 (group 1, done): Wire compaction advice into `bkit steps finish`, isolate test env, rebuild `dist/` for Group 1, and document status/observability contracts — `.bkit/core/engine/commands/workflow/steps.ts`, `vitest.setup.ts`, `docs/data-schema.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/workflows.md`, `docs/observability.md`, `dist/cli.js`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `stepsBlock` skips `compaction-advice` moment rows via `MARK_ROWS` (kept in parity with `scripts/harvest/bkit-harvest.mjs`) | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 2 |
| `vitest.setup.ts` strips inherited `BKIT_COMPACTION_ADVICE` alongside host session env vars | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 3 |
| `telemetry.ts` `validate` accepts `outcome.context` with `host: "opencode"` and `windowCrossedAdvised`, `windowCrossedUnadvised`, `sizeUnreadable`, keeps older rows valid, and rejects unknown `context.host` values | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 4 |
| `telemetry.ts` `validate` rejects negative or non-integer values for `windowCrossedAdvised`, `windowCrossedUnadvised`, or `sizeUnreadable` | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 4 |
| `contextSource` populates `opencodeSessionId` only when `hostChat` names `opencode` (dropping inherited `OPENCODE_SESSION_ID` under other hosts) and sets `overrideSet: true` only when `AGY_CLI_AUTO_COMPACT_OVERRIDE` is non-empty | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| `agentContextBlock` reads OpenCode session peaks using `input + cacheRead` (excluding `cacheWrite` to match live reads) and counts advised, unadvised, and unreadable per chat fingerprint | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| `agentContextBlock` tracks per-fingerprint peaks across multiple Antigravity chats (so an advised chat never hides an unadvised chat) and counts a chat with both an earlier `unreadable` row and a later `advised` row in both `windowCrossedAdvised` and `sizeUnreadable` (Q1) | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| `agentContextBlock` emits `context` with `sizeUnreadable` when `recommend-once` chats are unreadable at close or carry only `tokens: null` calls (`byAgent: {}`), while preserving cross-host fallback when another recorded host has readable calls | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| `agentContextBlock` emits `recommend-once` counts when `AGY_CLI_AUTO_COMPACT_OVERRIDE` is unset and omits them when it is set | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| `closeWorkflow` writes `windowCrossedAdvised`, `windowCrossedUnadvised`, and `sizeUnreadable` into `outcome.context` and logs one `[bkit-workflows]` stderr line for an undelivered `advised` row | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `closeWorkflow` logs an undelivered warning only for unclosed `posted: false` rows and stays silent for any `advised` row closed by a later `delivered` row | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `computeCompactionAdvice` sums `advised`, `unadvised`, and `unreadable` counts across outcome rows and surfaces them in `runFigureLines` | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 5 |
| `computeCompactionAdvice` sets `midStepDecisionNeeded` only when strictly more than 1 in 5 crossing chats went unadvised (`unadvised * 5 > advised + unadvised`) | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 5 |
| `computeCompactionAdvice` restricts the mid-step decision window to the last 20 `recommend-once` runs | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 5 |
| `computeAgentContext` skips unreadable-only `outcome.context` rows whose `byAgent` is empty when incrementing `recorded` | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 5 |
| `renderStatsMarkdown` prints advised, unadvised, and unreadable compaction counts together and omits `### Compaction recommendations` when `runs === 0` | Unit | `.bkit/core/engine/commands/stats.test.ts` | 5 |
| `renderStatsMarkdown` prints the mid-step hook decision flag when `midStepDecisionNeeded` is true | Unit | `.bkit/core/engine/commands/stats.test.ts` | 5 |
| `.bkit/core/.bkit/providers.md` and `.bkit/providers.md` § Context compaction per-surface tables match and parse cleanly via `parseMarkdownTable` | Unit | `.bkit/core/engine/audits/templates/compaction-parity.test.ts` | 6 |
| Every host surface row in `providers.md` § Context compaction agrees with `compactionStateFor(platform, overrideSet)` | Unit | `.bkit/core/engine/audits/templates/compaction-parity.test.ts` | 6 |
| Every key in `COMPACTION_HOST_TABLE` is covered by a row in `providers.md` § Context compaction | Unit | `.bkit/core/engine/audits/templates/compaction-parity.test.ts` | 6 |
