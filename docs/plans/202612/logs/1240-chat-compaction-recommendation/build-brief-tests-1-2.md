# Brief: group 1 — Live context-size readers and once-per-chat compaction advice at `steps finish` (tests)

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

- Group 1: Live context-size readers and once-per-chat compaction advice at `steps finish` — this group
  - TASK 1: Add shared token parsers and bounded live context-size readers for Antigravity and OpenCode — done
  - TASK 2: Register the `compaction-advice` moment row, CLI refusal, `MARK_ROWS` / `HELPER_SOURCES` parity, and build the leaf host lookup and fail-open advice module — done
  - TASK 3: Wire compaction advice into `bkit steps finish`, isolate test env, rebuild `dist/` for Group 1, and document status/observability contracts — no tests to write (code step still open)
  - TASK 7: Rewrite the Task 3 `steps done` / `steps gate` silence test fixture to call a `steps done`-allowed step — open
- Group 2: Close-time counts, `bkit stats` mid-step flag, and per-host `providers.md` parity — next
  - TASK 4: Extend telemetry schema, close-time per-fingerprint peaks, OpenCode context support, and undelivered warning — open
  - TASK 5: Print compaction counts and the `> 1/5` mid-step hook flag in `bkit stats`, guard empty-`byAgent` agent peaks, and update telemetry/observability docs — open
  - TASK 6: Document the per-host compaction table in `providers.md`, add the core+mirror parity test, draft `#690` comment, rebuild `dist/`, upgrade mirrors, refresh graph, and verify hosts on a scratch consumer — open

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Rewrite the Task 3 `steps done` / `steps gate` silence test fixture to call a `steps done`-allowed step
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: in `steps finish advises on an over-window fixture while steps done and steps gate stay silent`, replace `--step=build-plan-verify` (which `steps.ts:2503-2509` intentionally refuses via `steps done`) with a `steps done`-allowed step (such as `build-plan-tasks`), keeping the assertions that `steps finish` advises on the over-window fixture while `steps done` and `steps gate` succeed without emitting compaction advice or writing `compaction-advice` rows
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `steps finish advises on an over-window fixture while steps done and steps gate stay silent` in `.bkit/core/engine/commands/workflow/steps.test.ts` passes and discriminates `steps finish` advising vs `steps done` and `steps gate` staying silent
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish advises on an over-window fixture while steps done and steps gate stay silent` fails on `steps finish` not advising on the fixture or `steps done` / `steps gate` emitting compaction advice or writing `compaction-advice` rows

<!-- bkit:task 7 end -->

### Earlier tasks this group depends on

- TASK 3 (group 1, no tests to write (code step still open)): Wire compaction advice into `bkit steps finish`, isolate test env, rebuild `dist/` for Group 1, and document status/observability contracts — `.bkit/core/engine/commands/workflow/steps.ts`, `vitest.setup.ts`, `docs/data-schema.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/workflows.md`, `docs/observability.md`, `dist/cli.js`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `steps finish` appends the recommendation sentence (handling omitted `--number` fallback) to the step comment and `progressLine`, and commits the `compaction-advice` row in the step commit | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| `steps finish` carries an unposted advice sentence (`posted: false`) preserving its original step label from a non-posted or failed-post step to the next posted step comment and writes `delivered` without repeating `progressLine` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| `steps finish` emits compaction advice on an active over-window chat and skips it when a rebase is paused or `BKIT_COMPACTION_ADVICE=off` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| `steps finish` writes one `unreadable` row and one `[bkit-steps]` stderr line per chat without changing exit code or commit | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| `steps finish` fails open when compaction advice throws, emitting the `[bkit-steps] compaction advice error (fail-open):` stderr line while keeping step exit code, comment, and commit intact | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| On the same over-window fixture where `steps finish` emits compaction advice, `steps done` and `steps gate` emit no recommendation and write no `compaction-advice` rows | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| `steps finish advises on an over-window fixture while steps done and steps gate stay silent` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 7 |

### Planned tests taken over from earlier tasks

- TASK 7 `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish advises on an over-window fixture while steps done and steps gate stay silent` — taken over from TASK 3; rewrite that test case so it fails until this task's code exists
