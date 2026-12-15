<!-- bkit:anchor
baseSha: 56696b029f9c22261eba5e8962c64e6049a6e8f6
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Once-Per-Chat Compaction Recommendation and Close-Time Signal Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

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

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

I set one number, `bkit.autoCompactWindow` in `package.json`, or leave the `300000` default, and run upgrade: every bkit subagent file and setup tip that states a compaction window now states my number, and hosts with their own automatic setting use it from there. When a bkit workflow runs in a chat whose host cannot compact at that size but whose size bkit can read (an Antigravity App or Antigravity CLI orchestrator chat without `AGY_CLI_AUTO_COMPACT_OVERRIDE`, or an opencode chat), the next finished step's progress line tells me once to run `/compact` and the workflow keeps going; the same note lands in the issue's progress comment and the status log, attended or not. Where bkit cannot read a chat's size (Cursor, whose local files hold no token count), nothing happens, and `.bkit/core/.bkit/providers.md` § Context compaction says so for that host.

### Success Criteria

Parent design Criterion 1 (setting, rendered frontmatter, tip, drift) was delivered by P-1 (#1239, `33c50001c`). Criteria 1–5 below are verbatim Criteria 2–6 of `docs/plans/202612/1198-use-one-compaction-design.md` covering WS-4, WS-5, WS-6, and WS-7:

1. On a host in the "recommend once" state, the first `bkit steps finish` that finds the chat at or above the window gives exactly one recommendation: one advice status row committed with that step, one sentence on the progress line, and one line in that step's progress comment. If that step posts no comment or its post fails, the line stays pending and the next `steps finish` whose comment is posted carries it. The run continues without a pause. Below the window bkit does nothing. `steps done` and `steps gate` never check. Attended and unattended runs behave the same.
2. In Cursor, bkit adds no automatic `/summarize` and gives no recommendation: the spike showed that no local file holds a Cursor chat's token count and that a `stop` hook's follow-up `/summarize` reaches the model as plain text (`design-spike.md` claims 3 and 4). Criterion 4's documented limitation applies (Grill Q2).
3. An explicit environment variable still wins over the `package.json` value (decision `549-compaction-threshold-is-a-tip-not-shipped`): with `AGY_CLI_AUTO_COMPACT_OVERRIDE` set, bkit gives no recommendation; Claude Code and Codex chats never get one; `CLAUDE_CODE_AUTO_COMPACT_WINDOW` still beats the rendered frontmatter.
4. `.bkit/core/.bkit/providers.md` § Context compaction states for each host which case applies (native setting, recommend once, documented limitation), the size source where one exists, and why; a test fails when that table and the engine's host table disagree, and the same test feeds the engine's lookup each host's observable inputs (`hostChat` platform and the override variable) and checks the state it returns.
5. `bkit workflows close` reports, per run, how many chats were advised, how many crossed the window with no advice, and how many had an unreadable size, and `bkit stats` prints the three counts together.

### Process Sketch

- **WHEN** an Antigravity App, Antigravity CLI (without `AGY_CLI_AUTO_COMPACT_OVERRIDE`), or OpenCode orchestrator chat is at or above `bkit.autoCompactWindow` at `bkit steps finish` **→ THEN** bkit appends one `/compact` recommendation sentence to `progressLine` and the built step comment, commits one `compaction-advice` (`result: "advised"`) row with that step, and the workflow continues without pausing.
- **WHEN** a later `bkit steps finish` runs in the same chat within the same run (still over the window or after compacting and growing again) **→ THEN** bkit emits no second recommendation and writes no second `advised` row.
- **IF** the firing `bkit steps finish` has no `--post` or its comment post fails **→ THEN** the `advised` row records `posted: false`, the next posted `steps finish` carries the sentence in its comment and writes a `delivered` row (without repeating `progressLine`), and if still undelivered at `bkit workflows close`, close writes one `[bkit-workflows]` stderr line naming the step and chat fingerprint.
- **IF** `BKIT_COMPACTION_ADVICE=off`, the repo has a paused rebase, `hostChat` names no chat, or the host is `native` (Claude Code, Codex, Antigravity CLI with `AGY_CLI_AUTO_COMPACT_OVERRIDE`) or `limitation` (Cursor, subagents, workers) **→ THEN** `bkit steps finish` writes no row and appends no sentence; `steps done` and `steps gate` never check.
- **IF** the transcript or OpenCode database is missing, unparseable, lacks numeric token fields, or ends with a record larger than 256 KiB **→ THEN** `steps finish` leaves its exit code and commit unchanged, writes one `[bkit-steps]` stderr line and one `unreadable` status row per chat per run with the named reason, and `workflows close` counts the chat in `sizeUnreadable`.
- **IF** an unexpected error is thrown inside the compaction advice check **→ THEN** the fail-open wrapper catches it, logs one `[bkit-steps]` stderr line, and leaves the step verb's result, exit code, and commit unchanged.
- **WHEN** `bkit workflows close` finishes a run on a `recommend-once` host **→ THEN** it evaluates each named chat fingerprint's peak against `bkit.autoCompactWindow`, writes `windowCrossedAdvised`, `windowCrossedUnadvised`, and `sizeUnreadable` to `outcome.context`, and `bkit stats` prints all three counts together and flags the mid-step hook question when `windowCrossedUnadvised` exceeds one in five crossing chats across the last 20 `recommend-once` runs.

### Concrete Example

**Setup:** A maintainer runs `/bkit-plan` in an Antigravity App orchestrator chat (`ANTIGRAVITY_CONVERSATION_ID=conv-42`, `ANTIGRAVITY_APP_DATA_DIR=<dir>`, `AGY_CLI_AUTO_COMPACT_OVERRIDE` unset) in a repository whose `package.json` sets `bkit.autoCompactWindow` to `300000` (default). The chat's `transcript.jsonl` records a latest `PLANNER_RESPONSE` with `input_tokens: 12480` and `cache_read_tokens: 300000` (total `312,480`).

**Steps:**

1. Orchestrator runs `bkit steps finish --workflow=plan --step=plan-review --number=4 --title="Plan review" --post ...` → `prepareCompactionAdvice` reads the 256 KiB tail of `transcript.jsonl` (`312,480 >= 300,000`), appends `Step 4: context was 312,480 tokens, over the 300,000-token window. If you are present, run /compact in this chat; the workflow carries on.` to the built step comment, posts it to the issue, appends a `compaction-advice` row (`result: "advised"`, `size: 312480`, `window: 300000`, `posted: true`) before `writeStepRow` so the step commit carries it, and appends the same sentence to `progressLine`.
2. Orchestrator continues to Step 5 and runs `bkit steps finish` in the same chat (now at `340,000` tokens) → `prepareCompactionAdvice` sees the existing `advised` row with `posted: true` for this chat fingerprint and returns nothing; Step 5's comment, `progressLine`, and status log contain no second recommendation.
3. Orchestrator finishes the run and runs `bkit workflows close` → close records `outcome.context` with `host: "antigravity"`, `windowCrossedAdvised: 1`, `windowCrossedUnadvised: 0`, `sizeUnreadable: 0`, and `bkit stats` prints `Advised: 1`, `Unadvised: 0`, `Unreadable: 0`.

**Outcome:** The maintainer sees one `/compact` recommendation on Step 4's progress line and tracker comment without pausing the run, gets no repeated nag on later steps, and `bkit stats` tracks advised, unadvised, and unreadable chats across runs.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A chat already past the window at its first check gets one recommendation, not one per step; ignoring it does not bring it back within the run. | Only the first `steps finish` at or above `window` writes `result: "advised"` and appends to `progressLine`; later steps see the existing `advised` row for that chat fingerprint in the active run and do nothing (no re-arm, decision `1198-compaction-advice-once-per-chat-per-run`). |
| A chat that crosses the window in the middle of a long step (a build group's execute step) is caught only at the next `steps finish`. `bkit workflows close` compares each named chat's peak with the window and counts a crossing that got no recommendation, so the gap is visible in `bkit stats`. | Close tracks the peak per chat fingerprint; any `recommend-once` chat whose peak reached `window` without an `advised` row increments `windowCrossedUnadvised`. When `unadvised * 5 > advised + unadvised` across the last 20 `recommend-once` runs, `bkit stats` flags the mid-step hook question for an owner decision. |
| Parallel workers and runs: each check measures only the chat whose shell ran the step verb (`hostChat`). Antigravity subagents and swarm workers never run step verbs, so they get no recommendation (documented limitation). | `compactionStateFor` evaluates only the calling shell's `hostChat`; workers are documented as `limitation` in `.bkit/core/.bkit/providers.md` § Context compaction. |
| The size source is missing, unparseable, carries no token fields, or its last record is larger than the 256 KiB read budget → "unreadable": the step verb's result is unchanged and the run never fails, the engine writes one `[bkit-steps]` stderr line and one unreadable status row per chat per run with the reason (`missing`, `unparseable`, `no-tokens`, `oversize-record`), and close counts the chat as unreadable. | Live readers return `{ ok: false, reason }` (never `0` for missing fields); `steps finish` logs `[bkit-steps] compaction advice: size unreadable for <platform> chat <fingerprint> (<reason>)` and appends one `result: "unreadable"` row per chat per run; `workflows close` increments `sizeUnreadable` and still emits `outcome.context` (with `byAgent: {}` if no model calls were readable). |
| The step that fires posts no comment, or its post fails → the advice row records the line as not delivered, and the next `steps finish` whose comment is posted carries it. If the run closes with the line still undelivered, close writes one `[bkit-workflows]` stderr line naming it. | `advised` row stores `posted: false`; the next `steps finish` with a comment carries the sentence in its comment (without repeating `progressLine`) and writes `result: "delivered"` only when `tracker.done === true`. At close, any `advised` row with `posted: false` and no later `delivered` row emits `[bkit-workflows] compaction advice: undelivered recommendation from step <step> for chat <fingerprint>`. |
| The rebase of the run's repo is paused (its git dir holds `rebase-merge` or `rebase-apply`) → the check writes no row and returns no line, so `git rebase --continue` finds no unstaged change in the tracked `status.jsonl`. | `prepareCompactionAdvice` checks `rebasePaused(cwd)` before reading or writing anything and returns `null`. |
| An opencode reading is the last completed model call, one call behind the call in flight (`design-spike.md` claim 9). | `readOpencodeContextSize` reads the latest `assistant` row in `session_message` (ordered `seq desc`) carrying numeric `tokens.input`; documented in `providers.md`. |
| A host launched from a Claude Code shell inherits `CLAUDE_CODE_SESSION_ID`, so `hostChat` names it `claude-code` and the check skips it as native (`design-spike.md` § Design Impact). The limitation is documented in `providers.md`. | `compactionStateFor("claude-code", ...)` returns `"native"`; documented in `providers.md` § Context compaction. |
| An invalid `bkit.autoCompactWindow` (not an integer, outside 100,000-1,000,000) → the default `300000` is used and an advisory names the bad value, the key path and the default in force; install and runs never fail on it. | Already enforced by `readBkitConfig` (P-1 #1239, `33c50001c`); `compaction-advice.ts` and `workflows.ts` read `readBkitConfig(cwd).autoCompactWindow` and never re-parse `package.json`. |
| Where the host's own automatic setting is active (Claude Code, Codex, Antigravity CLI with its override set), bkit adds no recommendation. | `compactionStateFor` returns `"native"` for `claude-code`, `codex`, and `antigravity` with non-empty `AGY_CLI_AUTO_COMPACT_OVERRIDE`, so `steps finish` returns `null` and close omits `recommend-once` counts for `native` chats. |
| Invalid or path-traversal chat id (e.g. `../etc`, spaces, empty) in env vars | Rejected by `SESSION_ID` (`^[0-9A-Za-z][0-9A-Za-z_-]*$`) before any file path or SQLite query is constructed; readers return `{ ok: false, reason: "missing" }` and never touch the filesystem. |
| Negative, non-finite, or overflowing token fields in transcript or SQLite row | Shared token parsers reject negative, `NaN`, `Infinity`, or non-safe-integer sums as `no-tokens` (never `0` or `Infinity`). |
| Unexpected throw inside compaction advice (I/O error, corrupt status log, callback error) | Fail-open wrapper in `compaction-advice.ts` catches any throw, logs `[bkit-steps] compaction advice error (fail-open): <message>`, and leaves `steps finish` exit code, comment, and commit intact. |
| `BKIT_COMPACTION_ADVICE=off` kill switch vs any other value or unset | `"off"` disables the check completely; any other value (e.g. `""`, `"on"`, `"1"`) or unset leaves the check active. |
| Manual `bkit status row --type=compaction-advice` attempt | Refused because `"compaction-advice"` is registered in `ENGINE_ROW_TYPES` in `.bkit/core/engine/ledgers/status.ts`, and `.bkit/core/engine/commands/workflow/status.ts` emits a refusal naming `steps finish` as the owning verb. |
| Multiple chats in one run (e.g. resumed run across two Antigravity chats where chat A was advised and chat B crossed unadvised) | Per-fingerprint tracking in `workflows close` records `windowCrossedAdvised: 1`, `windowCrossedUnadvised: 1`; advising chat A never masks chat B's crossing. |
| `steps done` or `steps gate` invoked on a `recommend-once` host above the window | Neither verb calls `compaction-advice.ts`; no advice sentence or `compaction-advice` row is produced. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Antigravity live tail reader reads the last `PLANNER_RESPONSE` (`input_tokens + cache_read_tokens`) inside a 256 KiB tail budget on files larger than 256 KiB | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| Antigravity live tail reader returns `missing`, `unparseable`, `no-tokens` (including `< 256 KiB` valid JSONL without `PLANNER_RESPONSE`), `oversize-record`, and rejects invalid `SESSION_ID` values without returning `0` | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| `agyTranscriptRecords` and `opencodeRecords` share token validation, preserve `model`/`effort` and absent `cacheRead: null`, and reject negative, non-finite, or missing token fields as `tokens: null` | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| OpenCode live SQLite reader opens `opencode.db` read-only and returns `input + cache.read` from the latest completed assistant `session_message` row carrying numeric `tokens.input` (skipping a newer tokenless aborted/tool-only row) | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| OpenCode live SQLite reader returns `missing`, `unparseable`, `no-tokens`, and rejects invalid `SESSION_ID` values | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| `listOpencode` honours `ListOptions.opencodeDb` override for isolated test fixtures | Unit | `.bkit/core/engine/shared/chats.test.ts` | 1 |
| `bkit status row --type=compaction-advice` refuses manual writes via `ENGINE_ROW_TYPES` and names `steps finish` in the error message | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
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
| finalizeCompactionAdvice stamps statusTimestamp so runStatusRows keeps same-second advice rows | Unit | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` | 8 |
| agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| agentContextBlock classifies an Antigravity db chat with tokenless gen_metadata as sizeUnreadable instead of peak 0 | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 10 |
| readOpencodeContextSize returns unparseable instead of throwing when session_message schema lacks expected columns | Unit | `.bkit/core/engine/shared/chats.test.ts` | 11 |
| steps finish reads bkit.autoCompactWindow from repo root when invoked from a subdirectory | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 12 |
| agentContextBlock preserves unreadable recommend-once fallback block when closing Claude Code chat has no subagents | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 13 |
| agentContextBlock lists compaction-advice sessions omitted from chats and counts recovered mid-step crossings | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 14 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

No breaking changes — all new status rows, telemetry fields, stderr lines, and environment variables are strictly additive, and legacy `status.jsonl` / `.bkit/stats.jsonl` rows remain valid.

**Proposed Names & Contracts (for owner review):**

<!-- prettier-ignore -->
| Surface | Proposed name | Contract |
| --- | --- | --- |
| New engine module | `.bkit/core/engine/commands/workflow/compaction-advice.ts` | Leaf helper module strictly below `run-facts.ts` and `steps.ts` (registered in `HELPER_SOURCES` in `commands/conventions.test.ts`); exports `COMPACTION_HOST_TABLE`, `compactionStateFor`, `formatCompactionSentence`, `prepareCompactionAdvice`, `finalizeCompactionAdvice`. |
| New audit test | `.bkit/core/engine/audits/templates/compaction-parity.test.ts` | Guards core + mirror `.bkit/providers.md` § Context compaction (`### Per-surface compaction behaviour`) against `COMPACTION_HOST_TABLE` / `compactionStateFor`. |
| New `status.jsonl` row type | `compaction-advice` (engine-only, in `ENGINE_ROW_TYPES` with `commands/workflow/status.ts` naming `steps finish`, and in both `MARK_ROWS` copies) | Fields: `type`, `workflow`, `at`, `step`, `stepLabel?` (preserved step label on `advised` for carried comments), `platform`, `session` (fingerprint), `result` (`advised` \| `delivered` \| `unreadable`), `size` (int, on `advised`), `window` (int, on `advised`), `posted` (boolean, on `advised`), `reason` (`missing` \| `unparseable` \| `no-tokens` \| `oversize-record`, on `unreadable`). Does not collide with #1193 reserved prefixes (`directed-`, `owner-`, `manager-`, `manage-`); aligns `step`, `reason`, `platform`, `session` with #1193 and `session` rows. |
| Extended `outcome.context` fields | `host` adds `"opencode"`; optional non-negative ints `windowCrossedAdvised`, `windowCrossedUnadvised`, `sizeUnreadable` | Additive optional fields on `ContextBlock` in `.bkit/core/engine/ledgers/telemetry.ts`; legacy rows without them stay valid. |
| New kill-switch env var | `BKIT_COMPACTION_ADVICE=off` | Disables compaction advice checks in `steps finish`; any other value or unset leaves it enabled (mirrors `BKIT_ENGINE_JOURNAL=off`). |
| New stderr grep patterns | `[bkit-steps] compaction advice: size unreadable for <platform> chat <fingerprint> (<reason>)`; `[bkit-steps] compaction advice error (fail-open): <message>`; `[bkit-workflows] compaction advice: undelivered recommendation from step <step> for chat <fingerprint>` | Documented in `docs/observability.md` § Log Format; carries fingerprints and reason codes only, never raw transcript text. |
| New `bkit stats` section | `### Compaction recommendations` | Prints `Runs`, `Advised`, `Unadvised`, `Unreadable` together, plus the mid-step hook decision flag when `unadvised > 1/5` of crossing chats over the last 20 `recommend-once` runs. |

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** Antigravity App and Antigravity CLI export `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` to `run_command` subprocesses and write `PLANNER_RESPONSE` JSONL lines carrying `input_tokens` and `cache_read_tokens` to `<ANTIGRAVITY_APP_DATA_DIR>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` → if Antigravity changes the env var, path, or token field names, live checks will either skip (no chat named) or emit `unreadable` rows and `[bkit-steps]` stderr lines, surfacing in `sizeUnreadable` at close.
- **Assumption:** OpenCode exports `OPENCODE_SESSION_ID` to shell subprocesses and stores completed assistant turns with `tokens.input` and `tokens.cache.read` in `~/.local/share/opencode/opencode.db` (`session_v2` and `session_message` tables), and its TUI accepts `/compact` (alias `/summarize`, verified from OpenCode TUI docs and installed `opencode v2.1.4`) → if OpenCode changes its database schema or removes `/compact`, live checks will report `unreadable` or suggest the wrong slash command until updated.
- **Assumption:** No workflow or prompt file under `.bkit/core/workflows/*.md` or `.bkit/core/prompts/*.md` is edited by this plan (recommendation delivery rides the existing `progressLine` and step comment output of `bkit steps finish`), so the word-neutral instruction ceiling (`1180-word-neutral-instruction-budget`, `scripts/gate/bkit-text-ceiling.json`) stays at 0 word delta → if an unexpected workflow prose edit is introduced during build, `agent-text-ceiling.test.ts` will fail.
- **Q1 — Counting a chat that was unreadable on an earlier step and later advised:** If a chat temporarily fails to report its context size on an earlier step and then succeeds and triggers a compaction recommendation on a later step of the same run, should the end-of-run summary count that chat as both advised and unreadable, or only as advised? (Telemetry fields: `windowCrossedAdvised` and `sizeUnreadable` in `outcome.context`, written by `bkit workflows close` and reported by `bkit stats`.) → Owner resolves at Gate 1 confirmation.
  - A) Count the chat in both totals (`windowCrossedAdvised` and `sizeUnreadable`) — keeps intermittent size-reader failures visible in reports so upstream format changes are never masked, while advised and unadvised crossings stay mutually exclusive; the trade-off is that the three totals can sum to more than the number of distinct chats when one chat recovers mid-run.
  - B) Count the chat only as advised (`windowCrossedAdvised` overrides `sizeUnreadable`) — keeps all three totals mutually exclusive so they never exceed the distinct chat count, at the cost of hiding transient size-reader failures whenever a later step succeeds.
  - Recommended: A) Count the chat in both totals (`windowCrossedAdvised` and `sizeUnreadable`) — Step 6 (goal **Fewer tokens**) and the design's silent-reader-failure mitigation (premortem C2) prioritize exposing intermittent reader breakages rather than hiding them.
  - Default if unanswered: the plan assumes A.
- **Q2 — Posting the `#690` host-compaction recheck comment (WS-7, Grill Q6):** The design requires posting the per-host lookup table, spike results, and open Cursor IDE and Antigravity IDE (pre-2.0) probe list onto issue `#690`, but the code-writing build subagent has no GitHub comment tool (only the workflow orchestrator or the owner can post comments to another issue). Should the final build task draft the exact comment text in a run artifact so the workflow orchestrator posts it automatically before closing the run, or should the owner post it manually after merge? (Artifact path if A: `docs/plans/202612/logs/1240-chat-compaction-recommendation/690-recheck-comment.md`.) → Owner resolves at Gate 1 confirmation.
  - A) Draft the `#690` recheck comment in the final build task so the workflow orchestrator posts it before closing the run — completes the full WS-7 design requirement automatically within the run without relying on an advisory post-merge checklist; the trade-off is adding one drafted log artifact and one cross-issue comment call during close.
  - B) Leave posting the `#690` recheck comment as a manual post-merge step for the owner and record that build-boundary exclusion in `Out of Scope` — keeps the build and ship runs strictly scoped to `#1240` with no cross-issue write, at the risk of the recheck update being skipped because manual verification is advisory only.
  - Recommended: A) Draft the `#690` recheck comment in the final build task so the workflow orchestrator posts it before closing the run — Step 6 (goal **Runs finish unattended**) and **Finish over deferrals** keep in-scope design work complete inside the workflow run instead of parking it in an optional checklist.
  - Default if unanswered: the plan assumes A.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest alternative (taken, settled by source design `docs/plans/202612/1198-use-one-compaction-design.md` and owner decision `1198-compaction-advice-at-steps-finish-only`):** Run the compaction check only inside `bkit steps finish` (no host hooks, no mid-step tool-call interception, no automatic `/summarize` trigger, no re-arm after compaction, no subagent/swarm worker handling), pair it with close-time per-chat counts (`windowCrossedAdvised`, `windowCrossedUnadvised`, `sizeUnreadable`) and a `bkit stats` flag (`> 1/5` unadvised over the last 20 `recommend-once` runs) to decide later with data whether mid-step hooks are warranted. What it leaves out: mid-step crossings inside a single long step (caught at the next `steps finish` and counted at close), second recommendations if a compacted chat regrows past the window in the same run, subagent/worker recommendations, and Cursor automation. What it gives up: immediate mid-step warning on a long execute step. **Plan takes this smallest approach** (Decision order Step 2: `1198-compaction-advice-at-steps-finish-only`, `1198-compaction-advice-once-per-chat-per-run`, `1198-antigravity-workers-compaction-out-of-scope`, `1198-cursor-compaction-documented-limitation`).
- **Live readers in `.bkit/core/engine/shared/chats.ts` vs `.bkit/core/engine/commands/workflow/run-facts.ts`:** The parent design sketched live readers in `run-facts.ts` when `plannerCalls` still lived there; since then, all Antigravity (`agyTranscriptRecords`, `transcriptFile`, `AGY_ROOTS`) and OpenCode (`opencodeRecords`, `withDbSync`, `opencode.db`) reading moved into `shared/chats.ts`. Placing the shared token parsers and live size readers in `shared/chats.ts` keeps one home per host format, reuses WAL-safe copy-on-write SQLite opening, and avoids `run-facts.ts`'s module-init cycle in reader tests (Decision order Step 5, `1240-live-context-readers-in-shared-chats`).
- **Mid-step host hooks (rejected for now, deferred under `1198-compaction-advice-mid-step-hooks`):** Measuring context size in Antigravity `PreToolUse` hooks would cost one extra full-context deny-once request (~300k tokens) per first crossing, duplicate transcript parsing in plain hook JS, and split state across OS temp and `status.jsonl` (Decision order Step 2: `1198-compaction-advice-at-steps-finish-only`; Step 6, goal **Fewer tokens**). Revisit only when `bkit stats` raises the `> 1/5` unadvised flag across 20 `recommend-once` runs.
- **Prompt instruction asking the orchestrator to check size (rejected):** Relies on model compliance instead of deterministic engine checks (Decision order Step 6, goals **Checks over instructions** and **Engine over agents**).
- **Automatic OpenCode `/summarize` via plugin SDK or Cursor `stop`-hook follow-up (rejected):** OpenCode auto-summarize departs from Grill Q3 and `549-compaction-threshold-is-a-tip-not-shipped` (Decision order Step 1); Cursor's `stop` follow-up reaches the model as plain text with no `preCompact` and no local token count exists (Decision order Step 2: `1198-cursor-compaction-documented-limitation`).

## Out of Scope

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

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Mid-step hook compaction checks on Antigravity / OpenCode | `docs/deferrals.jsonl` (`1198-compaction-advice-mid-step-hooks`) | Tasks 2, 4, 5 (`compaction-advice.ts`, `run-facts.ts`, `analysis.ts`) | Keep deferred per `1198-compaction-advice-at-steps-finish-only`; revisit only when `bkit stats` triggers the `> 1/5` unadvised flag. |
| Antigravity subagent / swarm worker child conversation discovery and compaction | `#1046`, `docs/deferrals.jsonl` (`1198-compaction-advice-antigravity-workers`) | Tasks 1, 4, 6 (`shared/chats.ts`, `run-facts.ts`, `providers.md`) | Keep deferred per `1198-antigravity-workers-compaction-out-of-scope` and `1122-antigravity-telemetry-orchestrator-comparable`. |
| Recheck Cursor IDE live context size and redirected Cursor hooks docs | `#690`, `docs/deferrals.jsonl` (`1198-cursor-live-context-size-source`, `1198-cursor-docs-moved-to-grok-build`) | Task 6 (`.bkit/core/.bkit/providers.md` § Context compaction) | Keep deferred to `#690`; post the spike results and IDE probe checklist on `#690` per Q2. |
| Investigate `#1132` remaining Antigravity auto-compaction settings | `#1132` | `.bkit/core/.bkit/providers.md` § Context compaction | Keep separate; P-1 (#1239) and P-2 (#1240) address the CLI override tip and App/CLI live recommendation. |
| Pager, hosted dashboard, or log drain for compaction-advice signals | `docs/deferrals.jsonl` (`1198-compaction-signals-pager-dashboard`) | Tasks 3, 5 (`docs/observability.md`, `stats.ts`) | Keep deferred per `docs/observability.md` § Scope. |
| Sanitize newlines in harvest `runRows` and guard nullish rows in `writableRows` | `docs/deferrals.jsonl` (`1102-ledgers-summaries-good-challenge-low-scripts-harvest-bkit-harvest-mjs-1752`) | Task 2 (`scripts/harvest/bkit-harvest.mjs` touched for `MARK_ROWS` parity) | Keep deferred (unrelated harvest defect). |
| Record per-workflow OpenCode run cost in `stats.jsonl` | `#526`, `docs/deferrals.jsonl` (`836-run-cost`) | Tasks 1, 4 (OpenCode session reading) | Keep deferred to `#526`. |
| Record automatic local dev sync outcome telemetry on `outcome` rows and `bkit stats` | `docs/deferrals.jsonl` (`849-local-dev-sync-outcome-telemetry`) | Tasks 4, 5 (`workflows.ts`, `stats.ts`) | Keep deferred (unrelated telemetry scope). |

## Security & Privacy

- [ ] **New API Route** — Not applicable (CLI process only, no HTTP routes).
- [ ] **New DB Table/Column** — Not applicable (bkit owns no database; reads host SQLite `opencode.db` read-only via temporary copy).
- [ ] **Role-Gated Mutation** — Not applicable (local OS user / workflow engine; `compaction-advice` status row is registered in `ENGINE_ROW_TYPES` so `bkit status row` refuses manual writes).
- [x] **User Input** — Chat IDs from environment variables (`ANTIGRAVITY_CONVERSATION_ID`, `OPENCODE_SESSION_ID`) are validated against `SESSION_ID` (`^[0-9A-Za-z][0-9A-Za-z_-]*$`) before constructing any filesystem path or parameterized SQLite query; `outcome.context` counts are validated in `telemetry.ts` as finite non-negative integers; untrusted transcript and SQLite payloads are parsed with bounded reads (256 KiB tail budget) and only numbers or closed-enum reasons ever leave the readers (`docs/security.md` § Input validation, § Untrusted Content & Prompt Injection).
- [x] **PII** — `compaction-advice` rows, `[bkit-steps]` / `[bkit-workflows]` stderr lines, and `outcome.context` store only `chatFingerprint(platform, id)` (opaque hash), numeric token counts, and closed-enum reasons — never raw conversation IDs, local file paths, or transcript/prompt text (`docs/security.md` § PII).
- [ ] **Redirect URL** — Not applicable (no redirect URLs).
- [ ] **Webhook** — Not applicable (no webhooks).
- [x] **New Secret/Env Var** — `BKIT_COMPACTION_ADVICE=off` is a non-secret operational kill switch (not a credential); documented in `docs/observability.md` beside `BKIT_ENGINE_JOURNAL=off` and stripped in `vitest.setup.ts`. No new secrets added.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** No new packages added; `node:sqlite` (`DatabaseSync`) is built into the pinned Node.js runtime (`v24.22.0`, `package.json` engine `>=24`). `package.json` and `pnpm-lock.yaml` are in sync.
- [x] **Dependency Versions:** Checked via `pnpm bkit:deps:outdated` and toolchain probe (`node v24.22.0`, `pnpm 10.34.9`, `git 2.56.0`, `opencode v2.1.4`). Outdated packages reported by `pnpm outdated`: `@vitest/coverage-v8` 5.1.0→5.1.2, `vitest` 5.1.0→5.1.2, `oxlint` 1.92.0→1.97.0, `oxlint-tsgolint` 7.0.2006→7.0.2009, `lint-staged` 17.6.0→17.7.0, `prettier` 3.9.10→3.10.2, `@types/node` 24.19.2→26.6.11, `cross-spawn` 7.1.2→8.0.0, `vite` 6.4.5→8.4.1 (held at `^6` per `bkit-repo-holds-vite-major`); none blocks this build.
- [x] **Existing-Solution Search (reuse over duplicate):** In-repo text/symbol searches, `docs/capabilities.md`, and Node.js built-ins (`node:sqlite`, `node:fs`) recorded in `Reuse Inventory` below.
- [x] **User Context:** Access to all required source files, ledgers, design doc, and local `opencode v2.1.4` confirmed. OpenCode's `/compact` slash command (alias `/summarize`) confirmed. Remaining choices recorded in `Open Questions & Assumptions` (`Q1`, `Q2`). Note on external search coverage: `plan-related-issues.md` reported `Search unavailable.`, so open issues outside those named in the design and plan could not be independently cross-checked.
- [x] **Project Context:** Queried active `docs/decisions.jsonl`, `docs/knowledge.jsonl`, `docs/deferrals.jsonl`, and `docs/failures.jsonl` (note: `related-failures.md` was truncated to 2 of 5 lines; 3 lines unread); honoured all named decisions (`1198-compaction-advice-at-steps-finish-only`, `1198-release-agents-out-of-scope`, `1198-compaction-tip-flags-mismatch`, `1193-directed-status-rows`, `1180-word-neutral-instruction-budget`, `489-no-code-without-a-production-caller`, `1198-compaction-advice-once-per-chat-per-run`, `1198-antigravity-workers-compaction-out-of-scope`, `1198-cursor-compaction-documented-limitation`, `467-centralise-workflows`) and knowledge gotchas (`plan-test-first-gt-separator-splits-as-junit-suite-path`, `a-plan-line-reads-an-escaped-backtick-inside-a-code-span-not-a-double-backtick-span`, `close-reads-every-host-chat-under-home-isolate-home-in-tests`, `mark-rows-copies-must-stay-in-parity`, `workflow-ledgers-importing-tests-closes-a-steps-cycle`, `bkit-generate-graph-refresh-reads-index-not-worktree`, `kn-7-dist-staleness-pnpm-build-must-run-before-push-for-bk`, `macos-first-exec-of-a-fresh-script-takes-about-300-ms`, `harvest-script-imports-shared-chats-exports-outside-vitest`). Deferral `1122-support-antigravity-jsonl-challenge-low-bkit-core-engine-commands-workflow-run-facts-ts-430` is addressed in scope by Task 1's shared `parseAntigravityPlannerTokens` and can be closed at ship deferred-sweep.
- [x] **Project Documents:** Assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`, `docs/data-schema.md`, `docs/observability.md`, `docs/capabilities.md`, `.bkit/core/.bkit/providers.md`, and `.bkit/core/.bkit/jsonl.md` through `.agents/docs.md`; recorded in `Documentation Consultation`.
- [x] **Prerequisite Plans:** P-1 (#1239 — WS-1, WS-2, WS-3) already landed at `33c50001c`; #1193 (directed status rows reference) already landed at `b49b9400d`. No unfinished prerequisite plans remain.

### Conditional

- [x] **Secrets & Env Vars:** No new secrets or credentials; one new non-secret kill-switch env var (`BKIT_COMPACTION_ADVICE=off`), documented beside `BKIT_ENGINE_JOURNAL=off` in `docs/observability.md` and stripped in `vitest.setup.ts`.
- [x] **Schema State:** Confirmed against `docs/data-schema.md` and `.bkit/core/.bkit/jsonl.md` — bkit has no SQL database; checkout JSONL records (`status.jsonl` and `.bkit/stats.jsonl`) gain additive `compaction-advice` status row and additive optional `outcome.context` fields (`windowCrossedAdvised`, `windowCrossedUnadvised`, `sizeUnreadable`, `host: "opencode"`).
- [x] **Architecture & UI:** Checked against `docs/architecture.md` (new `compaction-advice.ts` under `.bkit/core/engine/commands/workflow/` follows § File placement; no UI changes, so `docs/design.md` does not apply).
- [x] **Observability:** Checked against `docs/observability.md` — live stderr uses `[bkit-steps]`, close stderr uses `[bkit-workflows]`, fail-open wrapper ensures observability never blocks business logic, and `BKIT_COMPACTION_ADVICE=off` matches `BKIT_ENGINE_JOURNAL=off`.
- [ ] **Deployments & Setup:** Not applicable — no CI workflow, release path, or local-setup changes.
- [ ] **Notifications:** Not applicable — bkit has no alert/toast UI; recommendations ride `steps finish` `progressLine` and tracker progress comments.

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
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § Tracker reporting boundary, § File placement | covered | None. New `.bkit/core/engine/commands/workflow/compaction-advice.ts` fits § File placement (`commands/` by responsibility) and avoids the `steps.ts` ↔ `workflows.ts` import cycle. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. Uses existing Node.js `node:sqlite`, `node:fs`, TypeScript, Vitest, and `dist/` build conventions. |
| security | `docs/security.md` | yes | `docs/security.md` § Input validation, § Untrusted Content & Prompt Injection, § PII | covered | None. Chat IDs are validated against `SESSION_ID` before path/SQL construction; only numbers, enums, and session fingerprints leave readers (no raw transcript text in status rows, comments, or stderr). |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Where tests live, § Test data, § Running locally | covered | None. Unit tests (`*.test.ts`) cover all readers, advice logic, close counts, stats reporting, and core+mirror `providers.md` parity; `vitest.setup.ts` isolates env vars and tests isolate `HOME`. |
| data-schema | `docs/data-schema.md` | yes | `docs/data-schema.md` § Checkout records; `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields | covered | Update both docs in Tasks 3 and 5 for the `compaction-advice` status row and additive `outcome.context` fields (`host: "opencode"`, `windowCrossedAdvised`, `windowCrossedUnadvised`, `sizeUnreadable`). |
| observability | `docs/observability.md` | yes | `docs/observability.md` § Signals, § Log Format, § `[bkit-telemetry]` prefix, § `[bkit-stats]` prefix | covered | Update in Tasks 3 and 5 with the `compaction-advice` signal, three close counts, `[bkit-steps]` unreadable/fail-open patterns, `[bkit-workflows]` undelivered pattern, and `BKIT_COMPACTION_ADVICE=off`. |
| providers | `.bkit/core/.bkit/providers.md` | yes | `.bkit/core/.bkit/providers.md` § Context compaction, § Hooks, § Supported hosts | covered | Update § Context compaction in Task 6 with a `### Per-surface compaction behaviour` table and verification results, guarded by a core+mirror parity test. |
| workflows | `.bkit/core/.bkit/workflows.md` | yes | `.bkit/core/.bkit/workflows.md` § `status.jsonl` Event types | covered | Add `compaction-advice` row to § `status.jsonl` Event types in Task 3 and mirror to `.bkit/workflows.md` in Task 6 (outside `.bkit/core/workflows/*.md`, so 0 word delta on `agent-text-ceiling.test.ts`). |
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register, § Architecture — modules | covered | Refresh working-tree graph via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` in Task 6 after adding `compaction-advice.ts` (including `DETAILS.md` if updated by `register`). |
| design | `docs/design.md` | no — CLI/engine only, no UI changes | none | none | None. |
| deployments | `docs/deployments.md` | no — no CI, release, or branch-protection changes | none | none | None. |
| setup | `docs/setup.md` | no — no local developer setup or prerequisite changes | none | none | None. |
| noise | `docs/noise.md` | no — no intentional signal downgrades or muted alerts | none | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit owns no SQL database or database migrations (`docs/data-schema.md` § Overview). Persistent workflow and telemetry state lives in append-only checkout JSONL files (`docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` and `.bkit/stats.jsonl`) plus read-only inspection of host-owned chat files (`transcript.jsonl` and `~/.local/share/opencode/opencode.db`). All schema additions are strictly additive and backwards-compatible with existing rows.

### Data Schema Usage

- **Input (Read):**
  - `package.json` → `bkit.autoCompactWindow` (via `readBkitConfig` in `.bkit/core/engine/shared/settings.ts`, default `300000`).
  - `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` → `workflow-started`, `session` (`platform`, `session` fingerprint), and `compaction-advice` (`result`, `posted`, `step`, `session`, `size`, `window`, `reason`) rows.
  - `.bkit/stats.jsonl` → `outcome` rows (specifically `context.host`, `context.byAgent`, `context.windowCrossedAdvised`, `context.windowCrossedUnadvised`, `context.sizeUnreadable`).
  - Host-owned read-only sources (never written by bkit): `<ANTIGRAVITY_APP_DATA_DIR>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` `input_tokens`, `cache_read_tokens`) and `~/.local/share/opencode/opencode.db` (`session_v2`, `session_message` `tokens.input`, `tokens.cache.read`).
- **Output (Write):**
  - `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` → `compaction-advice` engine-only moment rows appended in `bkit steps finish` before `writeStepRow`.
  - `.bkit/stats.jsonl` → `outcome` rows written by `bkit workflows close` carrying the extended `context` block.
  - `.bkit/stats.md` → regenerated by `bkit stats` with the `### Compaction recommendations` table and optional mid-step decision flag.

### Data Schema Changes

- **ADD (`status.jsonl` moment row, engine-only):** `type: "compaction-advice"` (registered in `ENGINE_ROW_TYPES` in `.bkit/core/engine/ledgers/status.ts` with `.bkit/core/engine/commands/workflow/status.ts` naming `steps finish`, and added as the JSON string literal `"compaction-advice"` to both `MARK_ROWS` sets in `.bkit/core/engine/commands/workflow/run-facts.ts` and `scripts/harvest/bkit-harvest.mjs`). Fields: `type: "compaction-advice"`, `workflow: string`, `at: string` (ISO timestamp), `step: string`, `stepLabel?: string` (preserved step label on `advised` so carried comments match the original `progressLine`), `platform: Platform`, `session: string` (chat fingerprint from `chatFingerprint`), `result: "advised" | "delivered" | "unreadable"`, plus `size: number` (non-negative integer), `window: number` (integer), `posted: boolean` on `advised`, and `reason: "missing" | "unparseable" | "no-tokens" | "oversize-record"` on `unreadable`. Carries numbers, enums, and fingerprints only — never raw transcript text (`docs/security.md` § Untrusted Content & Prompt Injection, § PII).
- **MODIFY (`.bkit/stats.jsonl` `outcome.context`):** Widen `context.host` union from `"claude-code" | "antigravity"` to `"claude-code" | "antigravity" | "opencode"`.
- **ADD (`.bkit/stats.jsonl` `outcome.context` optional fields):** `windowCrossedAdvised?: number`, `windowCrossedUnadvised?: number`, `sizeUnreadable?: number` (non-negative integers, counted per chat fingerprint on `recommend-once` hosts; validated in `telemetry.ts`; omitted on older rows and non-`recommend-once` runs so legacy rows stay valid).

## Reuse Inventory

Already-landed capabilities reused as-is (`readBkitConfig(cwd).autoCompactWindow` in `.bkit/core/engine/shared/settings.ts` from P-1 #1239 and `hostChat` / `HOST_CHAT_VARS` in `.bkit/core/engine/commands/workflow/run-facts.ts`) are listed in `Context` and require no edits.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Antigravity & OpenCode live context-size readers + shared token parsers | `.bkit/core/engine/shared/chats.ts` | `git grep -n -e PLANNER_RESPONSE -e session_message -e withDbSync -e transcriptFile -- .bkit/core/engine/shared/chats.ts`; `docs/capabilities.md`; Node.js `node:sqlite` / `node:fs` built-ins | `.bkit/core/engine/shared/chats.ts` — owns `agyTranscriptRecords`, `opencodeRecords`, `withDbSync` (WAL-safe copy-on-write `node:sqlite`), `transcriptFile`, `AGY_ROOTS`, `SESSION_ID`, `ListOptions`; missing positioned 256 KiB tail reader, shared token validation, and live size readers | EXTEND | Extract shared `parseAntigravityPlannerTokens` and `parseOpencodeMessageTokens` in `shared/chats.ts`, add `opencodeDb` to `ListOptions`, and export `readAntigravityContextSize` (positioned 256 KiB tail read) and `readOpencodeContextSize` (read-only `withDbSync`) so close/harvest and live reads share one parser. |
| Engine-only `compaction-advice` status row type, CLI refusal, and `MARK_ROWS` parity | `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts`, `scripts/harvest/bkit-harvest.mjs` | `git grep -n -e ENGINE_ROW_TYPES -e DIRECTED_ROW_TYPES -- .bkit/core/engine/`; `git grep -n MARK_ROWS -- .bkit/core/engine/ scripts/harvest/` | `ENGINE_ROW_TYPES` in `ledgers/status.ts`; CLI refusal ternary in `commands/workflow/status.ts:1211-1215`; mirrored `MARK_ROWS` in `run-facts.ts:541` and `scripts/harvest/bkit-harvest.mjs:1452` | EXTEND | Add `COMPACTION_ADVICE_ROW` / `CompactionAdviceRow` and register `"compaction-advice"` in `ENGINE_ROW_TYPES`, update `commands/workflow/status.ts` to name `steps finish`, and add literal `"compaction-advice"` to both `MARK_ROWS` copies so `stepsBlock` and harvest stay in parity. |
| Per-host compaction state lookup & once-per-chat advice engine | `.bkit/core/engine/commands/workflow/compaction-advice.ts` | `git grep -n -e compaction-advice -e compactionState -e BKIT_COMPACTION_ADVICE -- .bkit/core/engine/`; `docs/capabilities.md`; checked `steps.ts` ↔ `run-facts.ts` ↔ `tests.ts` import graph | None — `workflows.ts` imports `steps.ts`, `steps.ts` imports `run-facts.ts`, and `run-facts.ts` will call `compactionStateFor`; placing it in `workflows.ts` or importing `run-facts.ts` from it creates an import cycle | NEW | Reason (a) and (b): searches find no existing host compaction-state table or advice check, and placing it in `workflows.ts` or importing `run-facts.ts` creates a cycle in the TDZ-prone workflow graph. Leaf module sits strictly below `run-facts.ts` and `steps.ts` (zero workflow-command imports), importing `Platform`, `chatFingerprint`, and live readers directly from `shared/chats.ts`, plus `shared/settings.ts`, `ledgers/status.ts`, and `ledgers/journal.ts` (`rebasePaused`). |
| Command helper registration for `compaction-advice.ts` | `.bkit/core/engine/commands/conventions.test.ts` | Read `.bkit/core/engine/commands/conventions.test.ts:152-206` | `HELPER_SOURCES` in `conventions.test.ts` enumerates every non-command helper under `commands/{workflow,ci,setup}/` | EXTEND | Register `path.join("commands", "workflow", "compaction-advice.ts")` in `HELPER_SOURCES` so `conventions.test.ts` recognises it as a command helper. |
| Step-finish advice integration (comment, row commit, progressLine) | `.bkit/core/engine/commands/workflow/steps.ts` | `git grep -n -e buildComment -e postForVerb -e writeStepRow -e progressLine -- .bkit/core/engine/commands/workflow/steps.ts`; `git grep -n rebasePaused -- .bkit/core/engine/ledgers/journal.ts` | `steps.ts` `finish` verb (lines 2162–2303) already builds `comment`, posts via `postForVerb`, writes pre-commit rows, and emits `written.progressLine`; `journal.ts` exports `rebasePaused` | EXTEND | Resolve `hostChat` and `runStatusRows` in `steps.ts` `finish`, pass them to `prepareCompactionAdvice` before `buildComment`, append sentence to `comment`, call `finalizeCompactionAdvice` after `postForVerb` and before `writeStepRow` (with rollback protection on step-commit failure), and append sentence to `written.progressLine` on fresh advice; leave `steps done` and `steps gate` untouched. |
| Close-time per-chat peak counts, OpenCode context block, undelivered warning | `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts`, `.bkit/core/engine/commands/workflow/workflows.ts` | `git grep -n -e ContextBlock -e agentContextBlock -e contextSource -e callsInRun -- .bkit/core/engine/`; `git grep -n closeWorkflow -- .bkit/core/engine/commands/workflow/workflows.ts` | `ContextBlock` in `telemetry.ts`; `contextSource`, `callsInRun`, and `agentContextBlock` in `run-facts.ts`; `closeWorkflow` in `workflows.ts` (lines 1612–1663) | EXTEND | Widen `ContextBlock` with `host: "opencode"` (enforced in `validate()`) and three optional counts; extend `contextSource`, `callsInRun`, and `agentContextBlock` for OpenCode, `tokens: null` unreadable detection, `input + cacheRead` parity, and per-fingerprint peak classification; log undelivered advice rows via `[bkit-workflows]` in `closeWorkflow`. |
| Stats compaction counts and mid-step hook decision flag | `.bkit/core/engine/commands/analysis.ts`, `.bkit/core/engine/commands/stats.ts` | `git grep -n -e computeAgentContext -e computeCompactionRereads -e computeRunFigures -e renderStatsMarkdown -- .bkit/core/engine/commands/` | `computeAgentContext`, `computeRunFigures` / `runFigureLines` in `analysis.ts` and `runFigureSections` / `renderStatsMarkdown` in `stats.ts` already aggregate and print `outcome.context` and `compactionRereads` | EXTEND | Add `computeCompactionAdvice` in `analysis.ts` (totals + last-20 `recommend-once` runs `> 1/5` flag), guard `computeAgentContext` against empty `byAgent: {}` runs, and render `### Compaction recommendations` in `stats.ts` (omitted when `runs === 0`). |
| Per-host compaction behaviour doc table | `.bkit/core/.bkit/providers.md` | `git grep -n "Context compaction" -- .bkit/core/.bkit/providers.md` | `.bkit/core/.bkit/providers.md` § Context compaction exists (4-column settings table) | EXTEND | Add the `### Per-surface compaction behaviour` table (`Host surface`, `bkit action`, `Engine key`, `Size source`, `Compact command`, `Notes`) and verification results in § Context compaction. |
| Per-host compaction doc-to-engine parity test | `.bkit/core/engine/audits/templates/compaction-parity.test.ts` | Read `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` and `.bkit/core/engine/shared/text.ts` (`parseMarkdownTable`) | `parseMarkdownTable` exists in `shared/text.ts`; `mcp-toolsets.test.ts` tests MCP toolsets only (unrelated domain) | NEW | Reason (a): no compaction doc-to-engine parity audit test exists under `.bkit/core/engine/audits/templates/`; mirrors `mcp-toolsets.test.ts`'s heading-located core+mirror check and reuses `parseMarkdownTable`. |
| Drafted `#690` host-compaction recheck comment artifact (WS-7, Q2 default A) | `docs/plans/202612/logs/1240-chat-compaction-recommendation/690-recheck-comment.md` | Checked `docs/plans/202612/logs/1240-chat-compaction-recommendation/` and `bkit-build-plan-tasks` tool list (no GitHub MCP tool) | None — build subagents cannot post GitHub comments directly | NEW | Reason (a): no drafted `#690` recheck comment artifact exists; Task 6 drafts the exact plain-markdown comment (per-host table, spike results, Cursor IDE and Antigravity IDE pre-2.0 probes) so the workflow orchestrator can post it via GitHub MCP before close under Q2 default A. |
| Unit-test env isolation for kill switch | `vitest.setup.ts` | Read `vitest.setup.ts` lines 69–87 | `vitest.setup.ts` already strips `ANTIGRAVITY_CONVERSATION_ID`, `OPENCODE_SESSION_ID`, `AGY_CLI_AUTO_COMPACT_OVERRIDE`, and sets `BKIT_ENGINE_JOURNAL = "off"` | EXTEND | Add `delete process.env.BKIT_COMPACTION_ADVICE;` so developer shells with the kill switch set do not skew tests. |

## Architecture & Component Changes

**Ledger rows:** `1240-compaction-advice-engine-module`, `1240-live-context-readers-in-shared-chats`, `1240-compaction-host-table-and-doc-parity`, `1240-close-compaction-counts-and-stats-flag`, `1240-break-preexisting-workflow-esm-cycle`

### Database Migrations

None — bkit owns no database or SQL migrations. All persistent changes are additive JSONL fields in `status.jsonl` and `.bkit/stats.jsonl`, and no bkit file migration is required because older rows without the new fields remain valid and mirrors refresh through `bkit upgrade`.

### Chat Size Readers (`shared/chats.ts`)

Consolidates Antigravity and OpenCode token extraction and adds bounded, read-only live context-size readers.

#### [MODIFY] `.bkit/core/engine/shared/chats.ts`

- **Existence Check:** File exists (1,845 lines; owns `agyTranscriptRecords`, `opencodeRecords`, `listOpencode`, `withDbSync`, `transcriptFile`, `AGY_ROOTS`, `SESSION_ID`).
- Add `TAIL_READ_BUDGET = 256 * 1024`, `UnreadableReason = "missing" | "unparseable" | "no-tokens" | "oversize-record"`, and `ContextSizeResult = { ok: true; size: number } | { ok: false; reason: UnreadableReason }`.
- Extract `parseAntigravityPlannerTokens(record: Obj): { input: number; cacheRead: number; total: number } | null` shared by `agyTranscriptRecords` and `readAntigravityContextSize`: requires finite non-negative `input_tokens`, optional finite non-negative `cache_read_tokens` (0 if absent; invalid if negative/non-finite), and safe-integer sum (never returns `0` for absent token fields). Keep `agyTranscriptRecords` preserving `model`/`effort` and `cacheRead: null` when absent (emitting `tokens: null` on missing/negative/non-finite token fields) so `modelsBlock` and `scripts/harvest/fixtures/five-hosts-stats.md` stay unchanged.
- Extract `parseOpencodeMessageTokens(record: Obj): { input: number; cacheRead: number; total: number } | null` shared by `opencodeRecords` and `readOpencodeContextSize`: requires finite non-negative `tokens.input`, optional finite non-negative `tokens.cache.read`, and safe-integer sum. Keep `opencodeRecords` preserving `model`/`effort` and `cacheRead: null` when absent (emitting `tokens: null` on missing/negative/non-finite token fields) so `modelsBlock` and `five-hosts-stats.md` stay unchanged.
- Add optional `opencodeDb?: string` to `ListOptions` and use it in `listOpencode` so tests never touch `~/.local/share/opencode/opencode.db`.
- Export `readAntigravityContextSize(conversationId, opts?: { appDataDir?: string; home?: string })`: validates `conversationId` against `SESSION_ID`; resolves `transcriptFile` from `appDataDir` (or probes `AGY_ROOTS` under `home`); returns `missing` if absent/non-file; performs positioned `fs.openSync` / `fs.fstatSync` / `fs.readSync` of at most `TAIL_READ_BUDGET` bytes from EOF; drops the leading partial line when truncated (returning `oversize-record` if truncated and no newline exists in the tail or if a truncated tail holds no `PLANNER_RESPONSE`; returning `no-tokens` — not `oversize-record` — when a non-truncated `< 256 KiB` file holds valid JSONL lines with no `PLANNER_RESPONSE`); scans backwards to the latest `PLANNER_RESPONSE` and returns `{ ok: true, size }` or `{ ok: false, reason }` (`no-tokens` / `unparseable` / `oversize-record`).
- Export `readOpencodeContextSize(sessionId, opts?: { opencodeDb?: string; home?: string })`: validates `sessionId` against `SESSION_ID`; checks file existence (`missing`); opens read-only via `withDbSync` (`unparseable` if open fails or `session_message` table missing); queries `session_message` for `session_id` (`type = 'assistant'`, `order by seq desc`) and scans rows in `seq desc` order until finding a completed assistant row carrying numeric `tokens.input` (so an aborted or tool-only latest row without `tokens` does not mask an earlier completed turn); distinguishes `missing` (session absent from `session_v2` and `session_message`) from `no-tokens` (session exists, no valid token fields) and `unparseable` (corrupt JSON in `data`); returns `{ ok: true, size: input + cacheRead }`.

### Status Ledger & Compaction Advice (`ledgers/status.ts`, `commands/workflow/`)

Registers the `compaction-advice` moment row, defines the per-host compaction table and fail-open advice engine, and wires it into `bkit steps finish`.

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts`

- **Existence Check:** File exists (1,340 lines; defines `ENGINE_ROW_TYPES` and `DIRECTED_ROW_TYPES`).
- Export `COMPACTION_ADVICE_ROW = "compaction-advice"`, `CompactionAdviceResult = "advised" | "delivered" | "unreadable"`, and `CompactionAdviceRow` type (including optional `stepLabel?: string` on `advised` rows).
- Add `COMPACTION_ADVICE_ROW` to `ENGINE_ROW_TYPES` so `bkit status row` refuses manual writes, consistent with `1193-directed-status-rows`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** File exists (1,294 lines; `ENGINE_ROW_TYPES` refusal at lines 1211–1215).
- Replace the hardcoded 3-way ternary at lines 1211–1215 with a lookup mapping `"compaction-advice"` to `` `steps finish` `` (preserving existing hints for `decision-counts`, `decision-ledger-append`, and `decision-answer`).

#### [MODIFY] `scripts/harvest/bkit-harvest.mjs`

- **Existence Check:** File exists (4,100 lines; `MARK_ROWS` at lines 1452–1466, held in parity with `run-facts.ts` by `scripts/harvest/bkit-harvest.test.mjs:3228-3235`).
- Add literal `"compaction-advice"` to `MARK_ROWS` alongside `.bkit/core/engine/commands/workflow/run-facts.ts` (`mark-rows-copies-must-stay-in-parity`).

#### [MODIFY] `.bkit/core/engine/commands/conventions.test.ts`

- **Existence Check:** File exists (335 lines; `HELPER_SOURCES` at lines 156–195).
- Register `path.join("commands", "workflow", "compaction-advice.ts")` in `HELPER_SOURCES` so the command convention check accepts it as a shared workflow helper.

#### [NEW] `.bkit/core/engine/commands/workflow/compaction-advice.ts`

- **Reuse Check:** `Reuse Inventory` row "Per-host compaction state lookup & once-per-chat advice engine" — Reason (a) no existing implementation, and Reason (b) placing it in `workflows.ts` or importing `run-facts.ts` creates an import cycle in the TDZ-prone workflow graph.
- Strictly a leaf below `run-facts.ts` and `steps.ts` (zero imports from `run-facts.ts`, `steps.ts`, `tests.ts`, or `workflows.ts`): imports `Platform`, `chatFingerprint`, `readAntigravityContextSize`, and `readOpencodeContextSize` directly from `../../shared/chats.js`, `readBkitConfig` from `../../shared/settings.js`, `COMPACTION_ADVICE_ROW` / `StatusEvent` / `StatusRow` / `appendLine` from `../../ledgers/status.js` (writing serialized lines via `fs.appendFileSync`), and `rebasePaused` from `../../ledgers/journal.js`. Keep free of non-comment host path literals so `shared/chats.test.ts` `chatLocationHits` stays clean.
- Export `CompactionState = "native" | "recommend-once" | "limitation"`, `COMPACTION_HOST_TABLE` (constant table keyed by `platform` and `overrideSet`), and `compactionStateFor(platform: Platform | "unknown" | undefined, overrideSet: boolean): CompactionState`:
  - `claude-code` (any) → `"native"`
  - `codex` (any) → `"native"`
  - `antigravity` (`overrideSet: true`) → `"native"`
  - `antigravity` (`overrideSet: false`) → `"recommend-once"`
  - `opencode` (any) → `"recommend-once"`
  - `cursor` (any) → `"limitation"`
  - `unknown` / `undefined` (any) → `"limitation"`
- Export `formatCompactionSentence(stepLabel: string, size: number, window: number): string` producing `Step ${stepLabel}: context was ${size.toLocaleString("en-US")} tokens, over the ${window.toLocaleString("en-US")}-token window. If you are present, run /compact in this chat; the workflow carries on.`
- Export `prepareCompactionAdvice(input)` (receiving resolved `chat: { platform: Platform | "unknown"; id?: string }`, `runRows: readonly StatusRow[]`, `step`, `stepLabel`, `cwd`, `env`, `log`, optional reader overrides) and `finalizeCompactionAdvice(pending, opts)`:
  - Entire execution wrapped in fail-open `try/catch` logging `compaction advice error (fail-open): <message>` via `log` (which emits `[bkit-steps] ...`) and structured cleanly to satisfy `slop-scan.config.json` (`defensive.error-swallowing` / `defensive.error-obscuring`).
  - Early returns (`null`) on `env.BKIT_COMPACTION_ADVICE === "off"`, `rebasePaused(cwd)`, no named `chat.id`, or `compactionStateFor(chat.platform, overrideSet) !== "recommend-once"`.
  - Reads active-run `compaction-advice` rows from `runRows` for `session = chatFingerprint(chat.platform, chat.id)`:
    - If an `advised` row exists with `posted === true` or a later `delivered` row exists → `null` (once per chat per run, no re-arm).
    - If an `advised` row exists with `posted === false` and no later `delivered` row → rebuilds the sentence using the original row's `stepLabel ?? step`, `size`, and `window`, and returns `{ kind: "carry", sentence, platform, session }` (appends to `comment` only, never repeats `progressLine`; writes `delivered` row only when `commentPosted === true`).
    - Otherwise reads live size via `readAntigravityContextSize` or `readOpencodeContextSize` against `readBkitConfig(cwd).autoCompactWindow`:
      - On `{ ok: false, reason }`: if an `unreadable` row already exists for `session` in this run → `null`; else logs `compaction advice: size unreadable for ${platform} chat ${session} (${reason})` via `log` and returns `{ kind: "unreadable", row }`.
      - On `{ ok: true, size }` with `size < window` → `null`.
      - On `{ ok: true, size }` with `size >= window` → returns `{ kind: "advised", sentence, stepLabel, platform, session, size, window }`.
  - `finalizeCompactionAdvice` appends the `advised` (`posted: commentPosted`, `stepLabel`), `delivered` (only if `commentPosted`), or `unreadable` row via `fs.appendFileSync(statusPath, appendLine(...))` before `writeStepRow`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** File exists (2,924 lines; `finish` verb at lines 2162–2303, `done` at lines 2342–2476, `gate` at lines 2770–2890).
- In `finish` only (never `done` or `gate`):
  1. Resolve `hostChat(process.env)`, active `runStatusRows(readStatusEvents(file), workflow, startAt)` (with `startAt` from `activeRunStart(file, workflow)?.at` in `counters.ts`), and `stepLabel` (`--number` when supplied, else the `WORKFLOW_STEPS` step number, else `step` slug — never `undefined`), and call `prepareCompactionAdvice` before `buildComment` (around line 2162).
  2. When `advice` carries a `sentence` (`advised` or `carry`) and `comment !== null`, append `\n\n${advice.sentence}` to `comment` before `postForVerb`.
  3. After `postForVerb` (determining `commentPosted = tracker !== undefined && "done" in tracker && tracker.done === true`) and before `writeStepRow`, record `status.jsonl`'s pre-append byte length, call `finalizeCompactionAdvice` so the step commit carries the advice row alongside `step-done`, and if `writeStepRow` fails and rolls back (e.g. `EXIT_COMMIT` / `EXIT_FOREIGN_PATH`, skipping truncation when `written.code === EXIT.NEEDS_HUMAN` where a concurrent writer left `step-done` on disk), verify the tail bytes match the appended advice row before truncating `status.jsonl` back to that pre-append byte length so retries stay clean and `actionHash(comment)` dedupes identically.
  4. After `writeStepRow` returns, if `written.code === EXIT.OK && written.progressLine !== undefined && advice?.kind === "advised"`, set `progressLine = `${written.progressLine} · ${advice.sentence}`` (single-line format compatible with `renderText`).

#### [MODIFY] `vitest.setup.ts`

- **Existence Check:** File exists (230 lines; strips host chat env vars at lines 74–82).
- Add `delete process.env.BKIT_COMPACTION_ADVICE;` so tests never inherit a developer's shell kill switch.

### Close-Time Telemetry & Stats (`ledgers/telemetry.ts`, `commands/workflow/run-facts.ts`, `commands/workflow/workflows.ts`, `commands/analysis.ts`, `commands/stats.ts`)

Extends close-time context measurement to OpenCode and per-chat-fingerprint compaction counts, warns on undelivered advice, and surfaces counts plus the mid-step decision flag in `bkit stats`.

#### [MODIFY] `.bkit/core/engine/ledgers/telemetry.ts`

- **Existence Check:** File exists (2,629 lines; `ContextBlock` at lines 639–644, validation at lines 1946–1962).
- Widen `ContextBlock["host"]` to `"claude-code" | "antigravity" | "opencode"` and enforce that allow-list in `validate()` (rejecting unknown host strings while accepting `"claude-code"`, `"antigravity"`, and `"opencode"`).
- Add optional `windowCrossedAdvised?: number`, `windowCrossedUnadvised?: number`, `sizeUnreadable?: number` to `ContextBlock`, validated in `validate()` as finite non-negative integers when present.

#### [MODIFY] `.bkit/core/engine/commands/workflow/run-facts.ts`

- **Existence Check:** File exists (992 lines; `contextSource` at lines 352–362, `MARK_ROWS` at lines 541–555, `callsInRun` at lines 575–587, `agentContextBlock` at lines 589–701).
- Add JSON string literal `"compaction-advice"` (not a variable identifier, matching `scripts/harvest/bkit-harvest.test.mjs:3233`) to `MARK_ROWS`.
- Extend `contextSource` with optional `opencodeSessionId` (omitted unless `chat.platform === "opencode"`, dropping inherited `OPENCODE_SESSION_ID` under other hosts), optional `opencodeDb` for tests, and optional `overrideSet: true` (omitted when `AGY_CLI_AUTO_COMPACT_OVERRIDE` is empty/unset so existing exact `.toEqual` assertions in `run-facts.test.ts:1369-1401` remain backwards-compatible).
- Update `callsInRun` to skip `model-call` records where `r.tokens === null` (tracking whether a chat had tokenless in-run calls so `no-tokens` chats classify as `sizeUnreadable` instead of `peak: 0`, upholding design premortem C2) and compute `input + cacheRead` for `antigravity` and `opencode` (keeping `input + cacheWrite + cacheRead` for `claude-code`) so live and close token math agree even when OpenCode prompt-cache writes are non-zero.
- Extend `agentContextBlock` with an optional compaction-options parameter (`compaction?: { rows: readonly Row[]; window: number; overrideSet?: boolean }`) so existing 3–6 argument callers stay backwards-compatible:
  - Widen `ContextHost` to `"claude-code" | "antigravity" | "opencode"`.
  - Preserve cross-host fallback: when the closing host's directory is empty/unreadable and `wanted` names another recorded host (e.g. `claude-code`) that has readable in-run calls, return that fallback host's readable block rather than short-circuiting with an empty unreadable block.
  - When `compaction` is provided and `compactionStateFor(platform, overrideSet) === "recommend-once"`, track per-fingerprint peak tokens in `[startMs, endMs]` across `antigravity` and `opencode` entries, classify each distinct fingerprint into `windowCrossedAdvised` (has an `advised` row), `windowCrossedUnadvised` (no `advised` row and `peak >= window`), and `sizeUnreadable` (has an `unreadable` row — dual-counted with `windowCrossedAdvised` per Q1 default A — or no `advised` row and close's own read failed / found only tokenless calls / found no readable chat), and emit `context` with `byAgent: {}` when all `recommend-once` chats were unreadable so reader breakage is never silent.
- Export `undeliveredCompactionAdvice(rows: Row[]): Array<{ step: string; session: string }>` returning every `advised` row with `posted === false` and no later `delivered` row for the same `session`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** File exists (3,361 lines; `closeWorkflow` calls `agentContextBlock` at lines 1613–1623).
- Pass `{ rows: runRowsOf, window: readBkitConfig(where.tree).autoCompactWindow, overrideSet }` to `agentContextBlock`.
- For each entry from `undeliveredCompactionAdvice(runRowsOf)`, call ``log(`compaction advice: undelivered recommendation from step ${u.step} for chat ${u.session}`)`` (emits `[bkit-workflows] ...`).
- Update the two existing Antigravity close tests in `.bkit/core/engine/commands/workflow/workflows.test.ts:2168-2242` for the new `recommend-once` counts (`windowCrossedAdvised: 0, windowCrossedUnadvised: 0, sizeUnreadable: 0` on the readable below-window run, and `{ host: "antigravity", byAgent: {}, windowCrossedAdvised: 0, windowCrossedUnadvised: 0, sizeUnreadable: 1 }` on the unreadable `.db` run).

#### [MODIFY] `.bkit/core/engine/commands/analysis.ts`

- **Existence Check:** File exists (867 lines; `computeAgentContext` at lines 181–204, `RunFigures` at line 681, `computeRunFigures` at lines 695–713, `runFigureLines` at lines 715–770).
- Update `computeAgentContext` to increment `recorded` only when `Object.keys(r.context.byAgent).length > 0` so unreadable-only `byAgent: {}` runs do not inflate agent peak counts.
- Export `CompactionAdviceReport` and `computeCompactionAdvice(outcomeRows)`: sums `windowCrossedAdvised`, `windowCrossedUnadvised`, `sizeUnreadable` across rows carrying any of the three counts, and computes `midStepDecisionNeeded = recentUnadvised * 5 > recentAdvised + recentUnadvised` over the last 20 `recommend-once` outcome runs (ordered by `ts`).
- Wire `compactionAdvice` into `RunFigures`, `computeRunFigures`, and `runFigureLines`.

#### [MODIFY] `.bkit/core/engine/commands/stats.ts`

- **Existence Check:** File exists (299 lines; `runFigureSections` at lines 82–218, `renderStatsMarkdown` at line 220).
- In `runFigureSections` (rendered by `renderStatsMarkdown`), add `### Compaction recommendations` printing `Runs`, `Advised`, `Unadvised`, and `Unreadable` together (omitted when `runs === 0`, matching `### Build challenge size` and `### Hosts and models per run` so existing `.bkit/stats.md` and `harvest/stats.md` stay unchanged when no `recommend-once` counts exist), plus a plain-English flag when `midStepDecisionNeeded` is `true` naming the recent unadvised/crossing ratio and the deferred mid-step hook decision.

### Host Parity Docs, Audit Test & Build Outputs (`.bkit/core/.bkit/providers.md`, `audits/templates/`, `dist/`)

#### [MODIFY] `.bkit/core/.bkit/providers.md`

- **Existence Check:** File exists (1,049 lines; `## Context compaction` at lines 641–656).
- Add a distinct `### Per-surface compaction behaviour` subheading with `<!-- prettier-ignore -->` above the 6-column table (`Host surface | bkit action | Engine key | Size source | Compact command | Notes`) covering Claude Code, Codex, Antigravity App, Antigravity CLI (without override), Antigravity CLI (with `AGY_CLI_AUTO_COMPACT_OVERRIDE`), Antigravity IDE (pre-2.0, unverified note), Antigravity subagents and swarm workers, OpenCode (one call behind, `/compact` / `/summarize`), and Cursor (CLI and IDE limitation, `/summarize`), plus the nested Claude Code shell inheritance note and per-host verification notes. Avoid raw backslashes or bare `—` cells per `parseMarkdownTable` (`shared/text.ts:135-167`), and omit internal issue IDs and ledger keys per `providers.md` Rules header (`shipped-docs-refs.test.ts`).

#### [NEW] `.bkit/core/engine/audits/templates/compaction-parity.test.ts`

- **Reuse Check:** `Reuse Inventory` row "Per-host compaction doc-to-engine parity test" — Reason (a) no compaction parity test exists.
- Reads both `.bkit/core/.bkit/providers.md` and `.bkit/providers.md`, extracts `### Per-surface compaction behaviour` under `## Context compaction` (anchored on `| Host surface |`), parses the table via `parseMarkdownTable` (`.bkit/core/engine/shared/text.ts`), asserts core and mirror match, feeds each row's `Engine key` (`platform` + `overrideSet`) into `compactionStateFor` and asserts equality with `bkit action`, and asserts every `COMPACTION_HOST_TABLE` entry is covered.

#### [NEW] `docs/plans/202612/logs/1240-chat-compaction-recommendation/690-recheck-comment.md`

- **Reuse Check:** `Reuse Inventory` row "Drafted `#690` host-compaction recheck comment artifact (WS-7, Q2 default A)" — Reason (a) no drafted comment artifact exists.
- Plain-markdown comment text for `#690` containing the per-host lookup table, spike results (Antigravity App/CLI readable, OpenCode readable one call behind, Cursor CLI no local token count and plain-text `/summarize` follow-up), and the open Cursor IDE and Antigravity IDE (pre-2.0) probe checklist, ready for the workflow orchestrator to post via GitHub MCP before close under Q2 default A.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None — all changes extend existing modules (`shared/chats.ts`, `ledgers/status.ts`, `ledgers/telemetry.ts`, `commands/workflow/run-facts.ts`, `commands/workflow/steps.ts`, `commands/workflow/workflows.ts`, `commands/analysis.ts`, `commands/stats.ts`, `.bkit/core/.bkit/providers.md`) and add two new files (`compaction-advice.ts`, `compaction-parity.test.ts`); no existing code or test file is replaced or made obsolete.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Already updated during planning with 4 active decision rows (`1240-compaction-advice-engine-module` revised for acyclic leaf placement, `1240-live-context-readers-in-shared-chats`, `1240-compaction-host-table-and-doc-parity`, `1240-close-compaction-counts-and-stats-flag`). |
| `docs/deferrals.jsonl` | Updated during plan review with `1240-break-preexisting-workflow-esm-cycle`. |
| `docs/data-schema.md` | Task 3: document `compaction-advice` row in § Checkout records; Task 5: document `outcome.context` `opencode` host and optional `windowCrossedAdvised`, `windowCrossedUnadvised`, `sizeUnreadable` fields. |
| `.bkit/core/.bkit/jsonl.md` (mirrored to `.bkit/jsonl.md`) | Task 3 & Task 5: document `compaction-advice` status row reference and extended `outcome.context` fields in § Per-Kind Fields. |
| `.bkit/core/.bkit/workflows.md` (mirrored to `.bkit/workflows.md`) | Task 3: document the `compaction-advice` row in § `status.jsonl` Event types; Task 6: mirror via `bkit upgrade`. |
| `docs/observability.md` | Task 3: add `compaction-advice` row to § Signals, `[bkit-steps]` unreadable and fail-open grep patterns to § Log Format, and `BKIT_COMPACTION_ADVICE=off` kill switch beside `BKIT_ENGINE_JOURNAL=off`; Task 5: add the three close counts and `bkit stats` mid-step flag to § Signals and the `[bkit-workflows]` undelivered grep pattern to § Log Format. |
| `.bkit/core/.bkit/providers.md` (mirrored to `.bkit/providers.md`) | Task 6: add the `### Per-surface compaction behaviour` table (`Host surface \| bkit action \| Engine key \| Size source \| Compact command \| Notes`) in `## Context compaction`, recording Antigravity App/CLI, Antigravity IDE pre-2.0 (unverified), Antigravity workers, OpenCode (one call behind, `/compact`), Cursor (CLI and IDE limitation, `/summarize`), nested Claude Code shell inheritance, and per-host verification results. |
| `docs/capabilities.md` (and `DETAILS.md` if updated by `register`) | Task 6: refresh working-tree module graph via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` after adding `compaction-advice.ts`. |
| `docs/plans/202612/logs/1240-chat-compaction-recommendation/690-recheck-comment.md` | Task 6 (under Q2 default A): draft the `#690` recheck comment text so the workflow orchestrator posts it via GitHub MCP before close. |
| `docs/knowledge.jsonl` | None anticipated (update only if a build-time gotcha is discovered). |
| `docs/architecture.md` | None — `compaction-advice.ts` sits in `.bkit/core/engine/commands/workflow/`, already covered by § File placement. |
| `docs/technology.md` | None — `node:sqlite`, `node:fs`, TypeScript, and Vitest are already listed. |
| `docs/design.md` | None — no UI changes. |
| `docs/testing.md` | None — new unit tests follow existing `*.test.ts` placement and `.bkit/core/engine/audits/templates/` conventions. |

## Rollback Strategy

Code-only — `git revert` sufficient. Immediate runtime rollback without a release or revert is also available by exporting `BKIT_COMPACTION_ADVICE=off`, which disables the live advice check in `bkit steps finish`. All `status.jsonl` (`compaction-advice`) and `.bkit/stats.jsonl` (`outcome.context` optional counts) additions are strictly additive and ignored by older readers.

## Agent Execution Runbook

Integration shape (advice): one PR carrying both task groups is fine. Keep Group 1 (WS-4 + WS-5) and Group 2 (WS-6 + WS-7) in build order so close-time counts and the `providers.md` parity test build on the landed readers and `compaction-advice.ts` module.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Live context-size readers and once-per-chat compaction advice at `steps finish`

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add shared token parsers and bounded live context-size readers for Antigravity and OpenCode
  - **READ:** `docs/architecture.md`: package boundaries and file placement
  - **READ:** `docs/security.md`: § Input validation and § Untrusted Content & Prompt Injection
  - **READ:** `docs/testing.md`: unit tier and fixture isolation
  - **UPDATE:** `agyTranscriptRecords` in `.bkit/core/engine/shared/chats.ts`: share extracted `parseAntigravityPlannerTokens` (requiring finite non-negative safe-integer tokens, emitting `tokens: null` instead of `0` on missing/invalid fields while preserving `model`/`effort` and `cacheRead: null` when absent for `modelsBlock` and harvest parity) and export `TAIL_READ_BUDGET` (`256 * 1024`), `UnreadableReason`, `ContextSizeResult`, and `readAntigravityContextSize` (validating `SESSION_ID`, resolving `appDataDir` or `AGY_ROOTS`, positioned 256 KiB tail read via `fs.openSync` / `fs.readSync`, returning `no-tokens` — not `oversize-record` — for a `< 256 KiB` valid JSONL file with no `PLANNER_RESPONSE`)
  - **UPDATE:** `opencodeRecords` in `.bkit/core/engine/shared/chats.ts`: share extracted `parseOpencodeMessageTokens` (rejecting negative/non-finite token fields as `tokens: null` while preserving `model`/`effort` and `cacheRead: null` when absent for `five-hosts-stats.md` parity) and export `readOpencodeContextSize` (validating `SESSION_ID`, read-only `withDbSync` scan of `session_message` rows ordered `seq desc` until finding a completed assistant row carrying numeric `tokens.input`, with `session_v2` check for `missing` vs `no-tokens`)
  - **UPDATE:** `listOpencode` in `.bkit/core/engine/shared/chats.ts`: honour optional `ListOptions.opencodeDb` override for isolated fixtures
  - **DONE WHEN:** `readAntigravityContextSize` and `readOpencodeContextSize` return token totals or named unreadable reasons (`missing`, `unparseable`, `no-tokens`, `oversize-record`) sharing token extraction with `agyTranscriptRecords` and `opencodeRecords`, all 6 unit tests in `.bkit/core/engine/shared/chats.test.ts` pass, and `pnpm test:harvest` stays green (`five-hosts-stats.md` parity)
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/chats.test.ts` `readAntigravityContextSize reads last PLANNER_RESPONSE tokens via 256 KiB tail read` fails on tail read missing or returning wrong total on a transcript larger than 256 KiB
    - `.bkit/core/engine/shared/chats.test.ts` `readAntigravityContextSize reports missing, unparseable, no-tokens, oversize-record, and invalid id` fails on unreadable transcripts (including `< 256 KiB` valid JSONL with no `PLANNER_RESPONSE`) returning 0, wrong reason, or throwing
    - `.bkit/core/engine/shared/chats.test.ts` `agyTranscriptRecords and opencodeRecords share token validation and reject negative or missing token fields` fails on negative or non-finite token fields being accepted as valid token counts instead of `tokens: null`
    - `.bkit/core/engine/shared/chats.test.ts` `readOpencodeContextSize reads last completed assistant message tokens from opencode.db` fails on opencode reader missing, returning running totals instead of `input + cache.read`, or being masked by a newer tokenless assistant row
    - `.bkit/core/engine/shared/chats.test.ts` `readOpencodeContextSize reports missing, unparseable, no-tokens, and invalid id` fails on missing DB, corrupt DB, absent tokens, or path-traversal session id not returning the expected reason
    - `.bkit/core/engine/shared/chats.test.ts` `listOpencode honors ListOptions.opencodeDb override for isolated testing` fails on `listOpencode` ignoring `opts.opencodeDb`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Register the `compaction-advice` moment row, CLI refusal, `MARK_ROWS` / `HELPER_SOURCES` parity, and build the leaf host lookup and fail-open advice module
  - **READ:** `docs/security.md`: § PII (fingerprints only, never raw transcript text)
  - **READ:** `docs/observability.md`: § Log Format (`[bkit-steps]` prefix, fail-open rule, `BKIT_ENGINE_JOURNAL=off` pattern)
  - **READ:** `rebasePaused` in `.bkit/core/engine/ledgers/journal.ts`: paused-rebase guard
  - **READ:** `readBkitConfig` in `.bkit/core/engine/shared/settings.ts`: `autoCompactWindow` config reader
  - **UPDATE:** `ENGINE_ROW_TYPES` in `.bkit/core/engine/ledgers/status.ts`: export `COMPACTION_ADVICE_ROW`, `CompactionAdviceResult`, `CompactionAdviceRow` (including optional `stepLabel?: string` on `advised`), and add `"compaction-advice"` to `ENGINE_ROW_TYPES`
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: replace the hardcoded ternary at `ENGINE_ROW_TYPES` refusal with a lookup mapping `"compaction-advice"` to `steps finish`
  - **UPDATE:** `MARK_ROWS` in `.bkit/core/engine/commands/workflow/run-facts.ts`: add the JSON string literal `"compaction-advice"` (not a variable identifier) so `stepsBlock` skips advice moment rows and `bkit-harvest.test.mjs` `JSON.parse` stays green
  - **UPDATE:** `MARK_ROWS` in `scripts/harvest/bkit-harvest.mjs`: add literal `"compaction-advice"` in parity with `run-facts.ts` (`mark-rows-copies-must-stay-in-parity`)
  - **UPDATE:** `HELPER_SOURCES` in `.bkit/core/engine/commands/conventions.test.ts`: register `path.join("commands", "workflow", "compaction-advice.ts")` so `conventions.test.ts` recognises it as a command helper
  - **CREATE:** `.bkit/core/engine/commands/workflow/compaction-advice.ts`: leaf module strictly below `run-facts.ts` and `steps.ts` (zero workflow-command imports; imports `Platform`, `chatFingerprint`, `readAntigravityContextSize`, and `readOpencodeContextSize` from `../../shared/chats.js`; no host path literals per `chatLocationHits`); export `CompactionState`, `COMPACTION_HOST_TABLE`, `compactionStateFor`, `formatCompactionSentence`, `prepareCompactionAdvice` (taking resolved `chat` and `runRows` from its caller), and `finalizeCompactionAdvice` (handling `BKIT_COMPACTION_ADVICE=off`, `rebasePaused`, `recommend-once` lookup, once-per-chat-fingerprint-per-run firing with no re-arm, pending `posted: false` carry preserving `stepLabel` to `delivered`, first-time unreadable logging and row recording, and fail-open error catching compatible with `slop-scan.config.json`)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `compaction-advice.ts` compiles cleanly with zero imports from `run-facts.ts` or other workflow commands, `bkit status row --type=compaction-advice` refuses naming `steps finish`, `"compaction-advice"` is in `ENGINE_ROW_TYPES` and both `MARK_ROWS` sets, `conventions.test.ts` and `pnpm test:harvest` pass, and all 9 unit tests across `commands/workflow/status.test.ts`, `run-facts.test.ts`, and `compaction-advice.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status row refuses compaction-advice and points to steps finish` fails on `bkit status row --type=compaction-advice` succeeding or emitting a wrong owning verb instead of "steps finish"
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `stepsBlock skips compaction-advice moment rows` fails on `MARK_ROWS` omitting `"compaction-advice"` and skewing step duration calculation
    - `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `compactionStateFor maps every platform and override combination to native, recommend-once, or limitation` fails on lookup missing or misclassifying `claude-code`, `codex`, `antigravity`, `opencode`, `cursor`, or `unknown`
    - `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `prepareCompactionAdvice returns null for kill switch, paused rebase, unknown chat, native host, and limitation host` fails on any early-return guard failing to skip
    - `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `prepareCompactionAdvice stays silent below window and fires once per chat fingerprint per run with no re-arm` fails on firing below window or firing a second time in the same run
    - `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `prepareCompactionAdvice carries a pending posted false advice row preserving stepLabel until a later step posts and writes delivered` fails on unposted advice not being carried with its original `stepLabel` or not closing on `delivered`
    - `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `prepareCompactionAdvice logs and records unreadable once per chat per run with the reason` fails on unreadable source omitting the stderr line or writing duplicate rows
    - `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `prepareCompactionAdvice fires identically for an opencode session over the window` fails on opencode session above window not producing an advice sentence and row
    - `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `prepareCompactionAdvice and finalizeCompactionAdvice fail open on thrown errors with one stderr line` fails on a thrown reader or append error escaping instead of logging once and returning cleanly

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Wire compaction advice into `bkit steps finish`, isolate test env, rebuild `dist/` for Group 1, and document status/observability contracts
  - **READ:** `TrackerOutcome` in `.bkit/core/engine/commands/workflow/tracker.ts`: posted outcome shape (`"done" in tracker && tracker.done === true`)
  - **READ:** `postForVerb` in `.bkit/core/engine/commands/workflow/tracker.ts`: comment posting helper called by `steps finish`
  - **READ:** `buildComment` in `.bkit/core/engine/commands/workflow/issues.ts`: step comment body layout
  - **READ:** `launchedBy` in `.bkit/core/engine/commands/workflow/workflows.test.ts`: pre-warmed `ps` stub and `TMPDIR` isolation helper for `readAncestry` (`macos-first-exec-of-a-fresh-script-takes-about-300-ms`)
  - **UPDATE:** `stepsCommand` in `.bkit/core/engine/commands/workflow/steps.ts`: in `finish` only (leaving `done` and `gate` untouched), resolve `hostChat`, `runStatusRows(readStatusEvents(file), workflow, startAt)` (with `startAt` from `activeRunStart(file, workflow)?.at`), and `stepLabel` (`--number`, else `WORKFLOW_STEPS` number, else `step` slug), call `prepareCompactionAdvice` before `buildComment`, append the sentence to `comment` before `postForVerb`, record `status.jsonl` byte length before `finalizeCompactionAdvice` and if `writeStepRow` fails and rolls back (skipping truncation when `written.code === EXIT.NEEDS_HUMAN`) verify tail bytes match the appended advice row before truncating back (keeping retry `actionHash(comment)` clean), and append ` · ${sentence}` to `written.progressLine` when `written.code === EXIT.OK` and `advice.kind === "advised"`
  - **UPDATE:** `vitest.setup.ts`: strip inherited `BKIT_COMPACTION_ADVICE` alongside host chat env vars
  - **UPDATE:** `docs/data-schema.md`: document the `compaction-advice` status row in § Checkout records
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: document the `compaction-advice` status row contract
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: add `compaction-advice` to § `status.jsonl` Event types
  - **UPDATE:** `docs/observability.md`: add `compaction-advice` to § Signals, `[bkit-steps]` unreadable and fail-open grep patterns to § Log Format, and `BKIT_COMPACTION_ADVICE=off` beside `BKIT_ENGINE_JOURNAL=off`
  - **UPDATE:** `dist/cli.js`: rebuild via `pnpm build` and smoke-check `node dist/cli.js help` so Group 1's integration tests exercise fresh compiled output and verify zero ESM TDZ errors
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `bkit steps finish` delivers the single recommendation on comment, `progressLine`, and committed `status.jsonl` with delivery carry, commit-rollback hygiene, fail-open safety, and kill switch, `steps done` and `steps gate` remain untouched, `dist/` is rebuilt and `node dist/cli.js help` exits 0, docs are updated, and all 7 unit tests across `steps.test.ts` (using pre-warmed `ps` stub and isolated `TMPDIR` for `readAncestry`) and `run-facts.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish appends compaction advice sentence to comment and progressLine and commits advice row` fails on `steps finish` omitting the advice sentence (including omitted `--number` fallback) or failing to commit the `compaction-advice` row with `step-done`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish carries an unposted advice sentence to the next posted step comment and writes delivered` fails on an unposted or failed-post advice row not being carried with its original step label to the next posted step comment or repeating `progressLine`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off` fails on the active over-window control failing to advise or on paused rebase / `BKIT_COMPACTION_ADVICE=off` failing to skip
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish records unreadable advice row and stderr line once per chat without failing the step` fails on unreadable transcript changing step exit code or omitting the `unreadable` row and `[bkit-steps]` stderr line
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact` fails on missing "compaction advice error (fail-open)" stderr line or failing the step commit
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish advises on an over-window fixture while steps done and steps gate stay silent` fails on `steps finish` not advising on the fixture or `steps done` / `steps gate` emitting compaction advice or writing `compaction-advice` rows
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars` fails on `BKIT_COMPACTION_ADVICE` surviving into Vitest test execution

<!-- bkit:task 3 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Rewrite the Task 3 `steps done` / `steps gate` silence test fixture to call a `steps done`-allowed step
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: in `steps finish advises on an over-window fixture while steps done and steps gate stay silent`, replace `--step=build-plan-verify` (which `steps.ts:2503-2509` intentionally refuses via `steps done`) with a `steps done`-allowed step (such as `build-plan-tasks`), keeping the assertions that `steps finish` advises on the over-window fixture while `steps done` and `steps gate` succeed without emitting compaction advice or writing `compaction-advice` rows
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `steps finish advises on an over-window fixture while steps done and steps gate stay silent` in `.bkit/core/engine/commands/workflow/steps.test.ts` passes and discriminates `steps finish` advising vs `steps done` and `steps gate` staying silent
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish advises on an over-window fixture while steps done and steps gate stay silent` fails on `steps finish` not advising on the fixture or `steps done` / `steps gate` emitting compaction advice or writing `compaction-advice` rows

<!-- bkit:task 7 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Close-time counts, `bkit stats` mid-step flag, and per-host `providers.md` parity

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Extend telemetry schema, close-time per-fingerprint peaks, OpenCode context support, and undelivered warning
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

- [x] **TASK 5:** Print compaction counts and the `> 1/5` mid-step hook flag in `bkit stats`, guard empty-`byAgent` agent peaks, and update telemetry/observability docs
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

- [x] **TASK 6:** Document the per-host compaction table in `providers.md`, add the core+mirror parity test, draft `#690` comment, rebuild `dist/`, upgrade mirrors, refresh graph, and verify hosts on a scratch consumer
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

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Running `steps finish` in the same UTC second as `workflow-started` drops `compaction-advice` rows because `buildAdviceRow` writes millisecond ISO timestamps instead of `statusTimestamp()`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/compaction-advice.ts:217` · **Round:** 1
  - **DONE WHEN:** `buildAdviceRow` defaults `at` to `statusTimestamp()` (whole-second UTC `Z`, matching `workflow-started` and every other `status.jsonl` writer in `.bkit/core/engine/ledgers/status.ts`) so `runStatusRows` (`e.at >= startAt`, where ASCII `.` < `Z` previously filtered out `.sssZ` rows) retains same-second `compaction-advice` rows in subsequent `steps finish` and `workflows close` reads without firing duplicate recommendations, dropping carried comments, miscounting advised chats as unadvised, or inverting same-second `advised`/`delivered` sort order
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `finalizeCompactionAdvice stamps statusTimestamp so runStatusRows keeps same-second advice rows` fails on `finalizeCompactionAdvice` writing millisecond `.sssZ` timestamps that `runStatusRows` filters out against a same-second whole-second `workflow-started` row

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** Running a workflow in a forked OpenCode session or spawned Antigravity conversation causes `hostContextBlock` to read the parent chat instead of the linked member, miscounting the real chat as unreadable and injecting the parent into close counts
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:700` · **Round:** 1
  - **DONE WHEN:** For `antigravity` and `opencode` entries grouped under a parent by `groupByRoot`, `hostContextBlock` evaluates only the `entry.members` matching the run's linked session fingerprints (`wanted`, `chatId`, or `compaction.rows` sessions, falling back to `entry.members[0]` only when matched by root), records `peakBySession` and `byAgent.orchestrator` from those matched members rather than unconditionally reading `chat.main` (`entry.id`), and never injects an unlinked parent/spawner fingerprint into `knownSessions`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent` fails on `hostContextBlock` reading `chat.main` of `ses_parent` instead of linked member `ses_fork`, returning `byAgent: {}`, `windowCrossedUnadvised: 0`, and `sizeUnreadable: 2`

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** Tokenless `gen_metadata` rows in Antigravity's primary `.db` store coerce `input: null` to `peak: 0` in `callsInRun`, hiding `.db` token-schema breakage as below-window instead of `sizeUnreadable`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:619` · **Round:** 1
  - **DONE WHEN:** `agyRecords` in `.bkit/core/engine/shared/chats.ts` emits `tokens: null` when protobuf `input` tokens (`1.4.2`) are absent or invalid (matching `parseAntigravityPlannerTokens`) and `callsInRun` skips `antigravity`/`opencode` `model-call` records whose `tokens.input` is `null` instead of coercing to `0`, so an Antigravity `.db` chat with only tokenless in-run `gen_metadata` rows classifies as `sizeUnreadable: 1` with `byAgent: {}` rather than `byAgent.orchestrator.peak: 0`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock classifies an Antigravity db chat with tokenless gen_metadata as sizeUnreadable instead of peak 0` fails on `agyRecords` emitting a non-null `tokens` object with `input: null` and `callsInRun` coercing it to `peak: 0` and `sizeUnreadable: 0`

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** OpenCode SQLite schema drift or mid-DB corruption throws an unhandled `SqliteError` out of `readOpencodeContextSize`, breaking its `ContextSizeResult` contract and dropping the once-per-chat `unreadable` status row
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/shared/chats.ts:2012` · **Round:** 1
  - **DONE WHEN:** `readOpencodeContextSize` wraps its SQLite inspection and query calls inside `withDbSync` in a `try/catch` returning `{ ok: false, reason: "unparseable" }` (matching `readAntigravityContextSize`), so missing/renamed columns on `session_message` or `session_v2` or corrupt table pages never throw to callers and record one `compaction-advice` (`result: "unreadable"`, `reason: "unparseable"`) row in `steps finish`
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/chats.test.ts` `readOpencodeContextSize returns unparseable instead of throwing when session_message schema lacks expected columns` fails on `readOpencodeContextSize` throwing `SqliteError: no such column` instead of returning `{ ok: false, reason: "unparseable" }`

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** Running `bkit steps finish` from a repository subdirectory reads `package.json` from `ctx.cwd` instead of the git checkout root, silently drifting to the default 300,000-token compaction window
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2188` · **Round:** 1
  - **DONE WHEN:** `steps finish` resolves `const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd` and passes `cwd: top` to `prepareCompactionAdvice`, matching `workflows close` (`where.tree`) and other config reads in `steps.ts` so `bkit.autoCompactWindow` in the repository root's `package.json` applies consistently from any subdirectory
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish reads bkit.autoCompactWindow from repo root when invoked from a subdirectory` fails on running `steps finish` from a subdirectory of a repo whose root `package.json` sets `bkit.autoCompactWindow: 150000` with a 200,000-token chat and emitting no advice because `readBkitConfig(ctx.cwd)` falls back to 300,000

<!-- bkit:task 12 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 1 findings

<!-- bkit:task 13 start -->

- [x] **TASK 13:** Closing a cross-host run from a Claude Code chat with no subagents discards an unreadable or advised-only `recommend-once` fallback block in `pickWithFallback`, losing `sizeUnreadable` and `windowCrossedAdvised`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:810` · **Round:** 1
  - **DONE WHEN:** `pickWithFallback` retains the first defined non-empty-of-counts fallback block (`fallbackUnreadable`, matching the no-closing-chat loop at `run-facts.ts:839-848`) and returns `primary ?? fallbackUnreadable` when neither `primary` nor any fallback has `byAgent` entries, preserving `sizeUnreadable` and `windowCrossedAdvised` on cross-host closes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock preserves unreadable recommend-once fallback block when closing Claude Code chat has no subagents` fails on `pickWithFallback` returning `undefined` instead of the Antigravity `sizeUnreadable: 1` block when closing from a Claude Code chat with no subagents

<!-- bkit:task 13 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 2 findings

<!-- bkit:task 14 start -->

- [x] **TASK 14:** Running `steps finish` in a second chat or without a prior `session` row causes `hostContextBlock` and `agentContextBlock` to omit that chat from `listChatsSync` and fallback host lookups, dropping its peak and miscounting recovered mid-step crossings
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:688` · **Round:** 2
  - **DONE WHEN:** `hostContextBlock` builds `linkedSessions` (including `session` and `compaction-advice` fingerprints for `host` from `compaction.rows`) before calling `listChatsSync` and passes `sessions: [...linkedSessions]` instead of `[...wanted]`, and `agentContextBlock` includes `compaction.rows` session/compaction-advice presence and platforms in its `named(host)` and fallback/no-closing-chat guards, so a chat recorded only via `compaction-advice` (e.g. a chat that ran `steps finish` without `workflows start`, or a run started without a chat ID) is still listed, measured in `byAgent.orchestrator`, and classified accurately into `windowCrossedAdvised`, `windowCrossedUnadvised`, and `sizeUnreadable`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock lists compaction-advice sessions omitted from chats and counts recovered mid-step crossings` fails on `hostContextBlock` calling `listChatsSync` with only `wanted` before building `linkedSessions` (dropping the second chat's 350,000-token peak and returning `windowCrossedUnadvised: 0` instead of `1`) and on `agentContextBlock` returning `undefined` when `chats` is empty while `compaction.rows` names an advised Antigravity chat

<!-- bkit:task 14 end -->
<!-- bkit:group 5 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration`, `node dist/cli.js check`, `pnpm format:tables:check`, and `pnpm bkit:graph:check` pass with `dist/` rebuilt (`pnpm build`, `node dist/cli.js help` exits 0 at end of Group 1 and Group 2) and mirrors upgraded (`pnpm tsx .bkit/core/engine/cli.ts upgrade`).
- [ ] **Test Synchronization:** No E2E tier exists in this repository (`docs/testing.md`); Task 4 explicitly updates the two existing Antigravity close tests in `workflows.test.ts:2168-2242` for the new `recommend-once` counts, Task 2 updates `HELPER_SOURCES` in `commands/conventions.test.ts`, and all other existing unit tests in `run-facts.test.ts`, `steps.test.ts`, `workflows.test.ts`, `telemetry.test.ts`, `commands/workflow/status.test.ts`, `analysis.test.ts`, `stats.test.ts`, and `chats.test.ts` stay green alongside the 40 new unit tests.
- [ ] **Build Configuration:** `tsconfig.json` excludes `*.test.ts` from `dist/`; `pnpm bkit:check:dist` confirms compiled output matches `.bkit/core/engine/` sources and `agent-text-ceiling.test.ts` confirms 0 word delta in `.bkit/core/workflows/*.md` and `.bkit/core/prompts/*.md`.
- [ ] **Unit (`chats.test.ts`, `commands/workflow/status.test.ts`, `compaction-advice.test.ts`, `steps.test.ts`, `telemetry.test.ts`, `run-facts.test.ts`, `workflows.test.ts`, `analysis.test.ts`, `stats.test.ts`, `compaction-parity.test.ts`):** All 40 `Derived Test Matrix` cases run offline with isolated temporary directories, isolated `HOME` (per `close-reads-every-host-chat-under-home-isolate-home-in-tests`), isolated `TMPDIR`, pre-warmed `PATH`-stubbed `ps` (`launchedBy` for `readAncestry` per `macos-first-exec-of-a-fresh-script-takes-about-300-ms`), and `opencodeDb` / `appDataDir` fixture paths.
- [ ] **Run all tests:** `pnpm test:coverage:unit`, `pnpm test:integration`, `pnpm bkit:test:bats`, and `pnpm test:harvest` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1 (Scratch-consumer dogfood run via built CLI):** Build `dist/` (`pnpm build`), install into a fresh temporary consumer directory with `node dist/cli.js install --claude --codex --antigravity --cursor --opencode=openrouter --tracker=none`, and run `node dist/cli.js steps finish`, `workflows close`, and `stats` under isolated `HOME`, isolated `TMPDIR`, and a pre-warmed `PATH`-stubbed `ps` (so the outer agent shell never hijacks `readAncestry`) with fixture `ANTIGRAVITY_CONVERSATION_ID` (with and without `AGY_CLI_AUTO_COMPACT_OVERRIDE`), `OPENCODE_SESSION_ID`, `CLAUDE_CODE_SESSION_ID`, `CODEX_THREAD_ID`, and `CURSOR_CONVERSATION_ID` to confirm acting vs no-op parity across all five hosts.
- [ ] **Step 2 (Live Antigravity / OpenCode interactive sanity check):** In a live Antigravity App or OpenCode session whose context exceeds `bkit.autoCompactWindow` (or with a lowered temporary `bkit.autoCompactWindow: 100000` in a scratch repo), run a `bkit steps finish` and verify the single `/compact` recommendation appears on `progressLine`, in the step comment, and in `status.jsonl`, and does not repeat on the next step.
- [ ] **Step 3 (Post #690 recheck comment — Grill Q6 / Q2):** Under Q2 default A, the workflow orchestrator posts the drafted plain-markdown comment from `docs/plans/202612/logs/1240-chat-compaction-recommendation/690-recheck-comment.md` onto [#690 — Determine context window and compaction options by host](https://github.com/cbartens/bkit/issues/690) via GitHub MCP before closing the build/ship run; if Q2 is answered B, the owner posts it manually after merge and records the build-boundary exclusion in `Out of Scope`.
