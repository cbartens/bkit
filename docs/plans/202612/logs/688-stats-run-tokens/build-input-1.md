## Session Prompt — this run's, newer than everything below

/bkit-build #688 publish=false

## Issue description — oldest

### Narrative

Two things record what a workflow run cost. The workflow close (`bkit workflows close`) writes each run's `outcome` row to the repo's `.bkit/stats.jsonl`, including a `context` block: the largest context each type of subagent reached. The harvest (`scripts/harvest/bkit-harvest.mjs`, bkit's own checkout only, never shipped) reads every host's chat files and writes `chat` and `run` rows to `harvest/stats.jsonl`. Neither can yet answer what #663 — Workflow prompt process token optimisation — https://github.com/cbartens/bkit/issues/663 and the trial run of #504 — Example project, design to ship: explainer, demo and benchmark — https://github.com/cbartens/bkit/issues/504 need to know:

- **Tokens per workflow run.** `run` rows carry no usage, and a `chat` row totals the whole chat. When design → ship runs in one chat, nothing splits the orchestrator's tokens by phase.
- **Which chat ran which run.** The close knows its chat (`CLAUDE_CODE_SESSION_ID`) but saves nothing about it, so the harvest guesses from the issue number and overlapping times.
- **Did a build agent read the whole plan?** #663 promises it doesn't. `tools.filesRead` is only a count.
- **How much does a fresh agent re-read after a handover?** This is #663's open question. Each agent instance records only its peak context.
- **How long runs wait on the owner.** Run rows have total and active minutes. Nothing records when a run stops for the owner or when the answer comes.

The close and the harvest also count context differently today: the close gives a subagent to a run by when the subagent *started*, and only reads the chat that runs the close. This issue gives both one rule: each model call goes by its own timestamp, and every chat that ran the run is read.

Split of the work: the close records the facts only it knows (which chat ran the run, when the run stopped for the owner, each subagent type's context peak). The harvest does the token arithmetic, because it reads every host and the close can only read Claude Code.

`ctx` is renamed `context` in every output: outcome rows, `bkit stats`, harvest rows and `harvest/stats.md` (owner, 2026-10-25).

Cost stays in tokens. On a subscription a dollar figure is a meaningless estimate, so none is added (owner, 2026-10-24).

### Success Criteria

- `bkit workflows start` writes a `session` row to the run log: a fingerprint of the host's chat id, so a run links to exactly the chats that ran it.
- The close's `context` block counts each subagent model call by its own timestamp, across every chat named on the run's `session` rows.
- Every point where a workflow stops for the owner writes an `owner-pause` row, and each reply writes an `owner-answer` row.
- `ctx` / `ctxPeak` are `context` / `contextPeak` in every output; rows written before the rename still read.
- Each `run` row carries the tokens read and written during that run, split into orchestrator and subagents, even when one chat ran several workflows.
- Each agent instance on a `chat` row records its context at turn 10, and each agent type how often it read a plan file whole or in part.
- Build `run` rows record verify and fix rounds per task group.
- Each `run` row records how long the owner was waited on before it started, and each stop for the owner inside it, with its length.
- `harvest/stats.md` shows per-run tokens, turn-10 context, plan reads and owner waits; `.bkit/jsonl.md` § Examples and `docs/observability.md` § Harvest describe every new field.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| One chat runs design, plan and build in turn | Each turn's usage goes to the run whose start–end window holds the turn's timestamp; nothing is counted twice |
| Two runs' windows both hold a turn | The turn goes to the run that started later |
| A turn falls outside every run's window (chat before `/bkit-design`, between runs) | Not counted to any run; the chat row's total still includes it |
| A subagent's turns span two runs | Each turn goes by its own timestamp, not by when the agent started, in the harvest and in the close's `context` block |
| A run resumed in a second chat | Both chats are on its `session` rows; the close reads both; the harvest splits both |
| A run with no `session` row (older run, or a host whose chat id the engine can't read) | The harvest matches chats by issue and overlapping time, as today |
| `workflows start` resumes the run in the chat already recorded | No second `session` row |
| No chat found for a run, a matched chat records no tokens (Cursor) or no turn times (Antigravity) | Run `usage` is `null` (could not be measured), never `0` |
| Agent instance with fewer than 10 turns | Its `contextAt10` is `null` |
| `Read` on a plan file with `offset` or `limit`, or shell `sed` / `head` / `tail` of one | Counted as a partial read |
| `Read` on a plan file with neither, or shell `cat` of the whole file | Counted as a full read |
| Plan file names `{FID}-plan.md` and `{FID}-plan-{N}.md` under `docs/plans/{YYYYMM}/` | Both count as plan files; designs, run logs (incl. frozen `plan-v*` copies) and other `docs/plans/**` files don't |
| Build run from before task groups (no `group` on its rows) | Falls back to `subPlan` |
| First run of a feature | `waitBeforeMinutes` is `null` |
| A run stopped for the owner with no answer yet | The stop is counted with `open: true` and `minutes: null` |
| A headless run writes `owner-pause`, then resumes in a session and writes it again before asking | One stop: a pause while one is already open is the same stop |
| Rows written before this change | Read as today; the new fields are absent, which means "does not apply"; old `ctx` / `ctxPeak` read as `context` / `contextPeak` |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `workflows start` writes one `session` row per chat, none outside Claude Code | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |
| Close `context` block: per-call timestamps, every session on the run's rows | unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` |
| Outcome rows and `bkit stats` say `context`, never `ctx` | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts`, `.bkit/core/engine/commands/stats.test.ts` |
| One chat, three runs: usage split by turn timestamp, totals match the chat row | unit | `scripts/harvest/bkit-harvest.test.mjs` |
| Turns outside every run window go to no run | unit | `scripts/harvest/bkit-harvest.test.mjs` |
| Session fingerprint picks the run's chats; no fingerprint falls back to issue and time | unit | `scripts/harvest/bkit-harvest.test.mjs` |
| Run with no matching chat, and a Cursor chat, give `usage: null` | unit | `scripts/harvest/bkit-harvest.test.mjs` |
| Agent instance context at turn 10, and `null` under 10 turns | unit | `scripts/harvest/bkit-harvest.test.mjs` |
| Plan reads: full vs partial `Read`, whole-file `cat`, non-plan files ignored | unit | `scripts/harvest/bkit-harvest.test.mjs` |
| Build verify and fix rounds keyed by group id, falling back to `subPlan` | unit | `scripts/harvest/bkit-harvest.test.mjs` |
| Owner wait before a run, and stops inside a run (answered and still open) | unit | `scripts/harvest/bkit-harvest.test.mjs` |
| A schema-2 chat row reads with `context` / `contextPeak` | unit | `scripts/harvest/bkit-harvest.test.mjs` |
| `validateTotals` accepts the new totals and refuses a mismatched one | unit | `scripts/harvest/bkit-harvest.test.mjs` |
| Report shows per-run tokens, turn-10 context, plan reads and owner waits | unit | `scripts/harvest/bkit-harvest.test.mjs` |

### Tasks

- [ ] **Task 1:** `bkit workflows start` appends `{type: "session", workflow, at, platform, session}` to the run log, `session` = `fp:` + the first 12 hex of sha256(`<platform>:<chat id>`), when the host names its chat (Claude Code: `CLAUDE_CODE_SESSION_ID`), unless the run's latest `session` row already has it. **Done when:** a start and a resume in one chat give one row, and a resume in a second chat a second row. **Test first:** `.bkit/core/engine/commands/workflow/workflows.test.ts` `start records the chat that runs the workflow` fails on there being no `session` row.
- [ ] **Task 2:** The close's `context` block reads the closing chat plus every chat on the run's `session` rows, and counts each subagent model call whose timestamp falls in the run: `runs` = subagents with a call in the run, `peak` = the largest of those calls. **Done when:** a subagent that started before the run but called the model inside it counts, and one from a second chat named on a `session` row counts. **Test first:** `.bkit/core/engine/commands/workflow/run-facts.test.ts` `context block counts calls by their own time across the run's chats` fails on the start-time rule.
- [ ] **Task 3:** Before each stop for the owner the workflow writes `"{BKIT}" status row --type=owner-pause --field=reason=<decision|grill|draft>`, and on each reply `--type=owner-answer`: build § Decision Pause (questions and follow-ups, and before a headless handover), design § Grill rounds and its draft check. **Done when:** the rendered build and design workflows carry both rows at every "end turn → wait for answers". **Test first:** `.bkit/core/engine/audits/workflows/` audit `every owner wait writes owner-pause and owner-answer` fails on the rows being missing.
- [ ] **Task 4:** Rename `ctx` → `context` in every output: outcome `context` block (`ContextBlock`), `bkit stats`, harvest `usage.*.context`, `instances[].contextPeak`, report text; the engine's and the harvest's `normalize()` read old names. **Done when:** no written row or report says `ctx`, and a stored schema-2 chat row reads with the new names. **Test first:** `scripts/harvest/bkit-harvest.test.mjs` `a schema-2 chat row reads with context names` fails on `contextPeak` being absent.
- [ ] **Task 5:** Keep each turn's timestamp in the transcript tally for every host that records one; each `chat` row gets `usage.byRun {<run key>: {main, agents}}` (each `{turns, tokens}`) for the runs it ran, matched by `session` fingerprint, else by issue and time; each `run` row gets `usage {total, main, agents}` summed over its chats' `byRun` entries, `null` when a matched chat could not be split or none was found. **Done when:** a chat that ran three workflows gives three run rows whose usage adds up to the chat's in-window total. **Test first:** `scripts/harvest/bkit-harvest.test.mjs` `run usage splits one chat by turn time` fails on run rows having no `usage`.
- [ ] **Task 6:** Record `contextAt10` (context of the agent's 10th model call) on each agent instance in `agents.byAgent.*.instances[]`. **Done when:** an instance with 12 turns carries its turn-10 context and one with 8 turns carries `null`. **Test first:** `scripts/harvest/bkit-harvest.test.mjs` `agent instance records context at turn 10` fails on `contextAt10` being absent.
- [ ] **Task 7:** Record `planReads {full, partial}` per agent type. **Done when:** a build agent that reads the plan once whole and twice by range shows `{full: 1, partial: 2}`. **Test first:** `scripts/harvest/bkit-harvest.test.mjs` `plan reads count full and partial` fails on `planReads` being absent.
- [x] **Task 8:** Key `build.verify` and `build.gapsRemediate` entries by the status rows' `group`, falling back to `subPlan` for older runs.
- [ ] **Task 9:** Add `owner {waitBeforeMinutes, total {stops, minutes}, stops [{minutes, open}]}` to each `run` row: the wait before = the gap since the same feature's previous run's last row; stops = each `owner-pause` to the next `owner-answer`. **Done when:** a plan run starting 50 minutes after design ended shows `waitBeforeMinutes: 50`, and a build with one answered and one open pause shows both stops. **Test first:** `scripts/harvest/bkit-harvest.test.mjs` `run row records owner waits and stops` fails on `owner` being absent.
- [ ] **Task 10:** Add the new totals to `validateTotals`, show per-run tokens, turn-10 context, plan reads and owner waits in `harvest/stats.md`, and update the script's header, `.bkit/jsonl.md` § Examples and `docs/observability.md` § Harvest. **Done when:** a scan of the test home writes a report with all four sections and the docs list every new field. **Test first:** `scripts/harvest/bkit-harvest.test.mjs` `report shows per-run tokens and owner waits` fails on the sections being missing.

### Open Questions & Assumptions

- **Assumption:** the context reached by turn 10 is a fair measure of what a fresh agent re-reads after a handover. #663 names turn 10.
- **Assumption:** Codex, OpenCode, Cursor and Antigravity name no chat id in the environment of the commands they run (nothing in this repo confirms one), so their runs link by issue and time.
- **Decided:** `sed -n` with a range covering the whole file counts as partial; only `Read` without a range and plain `cat` count as full.

### Out of Scope

- Dollar figures.
- Whether the built app meets its brief, or which planted traps were caught. That's the owner's check on the trial, and #504's analysis prompt later.
- Token counts for Cursor, which records none.
- Changing how a Decision Pause behaves: #671 — Decision Pause: headless runs go ahead on the recommendation — https://github.com/cbartens/bkit/issues/671 and #672 — Decision Pause: keep building work that doesn't need the answer — https://github.com/cbartens/bkit/issues/672. The rows here record whatever pauses they leave.
- #526 — Telemetry: record per-workflow OpenCode cost in stats.jsonl — https://github.com/cbartens/bkit/issues/526: Task 5 gives every host that records tokens, OpenCode included, its per-run tokens through the harvest. #526 stays open for anything it asks beyond that.

### References

- #663 — Workflow prompt process token optimisation — https://github.com/cbartens/bkit/issues/663 (success criteria and open question this measures)
- #504 — Example project, design to ship: explainer, demo and benchmark — https://github.com/cbartens/bkit/issues/504 (gap list in comment https://github.com/cbartens/bkit/issues/504#issuecomment-6378781227)
- #668 — Build in task slices: symbol refs per task, 160k cap per agent — https://github.com/cbartens/bkit/issues/668 (task groups, the close's `context` block)
- `.bkit/core/engine/commands/workflow/workflows.ts` (`start`, close's outcome row), `.bkit/core/engine/commands/workflow/run-facts.ts` (`agentContextBlock`), `.bkit/core/engine/commands/analysis.ts` (`computeAgentContext`)
- `scripts/harvest/bkit-harvest.mjs` (`Tally`, `chatRow`, `buildFacts`, `runRows`, `activityIndex`, `scan`, `normalize`, `validateTotals`, `renderReport`)
- `.bkit/jsonl.md` § Examples
- `docs/observability.md` § Harvest — every repo, every chat (bkit repo only)


**Related delivery history:** [#504 — Feature: Demonstrate and benchmark the design-to-ship lifecycle](https://github.com/cbartens/bkit/issues/504).

## Issue comment — posted 2026-10-25T00:00:15.000Z

Built on `dev` and staged with the other uncommitted changes. Nothing is committed yet; it is waiting for review.

**What the close now records**
- `bkit workflows start` (including a resume) writes a `session` status row whenever the chat running the workflow is different from the last one recorded. The row holds a fingerprint of the chat id (`fp:` + 12 hex), never the id itself.
- The close's subagent context block is now `context` (it was `ctx`). It reads the closing chat plus every chat the run's `session` rows name. A model call counts when its own timestamp falls between the run's start and the close. This replaces the old test, which only looked at when each subagent started.
- `bkit-build` (Decision Pause) and `bkit-design` (grill and draft rounds) write `owner-pause` before ending their turn to wait for the owner, and `owner-answer` as soon as the owner replies. A new audit test, `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`, fails if a wait anywhere is missing these rows. Step minutes skip all three new row types.

**What the harvest now computes** (`scripts/harvest/bkit-harvest.mjs`, schema 3)
- Chat rows get `usage.byRun`: the chat's tokens split per run, main chat versus subagents. Each call goes to the run whose time window holds it. A chat belongs to a run when the run's `session` rows name it, or when the repo and issue match and the times overlap.
- Run rows get `usage` (the sum of their chats' shares) and `owner`: each stop with its minutes, whether it is still open, and its reason, plus the minutes since the previous run in the same log. The reason (`decision` / `grill` / `draft`) was not in the spec; I added it.
- Each agent instance gets `contextAt10`. Each agent type gets `planReads {full, partial}`.
- `ctx` is renamed to `context` in every output. Stored schema-2 rows are renamed when read, and stored chats without `byRun` are read again.
- The report gets turn-10 context and plan-reads columns, plus a new "Tokens and owner waits per run" section.

**Known gaps**
- A chat's split across runs is recomputed only when the harvest reads that chat again. If a run's window later grows over a chat that hasn't changed, that chat is not re-split.
- Cursor and Antigravity record no times per call. A run they worked on gets `usage: null`.
- Owner waits after the close (the plan and design "open questions one by one") are not recorded, because they happen after the run has ended.

**Checks:** typecheck, lint, format, table format, unit tier with coverage (6077 tests), integration tier (1560), bats and `pnpm test:harvest` (57) all pass. `slop:delta` fails, but on 6 findings from the 28 local commits not yet pushed to `origin/dev` (e.g. `49a6fbcdb`), none from this change. A dry-run harvest over the real data split 34 chats and gave all 36 runs a usage figure.

## Issue comment — posted 2026-11-24T07:30:43.000Z

2026-11-24 · Tracker organisation

Filed [#688 — Stats: per-run tokens, context, plan reads, owner waits](https://github.com/cbartens/bkit/issues/688) as a **Task** under [#1083 — Area: Progress and project memory](https://github.com/cbartens/bkit/issues/1083) in [v6](https://github.com/cbartens/bkit/milestone/15).

Former parent: [#504](https://github.com/cbartens/bkit/issues/504).

Status: Done · Priority: Medium · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-25T02:23:51.000Z

Filed under [Workflow stats, harvest, audits and documentation](https://github.com/cbartens/bkit/issues/754). The previous Area was [#1083](https://github.com/cbartens/bkit/issues/1083).

[Area ownership decisions and research](https://github.com/cbartens/bkit/issues/1095#issuecomment-7150657738).

<!-- area-ownership-history-20261125 -->

## Issue comment — posted 2026-12-18T06:48:59.000Z

Reopening and moving to `v6.4` under [#1283 — Feature: Close five-host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283).

### Remaining five-host parity gaps on `dev`

`agentContextBlock` (`.bkit/core/engine/commands/workflow/run-facts.ts:1075-1234`), which builds each run's `outcome.context` (`byAgent` peak context), still leaves out Codex and omits subagent peaks on Antigravity and OpenCode even though `.bkit/core/engine/shared/chats.ts` ([#1208 — Record each workflow's host, model and effort from one chat reader](https://github.com/cbartens/bkit/issues/1208)) already reads all of them:

- **Codex is completely missing from `agentContextBlock`:** `ContextHost` supports only `"claude-code"`, `"antigravity"`, and `"opencode"`. Add Codex (`CODEX_THREAD_ID`, rollout + subagent rollout peaks via `shared/chats.ts`).
- **Antigravity and OpenCode record `byAgent.orchestrator` only:** Claude Code records per-subagent peaks, while Antigravity and OpenCode drop subagent peaks even though `shared/chats.ts` already folds subagents with agent names for both hosts.
- **Cursor:** keep cleanly omitted and explicitly documented as a verified host limitation (local Cursor files hold no per-call token counts).

Routed to `next:plan` to bring `outcome.context` to five-host parity.

## Issue comment — posted 2026-12-18T23:38:18.000Z

## Owner plan decisions & revision required before build (2026-12-19)

Per the owner's re-check on [#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283#issuecomment-7856284579), the answers to the `#688` plan's four open questions are:

- **Q1 → Option A (accepted):** Fix Antigravity's packed step-index decoding (`agyRecords`) in this plan (TASK 1).
- **Q2 → Option A (accepted):** Apply `MODEL_ENTRY_AGENT` validation to every `byAgent` key across all four token-recording hosts, Claude Code included.
- **Q3 → Option B (OVERRIDE — plan revision required before `/bkit-build`):** Add `byAgent.orchestrator` for **Claude Code** too, so all four token-recording hosts (Claude Code, Codex, Antigravity, OpenCode) record the exact same `outcome.context.byAgent` shape (`orchestrator` + per-subagent peaks).
  - **Why:** There is no host limitation — `hostContextBlock` (`.bkit/core/engine/commands/workflow/run-facts.ts:1053-1070`) already calls `readChatSync(entry)`, which already returns `chat.main` with timestamps and tokens. Leaving Claude Code as the only token-recording host without `byAgent.orchestrator` introduces an avoidable 3-vs-1 parity gap.
  - **Required plan revision (in `.worktrees/688-stats-run-tokens` / `plan-v2-reviewed.md` before starting `/bkit-build`):** extend TASK 2 (and its Derived Test Matrix + `.bkit/core/.bkit/jsonl.md` update) so the Claude Code branch of `hostContextBlock` also computes `byAgent.orchestrator` from `chat.main` across the run window (using Claude Code's `input + cacheWrite + cacheRead` formula).
- **Q4 → Option A (accepted):** Count Codex's built-in approval reviewer under `codex-guardian`, matching how Claude Code counts built-in subagents (`Explore`, `general-purpose`).

**In-flight note for the [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) manager:** Do not start `/bkit-build #688` on the current `plan-v2-reviewed.md` as-is — revise the plan to include **Q3 = B** first, then build.

## Issue comment — posted 2026-12-18T23:52:35.000Z

## Plan revision: owner answers Q1–Q4 applied

The plan is revised in place to follow your [answers](https://github.com/cbartens/bkit/issues/688#issuecomment-7856454689): Q1=A, Q2=A, Q3=B, Q4=A. The plan is at `docs/plans/202612/logs/688-stats-run-tokens/plan-v2-reviewed.md` on the local branch `feat/688-stats-run-tokens`, commit `04cb8b4e`. The branch has not been pushed, closed or built, so there is no GitHub link yet.

**What changed**

- **TASK 2:** now also records a Claude Code `byAgent.orchestrator` peak. It uses the main chat's calls inside the run window, with Claude Code's `input + cacheWrite + cacheRead` formula. Your code facts checked out: `hostContextBlock` already calls `readChatSync(entry)`, which returns `chat.main` with a time and tokens on each call.
- **TASK 2 tests:** two new first-failing tests.
  - `agentContextBlock records the Claude Code orchestrator peak from the main chat's calls inside the run beside its subagents`
  - `agentContextBlock falls back from a Claude Code block holding only orchestrator and keeps it when no other host gives a block`
  - TASK 2 now has 8 tests in 1 file, and the group 16 tests (caps 10 per task and 25 per group). No task was split.
- **Derived Test Matrix:** two new TASK 2 rows for those tests.
- **TASK 2's `.bkit/core/.bkit/jsonl.md` edit:** now says all four token-reporting hosts (Claude Code, Codex, Antigravity, OpenCode) record `orchestrator` plus subagents. Cursor stays out as a verified limitation; that note moved here from TASK 3.
- **Acceptance Scenario:**
  - A Claude Code line is added to the Process Sketch.
  - Two Edge Cases rows are added.
  - The row about falling back from Claude Code to Codex is widened.
- **Breaking Changes:** Claude Code outcome rows gain an `orchestrator` key, which `bkit stats` merges by key across hosts.
- **Open Questions & Assumptions:**
  - Q1–Q4 are recorded as answered by you. Q3 is settled as B.
  - The confirmation box is left for you.
- **Other sections:** Alternative Approaches, Out of Scope, Suggested Scope Expansion, Reuse Inventory, Architecture, Data Schema and Documentation Updates are updated for the four-host shape.
- **Ledgers:**
  - Deferral `688-oos-claude-code-orchestrator-peak` is closed.
  - Decision `688-non-claude-context-records-orchestrator-and-subagents` is updated to cover Claude Code.

**One new assumption for you to check: what happens when several hosts have peaks**

The Claude Code chat that runs the close almost always calls the model during the run. Today, a Claude Code block with no subagents is empty, so the close moves on to another host the run names. The plan keeps that order:

- A Claude Code block holding only `orchestrator` is written only when no other host gives a block.
- If you would rather the closing Claude Code chat always wins, TASK 2's fallback test and two Edge Cases rows flip.

This follows the existing code (Decision order step 2) and is recorded under Open Questions & Assumptions.

**Renumbering:** none. No task or test was renumbered or renamed.

### Dropped

- The Out of Scope row and the Suggested Scope Expansion entry for a Claude Code orchestrator peak. Your Q3=B makes them part of this plan.
- The Q1–Q4 option lists and their Recommended / Default lines. Your answers replace them.

`bkit tests plan-check --existence=refuse --ledger-rows`: 0 problems, 0 existence findings.

Please review the revision. The plan still stops before Close, and nothing is built until you accept it.

## Plan — docs/plans/202612/688-stats-run-tokens-plan.md — last committed 2026-12-19T00:27:22.000Z

<!-- bkit:anchor
baseSha: 62dc7f4189cbde3547caf874e9ebfd82141ea478
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS

<!-- verdict:end -->

# Stats: five-host subagent context peaks in the close's `context` block — Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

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

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

Two things record what a workflow run cost. The workflow close (`bkit workflows close`) writes each run's `outcome` row to the repo's `.bkit/stats.jsonl`, including a `context` block: the largest context each type of subagent reached.

### Success Criteria

- The close's `context` block counts each subagent model call by its own timestamp, across every chat named on the run's `session` rows.
- **Codex is completely missing from `agentContextBlock`:** `ContextHost` supports only `"claude-code"`, `"antigravity"`, and `"opencode"`. Add Codex (`CODEX_THREAD_ID`, rollout + subagent rollout peaks via `shared/chats.ts`).
- **Antigravity and OpenCode record `byAgent.orchestrator` only:** Claude Code records per-subagent peaks, while Antigravity and OpenCode drop subagent peaks even though `shared/chats.ts` already folds subagents with agent names for both hosts.
- **Cursor:** keep cleanly omitted and explicitly documented as a verified host limitation (local Cursor files hold no per-call token counts).

### Process Sketch

- **WHEN** a Codex chat closes a workflow **→ THEN** `outcome.context` is `{host: "codex", byAgent}`, with `orchestrator` from the main rollout and one entry per subagent type from its subagent rollouts.
- **WHEN** a Claude Code chat closes a workflow **→ THEN** `byAgent` holds `orchestrator` from the main conversation's calls inside the run (input + cache write + cache read) beside one entry per subagent type, and a block holding only `orchestrator` still falls back to another host the run names.
- **WHEN** an Antigravity or OpenCode chat closes a workflow **→ THEN** `byAgent` holds `orchestrator` and one entry per subagent type, and the `recommend-once` counts still count only the orchestrator chats.
- **WHEN** a subagent's calls span the run's start **→ THEN** only its calls timed inside the run count toward its peak.
- **IF** the current Antigravity build stores a call's step indices packed **→ THEN** the call still gets its step's time.
- **IF** a subagent has no agent name, an unsafe one, or only untimed calls **→ THEN** it is filed under `unknown`, or left out with one `[bkit-telemetry]` line.
- **IF** the run ran on Cursor **→ THEN** `outcome.context` is absent, and `.bkit/jsonl.md` names the limitation.

### Concrete Example

**Setup:** The owner runs `$bkit-build 688` in Codex. During the run the main Codex chat spawns `bkit-build-plan-tasks` and `bkit-build-plan-verify` subagents, and Codex's own approval reviewer runs as `codex-guardian` subagents. The run's `status.jsonl` holds a `session` row with `platform: "codex"`.

**Steps:**

1. The build reaches its close, and the orchestrator runs `bkit workflows close`. `hostChat` reads `CODEX_THREAD_ID` and returns `{platform: "codex", id}`.
2. `contextSource` passes the thread id on as `codexThreadId`. `agentContextBlock` lists the Codex chat through `listChatsSync`, and its subagent rollouts come along as members.
3. Each model call inside the run window counts. Its context is `last_token_usage.input_tokens`, which the reader stores as `input + cacheRead`.

**Outcome:** `.bkit/stats.jsonl` gets an outcome row whose `context` passes `validate`, for example `{"host":"codex","byAgent":{"orchestrator":{"peak":244659,"runs":1},"bkit-build-plan-tasks":{"peak":299906,"runs":1},"codex-guardian":{"peak":247384,"runs":47}}}`, plus one entry for each other subagent type. These peaks were read from one real Codex chat on this machine during planning, over the chat's whole life rather than one run window. `bkit stats` then lists these agent types beside the Claude Code ones.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| One chat runs design, plan and build in turn | Each turn's usage goes to the run whose start–end window holds the turn's timestamp; nothing is counted twice |
| Two runs' windows both hold a turn | The turn goes to the run that started later |
| A turn falls outside every run's window (chat before `/bkit-design`, between runs) | Not counted to any run; the chat row's total still includes it |
| A subagent's turns span two runs | Each turn goes by its own timestamp, not by when the agent started, in the harvest and in the close's `context` block |
| A run resumed in a second chat | Both chats are on its `session` rows; the close reads both; the harvest splits both |
| A run with no `session` row (older run, or a host whose chat id the engine can't read) | The harvest matches chats by issue and overlapping time, as today |
| `workflows start` resumes the run in the chat already recorded | No second `session` row |
| No chat found for a run, a matched chat records no tokens (Cursor) or no turn times (Antigravity) | Run `usage` is `null` (could not be measured), never `0` |
| Agent instance with fewer than 10 turns | Its `contextAt10` is `null` |
| `Read` on a plan file with `offset` or `limit`, or shell `sed` / `head` / `tail` of one | Counted as a partial read |
| `Read` on a plan file with neither, or shell `cat` of the whole file | Counted as a full read |
| Plan file names `{FID}-plan.md` and `{FID}-plan-{N}.md` under `docs/plans/{YYYYMM}/` | Both count as plan files; designs, run logs (incl. frozen `plan-v*` copies) and other `docs/plans/**` files don't |
| Build run from before task groups (no `group` on its rows) | Falls back to `subPlan` |
| First run of a feature | `waitBeforeMinutes` is `null` |
| A run stopped for the owner with no answer yet | The stop is counted with `open: true` and `minutes: null` |
| A headless run writes `owner-pause`, then resumes in a session and writes it again before asking | One stop: a pause while one is already open is the same stop |
| Rows written before this change | Read as today; the new fields are absent, which means "does not apply"; old `ctx` / `ctxPeak` read as `context` / `contextPeak` |
| A Codex chat closes the run | `context.host` is `codex`; `orchestrator` = the main rollout's peak; each spawned subagent goes under its `agent_role`, else its `agent_nickname`; Codex's built-in reviewer goes under `codex-guardian` |
| A Codex subagent rollout opens with a copy of its parent's history | The copied calls before `subagent_history_start_ordinal` are not counted for the subagent |
| Codex reports the same response twice in a row (same `total_token_usage.total_tokens`) | Counted once |
| A Codex call's context | `last_token_usage.input_tokens`, which includes `cached_input_tokens`; `cache_write_input_tokens` and output tokens are not added |
| The closing chat is Claude Code with no subagent call in the run, and the run's `session` rows name a Codex chat | The block falls back to the Codex chat, as it already does for Antigravity and OpenCode, even when the closing chat's main conversation called the model inside the run |
| A Claude Code chat closes the run, or a run's `session` rows name a Claude Code chat | `byAgent.orchestrator` = the largest input + cache write + cache read of one main-conversation call timed inside the run, `runs` = main chats with such a call; main calls before the run's start or after the close are not counted; subagents keep their own entries |
| A Claude Code block holds only `orchestrator` and no other host the run names gives a block | The Claude Code block is written with its `orchestrator` entry; with another host's block available, that block wins, as today |
| A run whose `session` rows name only Claude Code | No Codex, Antigravity or OpenCode chat store is opened |
| The current Antigravity build writes a call's step indices packed in `gen_metadata` field 2 | The call's time is its first step's time; the older unpacked form still reads the same |
| An Antigravity `.db` chat whose calls carry times once their packed step indices are read | Its calls go to runs by their own time, so `outcome.models` and the harvest's run `usage` are measured instead of untimed / `null`; the `null` row above still applies to a chat whose calls carry no time |
| An Antigravity conversation known only by its `transcript.jsonl` (no `.db`) | It has no parent link, so it is never folded under the chat that spawned it; a subagent stored that way is not rolled up |
| A subagent with model calls but none timed | Left out of `byAgent`; one `[bkit-telemetry] {host} subagent chat has no timed model calls` line per host and close, however many such subagents; the close continues |
| A subagent whose agent name is missing, or outside `MODEL_ENTRY_AGENT` (letters, digits and `._:-`, 1-128 characters) | Filed under `unknown` on every host, Claude Code included; the dropped name is never logged or written |
| An OpenCode fork that the run's `session` rows or the closing chat name | Counted as the orchestrator; the entry's root session it was forked from is not read (today's behaviour), even when that root calls the model inside the run, so it is neither the orchestrator nor a subagent |
| The primary non-Claude chat's only in-run calls are a subagent's | The block keeps that host with the subagent entry and does not fall back to another host |
| A child session that the run does not name (OpenCode fork or subagent, Antigravity or Codex subagent) | Counted as a subagent under its own agent name |
| `recommend-once` compaction counts on Antigravity and OpenCode | Count orchestrator chats only, exactly as today; subagent peaks never change `windowCrossedAdvised`, `windowCrossedUnadvised` or `sizeUnreadable` |
| The run ran on Cursor | No `context` block; `.bkit/jsonl.md` states that local Cursor files hold no per-call token counts |
| An outcome row with `context.host: "cursor"` or an unknown host | `validate` still refuses it |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md` § Tiers this project has. The other 13 issue rows are already covered on this branch and no task here lands them (see `Open Questions & Assumptions`). The issue row `Close \`context\` block: per-call timestamps, every session on the run's rows` is kept word for word; its Codex detail is the next row.

Plan-added Edge Cases that existing tests already cover, so no row is added for them:

- The copied parent history before `subagent_history_start_ordinal`: `.bkit/core/engine/shared/chats.test.ts` `readChat skips the copied parent history before subagent_history_start_ordinal in a Codex subagent rollout`.
- A duplicate Codex report counted once, and the Codex context formula (`input` + `cacheRead` from `input_tokens` and `cached_input_tokens`): `.bkit/core/engine/shared/chats.test.ts` `readChat reads a Codex rollout and its .zst copy to the same records, with model and effort per turn from turn_context.payload` (its fixture repeats one `token_count` and expects two calls).

The Cursor row and the transcript-only Antigravity row are folded into the `contextSource` / `validate` rows and the Antigravity row below.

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

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. Confirmed by the owner ("yes to all four", relayed by the #1094 manager on 2026-12-19) after https://github.com/cbartens/bkit/issues/688#issuecomment-7856721464.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- **New enum value `codex`** for outcome `context.host` in `.bkit/stats.jsonl`. Rows written before this change stay valid. A bkit release older than this change refuses a `codex` row on append, but appends always run the repo's own engine.
- **New `byAgent` keys on Antigravity and OpenCode rows:** subagent agent types (for example `bkit-build-plan-tasks`, `explore`) appear beside `orchestrator`. `bkit stats` (`computeAgentContext` in `.bkit/core/engine/commands/analysis.ts:252-277`) already reads any key, so its agent table gains rows for these hosts.
- **New `orchestrator` key on Claude Code rows (Q3 B):** every Claude Code outcome row whose main chat called the model inside the run gains `byAgent.orchestrator`. `computeAgentContext` merges `byAgent` across hosts by key, so a Claude Code orchestrator peak (input + cache write + cache read) sits beside the Codex, Antigravity and OpenCode ones (input + cache read) under the same key, as already happens for subagent keys that two hosts share.
- **Renamed key:** a Claude Code subagent whose agent type fails `MODEL_ENTRY_AGENT` is now recorded as `unknown` instead of its raw name (Q2). bkit's own agent names all pass.
- **Antigravity call times (TASK 1 side effect):** Antigravity `.db` calls gain times. A run's `outcome.models` entries for Antigravity therefore count only the calls timed inside the run, instead of every call of a chat whose time span overlaps it. The harvest's run `usage` for those chats changes from `null` to measured values. A chat whose calls still carry no time keeps `null`.
- **New log line:** `[bkit-telemetry] {host} subagent chat has no timed model calls; left out of outcome.context`, at most once per host per close.
- **New `ContextSource` field:** `codexThreadId`. It is internal to the engine, with no public API.

**Sensitive-file changes:** None. The runbook changes no CI workflow, hook, guard, build or release config, secret, or environment file. `dist/` is rebuilt output that `.agents/rules.md` § Engine builds requires in the same change.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above. Confirmed by the owner ("yes to all four", relayed by the #1094 manager on 2026-12-19) after https://github.com/cbartens/bkit/issues/688#issuecomment-7856721464.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption [check this first] — the Codex context formula:** a Codex call's context is `last_token_usage.input_tokens`, which the reader already stores as `input + cacheRead` (`codexRecords`, `.bkit/core/engine/shared/chats.ts:987-999`).
  - **Verified live on this machine during planning:** 442 rollouts from the last eight days (81 main and 361 subagent rollouts, written by Codex `0.176.0-alpha.10`, `0.177.4` and `0.178.0-alpha.5`) hold 34,001 counted `token_count` calls.
  - In every counted call, `cached_input_tokens` ≤ `input_tokens`, `total_tokens` = `input_tokens` + `output_tokens`, `cache_write_input_tokens` is 0, and `input_tokens` stays at or below the line's own `model_context_window` (largest share 95.8%).
  - The 66 lines that broke the `total_tokens` sum were all duplicate reports, which the reader already skips. The engine's own `listChatsSync` + `readChatSync` read one real chat with 65 members, and every call came back timed and with tokens.
  - **Stated limitation:** the formula was not compared with the context figure Codex itself shows, because the installed `codex` CLI (`codex-cli 0.166.0`) is a compiled binary whose formula was not read. If Codex counts the previous response's output tokens as well, its own figure is higher than bkit's by that response's output, which is small next to the input. What breaks if wrong: Codex peaks read slightly low against the 160k cap in `bkit stats`.
- **Assumption [check this first] — orchestrator versus subagent on Codex, Antigravity and OpenCode:** a chat that the run's `session` rows, compaction rows or the closing chat name is the orchestrator. When the run names none of an entry's chats, its root chat is the orchestrator.
  - When the run names a member of an entry but not its root, the root is neither orchestrator nor subagent and is not read, as today. `groupByRoot` (`.bkit/core/engine/shared/chats.ts:748-781`) always puts the root first, with `agent: null`, so the rule needs no parent id on `Member`.
  - Every other member of the entry is a subagent under its own agent name.
  - This keeps today's fork rule (`agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent`). On this machine's `opencode.db`, no child session has agent `build` or `plan`, and no child starts before its own creation time, so no live child is a fork.
  - What breaks if wrong: an OpenCode fork that the run does not name, with calls in the run, shows up as a subagent named after its agent (`build`). A fork of a fork counts its unnamed middle session as a subagent. A run that names a spawned subagent thread instead of its main chat (which `listChats links a Codex chat as read when a run's session fingerprint names one of its spawned subagent threads` shows can happen) leaves the main chat uncounted, as today.
- **Assumption — issue rows already delivered:** issue Tasks 1 and 3-10, and their 13 Derived Test Matrix rows other than the close `context` block row, landed in the October build. The evidence is in `Context`. `bkit tests plan-check` needs exactly one runbook task per matrix row, so those rows are left out instead of being given a task that rebuilds finished work. The issue's Task 2 seeds TASK 2 and TASK 3, and its `DONE WHEN` (a subagent that started before the run but called inside it counts; a second chat named on a `session` row counts) is kept and widened to Codex, Antigravity and OpenCode. What breaks if wrong: a missing October behaviour would stay missing. Check with `git log --oneline -- scripts/harvest/bkit-harvest.mjs`.
- **Assumption — Antigravity conversations known only by transcript:** a conversation found only through `brain/<id>/.system_generated/logs/transcript.jsonl` has no spawner record, so `groupByRoot` can never fold it under its parent. Such a subagent is not rolled up, and `.bkit/jsonl.md` says so. What breaks if wrong: nothing extra is lost, because such a conversation is already a separate entry today.
- **Assumption — tests point Codex at a fixture through `CODEX_HOME`:** `listCodex` reads `CODEX_HOME` when `home` is `os.homedir()` (`chats.ts:1043-1046`), and `agentContextBlock` lists with `os.homedir()`. The Codex tests therefore set `vi.stubEnv("CODEX_HOME", dir)` (or pass it in the spawned CLI's env) instead of adding a `codexDir` option. What breaks if wrong: the tests read the developer's real `~/.codex`. The fixture's unique thread ids keep the assertions exact, but the run is slower.
- **Assumption — a Claude Code block holding only `orchestrator` keeps today's fallback order:** the closing Claude Code chat almost always calls the model inside the run, because it runs the close itself. Today a Claude Code block with no subagent entry is empty, so the close falls back to another host the run names. With Q3 B, that block holds `orchestrator`. The plan keeps the fallback: a Claude Code block counts as having agents only when it holds a subagent entry, and a Claude Code block holding only `orchestrator` is written only when no other host the run names gives a block (`Decision order` step 2: the existing fallback in `agentContextBlock`, `run-facts.ts:1189-1233`, stands; decision `688-non-claude-context-records-orchestrator-and-subagents`). What breaks if wrong: if the owner wants the closing Claude Code chat to win whenever it has an orchestrator peak, a run worked in Codex, Antigravity or OpenCode and closed from Claude Code records only the closing chat's peak, and TASK 2's fallback test and the `Edge Cases` fallback rows flip.
- **Answered by the owner — Q1, fix Antigravity's call times in this plan: A.** The packed step-index reader fix stays in the runbook. Source: #688 comment 7856454689, relayed by the #1094 manager. Decision: `688-antigravity-reads-packed-step-indices`.
- **Answered by the owner — Q2, which agent names may be written into the stats file: A.** The close files every `byAgent` key that fails `MODEL_ENTRY_AGENT` under `unknown`, on all four hosts, Claude Code included. Source: #688 comment 7856454689. Decision: `688-context-agent-keys-bounded`.
- **Answered by the owner — Q3, should Claude Code also record an orchestrator peak: B.** Claude Code records `byAgent.orchestrator` too, so Claude Code, Codex, Antigravity and OpenCode write the same `outcome.context.byAgent` shape (`orchestrator` plus per-subagent peaks). The Claude Code peak uses Claude Code's input + cache write + cache read formula over the `chat.main` calls inside the run window; TASK 2 builds it. Source: #688 comment 7856454689. Decision: `688-non-claude-context-records-orchestrator-and-subagents` (same-key row covering Claude Code); deferral `688-oos-claude-code-orchestrator-peak` is closed.
- **Answered by the owner — Q4, count Codex's built-in reviewer subagent: A.** Codex's reviewer rollouts count under `codex-guardian`, beside Claude Code's built-in subagents. Source: #688 comment 7856454689. Decision: `688-codex-guardian-counted-as-subagent`.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. Confirmed by the owner ("yes to all four", relayed by the #1094 manager on 2026-12-19) after https://github.com/cbartens/bkit/issues/688#issuecomment-7856721464; this covers the assumption that a Claude Code block holding only `orchestrator` is written only when no other host gives a block.

---

## Alternative Approaches & Recommendations

- **Smallest approach (taken):** no design doc exists for this reopen. The owner choice that settles its shape is the 2026-12-18 #688 comment, together with #1283's owner decision of the same day (five-host parity for every feature, limitations documented). The smallest change that meets it extends the three files that already hold the logic:
  - `hostContextBlock` reads every member of an entry instead of only the named or root member.
  - `hostContextBlock`'s Claude Code branch also reads `chat.main`, which it already loads, into `byAgent.orchestrator` (owner answer Q3 B).
  - Codex joins the host lists in `run-facts.ts` and `telemetry.ts`.
  - `agyRecords` reads the packed form of field 2.
  - **Left out:** Cursor (a verified limitation).
  - **Given up:** nothing. No new file, option or dependency is added, and no safeguard, test or log line is dropped.
- **Rejected — a per-host context module (`contextBlocks/{host}.ts`):** splits one 140-line function across four files and gives each host its own fallback rules. `Decision order` step 5: more moving parts, and the per-host differences are two formulas and one compaction state.
- **Rejected — a `codexDir` option on `ListOptions` for tests:** `listCodex` already honours `CODEX_HOME`, which tests can set. `Decision order` step 5: an option used only by tests is an extra moving part (decision `688-codex-context-is-last-input-tokens` records the formula, not this choice).
- **Rejected — reading Antigravity child subagents from the parent's `invoke_subagent` tool responses:** this was the alternative recorded in `1122-antigravity-telemetry-orchestrator-comparable`. `shared/chats.ts` now links children by the spawner field `114.4.3`, which is more direct. `Decision order` step 3 overturns the step-2 pointer, recorded in `688-non-claude-context-records-orchestrator-and-subagents`.
- **Owner approval for departing from decision 1122:** `docs/plans/202611/1122-support-antigravity-jsonl-plan.md:114` records orchestrator-only Antigravity context as an owner decision. The owner's #1283 decision of 2026-12-18 (five-host parity for every feature, limitations documented) and the #688 reopen comment of the same day ask for Antigravity and OpenCode subagent peaks, so this plan follows the owner's later decision rather than an agent overturning the earlier one. Decision row `688-non-claude-context-records-orchestrator-and-subagents` cites both.
- **Rejected — a Codex formula of input + cache write + cache read (the Claude Code formula):** on Codex `input_tokens` already includes the cached part. `Decision order` step 3, from the live check in `Open Questions & Assumptions`.
- **Rejected — leaving Codex's `codex-guardian` reviewer out:** Q4, `Decision order` step 2.
- **Future phase:** a host-parity check that fails when a `Platform` value has no `outcome.context` branch and no `.bkit/providers.md` limitation row. This belongs to #1283's pre-release gate, not this plan. Goal `Checks over instructions`, `Decision order` step 6.

## Out of Scope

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

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| `plannerCalls` accepts negative or overflowing token counts | `docs/deferrals.jsonl` `1122-support-antigravity-jsonl-challenge-low-bkit-core-engine-commands-workflow-run-facts-ts-430` (OPEN, LOW) | Antigravity transcript calls that TASK 2 reads | Keep deferred: TASK 2 does not change how calls are parsed. |
| A partial copy of a host database is left behind when the copy fails | `docs/deferrals.jsonl` `1208-record-each-workflow-challenge-low-bkit-core-engine-shared-chats-ts-278-b8ae86b9` (OPEN, LOW) | `shared/chats.ts` (TASK 1) | Keep deferred: TASK 1 changes the Antigravity record decode, not the copy. |
| Every close copies every host's databases, Cursor `state.vscdb` included | `docs/deferrals.jsonl` `1208-record-each-workflow-challenge-out-of-goal-bkit-core-engine-commands-workflow-run-facts-ts-682-df0d208b` (OPEN, MEDIUM) | `agentContextBlock` host selection (TASK 3) | Keep deferred: TASK 3 keeps the `named(host)` gate, so a Codex chat store is opened only when the run names Codex or its rows name no host at all (`named` is true for every host when the list is empty, `run-facts.ts:1185-1186`). Also an `Out of Scope` row. |
| Per-workflow OpenCode cost | #526 (OPEN) | OpenCode rows of `outcome.context` (TASK 2) | Keep in #526. |
| A pre-release check that every host has an `outcome.context` branch or a recorded limitation | #1283 (OPEN) | `agentContextBlock` host list (TASK 3) | Belongs to #1283's parity gate. Also an `Out of Scope` row. |
| Antigravity subagent and swarm-worker context sizes against `bkit.autoCompactWindow` | `docs/deferrals.jsonl` `1198-compaction-advice-antigravity-workers` (OPEN, LOW), waiting on child-conversation discovery | TASK 2 now discovers Antigravity child conversations at close | Keep deferred; update its blocker text after this build lands. |
| Idle time on Codex, OpenCode, Cursor and Antigravity from chat-reader times | #1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity (OPEN, `v6.4`) — https://github.com/cbartens/bkit/issues/1046; `docs/deferrals.jsonl` `952-idle-time-non-claude-hosts` (TRIAGED) | TASK 1 gives Antigravity `.db` calls the times #1046 reads | Keep in #1046; note on #1046 that its Antigravity coverage depends on TASK 1. |
| Per-workflow token totals over orchestrator and subagent records | #1201 — Record live subscription quota and usage on every workflow run (OPEN), its TASK 5 — https://github.com/cbartens/bkit/issues/1201 | TASK 2's orchestrator-versus-subagent member rule | Keep in #1201, and have it reuse this rule instead of defining a second one. |

## Security & Privacy

- [ ] **New API Route** — not applicable: no route.
- [ ] **New DB Table/Column** — not applicable: no database; one JSONL enum value.
- [ ] **Role-Gated Mutation** — not applicable.
- [ ] **User Input** — applies. Host-file text (agent names from Codex `agent_role` / `agent_nickname`, OpenCode `session_v2.agent`, Antigravity brief agent and Claude Code `agentType`) becomes `byAgent` keys in the committed `.bkit/stats.jsonl`. Each key must match `MODEL_ENTRY_AGENT` or becomes `unknown` (Q2, decision `688-context-agent-keys-bounded`). `validate` still checks `byAgent` values. Tested by the `unknown` row of `Derived Test Matrix` (TASK 2).
- [ ] **PII** — applies. Chat and thread ids never reach the ledger or a log line: `outcome.context` holds agent types and counts only, `session` rows hold fingerprints (`docs/security.md` § PII), and the new log line names the host only. Host chat stores are opened read-only.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable: `CODEX_THREAD_ID` and `CODEX_HOME` are already read and hold no secret.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no package is added or removed; `node:sqlite`, `node:zlib` and the existing `shared/chats.ts` readers cover every read. `package.json` and `pnpm-lock.yaml` stay unchanged.
- [ ] **Dependency Versions:** `pnpm bkit:deps:outdated` (2026-12-18) lists only dev-tool patch or minor gaps: `@vitest/coverage-v8` and `vitest` 5.1.0 → 5.1.2, `oxlint` 1.92.0 → 1.97.0, `oxlint-tsgolint` 7.0.2006 → 7.0.2009, `lint-staged` 17.6.0 → 17.7.0, `prettier` 3.9.10 → 3.10.2, `@types/node` 24.19.2 → 26.6.12, `vite` 6.4.6 → 8.4.2, and `cross-spawn` 7.1.2 → 8.0.0 (runtime, major). None of them touches this change, so none blocks the build. Toolchain: Node `v24.22.0` (has `node:sqlite`), pnpm `10.34.9`. Host CLIs: the installed `codex-cli 0.166.0` is older than the Codex app that wrote this machine's rollouts (`0.176.0-alpha.10` to `0.178.0-alpha.5`). The reader keys on `session_meta` / `token_count` fields that both versions write, so the gap does not block the build.
- [ ] **Existing-Solution Search (reuse over duplicate):** see `Reuse Inventory`. Every capability extends `shared/chats.ts`, `run-facts.ts` or `telemetry.ts`, and no file is new.
- [ ] **User Context:** read access was confirmed on `~/.codex/sessions` and `~/.codex/archived_sessions` (442 recent rollouts), `~/.local/share/opencode/opencode.db` (read-only `sqlite3`) and `~/.gemini/antigravity`, `antigravity-cli` and `antigravity-ide`. No user detail is missing; the owner answered Q1-Q4 (A, A, B, A) in #688 comment 7856454689.
- [ ] **Project Context:** read `docs/decisions.jsonl` rows `1122-antigravity-telemetry-orchestrator-comparable`, `1240-live-context-readers-in-shared-chats`, `668-context-cap-160k` and `1208-record-each-workflow-accepted-task-4`, and `docs/knowledge.jsonl` rows `codex-compresses-old-chat-files-to-jsonl-zst`, `close-reads-every-host-chat-under-home-isolate-home-in-tests` (a test that runs `bkit workflows close` gives it an empty HOME; TASK 3) and `harvest-script-imports-shared-chats-exports-outside-vitest` (run `pnpm test:harvest` after changing `shared/chats.ts`; TASK 1). Also read open `docs/deferrals.jsonl` rows `1122-support-antigravity-jsonl-challenge-low-...-run-facts-ts-430`, `1208-record-each-workflow-challenge-low-...-chats-ts-278-b8ae86b9` and `1208-record-each-workflow-challenge-out-of-goal-...-run-facts-ts-682-df0d208b`. No `docs/failures.jsonl` row is open on these surfaces.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` were assessed through `.agents/docs.md`; see `Documentation Consultation`. The test strategy uses the Unit tier for the readers and the block, and the Integration tier for the real-CLI close, per `docs/testing.md` § Which tier does a behaviour need?.
- [ ] **Prerequisite Plans:** None.

### Conditional

- [ ] **Secrets & Env Vars:** not triggered — no credential. The close reads only `CODEX_THREAD_ID` (already in `HOST_CHAT_VARS`, `run-facts.ts:691-697`) and `CODEX_HOME` (already read by `listCodex`).
- [ ] **Schema State:** `docs/data-schema.md` § Checkout records, row `Outcome context`: the `host` enum gains `codex`. This is a JSONL ledger field, not a database table.
- [ ] **Architecture & UI:** no topology change; files stay in `.bkit/core/engine/shared/`, `commands/workflow/` and `ledgers/` (`docs/architecture.md` § File placement). No UI.
- [ ] **Observability:** one new `[bkit-telemetry]` line for a subagent whose calls carry no time, added to `docs/observability.md` § `[bkit-telemetry]` prefix.
- [ ] **Deployments & Setup:** not triggered — no CI, release or local-setup change.
- [ ] **Notifications:** not triggered — no alert or toast.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — engine files change | `docs/architecture.md` § File placement | covered | None. Every change stays in existing `.bkit/core/engine/` files. |
| technology | `docs/technology.md` | yes — conventions apply | `docs/technology.md` § Execution Hosts, § Conventions | covered | None. Canonical sources plus mirror regeneration, and compiled `dist/` in the same change (`Runtime packages`). |
| security | `docs/security.md` | yes — host file text reaches a committed ledger | `docs/security.md` § PII (`Chat session ID, timings, usage and owner waits`), § Trust boundaries | covered | Chat ids stay fingerprints; this plan writes no raw id. Agent names from host files are bounded by Q2. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has (row `Unit, shell and script checks`, which runs `pnpm test:harvest` outside `bkit:gate:static-unit-integration`), § Where tests live, § Which tier does a behaviour need?, § Test first; `docs/knowledge.jsonl` rows `close-reads-every-host-chat-under-home-isolate-home-in-tests` and `harvest-script-imports-shared-chats-exports-outside-vitest` | covered | Unit for reader and block logic over temporary host-file fixtures; Integration for the real CLI close, with a temporary HOME and a host record under a private `TMPDIR` (TASK 3). `pnpm test:harvest` runs after TASK 1 because the gate does not run it. `@live` is `Not applicable` in this repo, so the live Codex check is a `Manual Verification` step. |
| data schema | `docs/data-schema.md` | yes — outcome `context.host` enum | `docs/data-schema.md` § Checkout records, row `Outcome context` | partial | The enum lacks `codex`; TASK 3 updates the row. |
| observability | `docs/observability.md` | yes — one new log line, and the harvest's Antigravity times | `docs/observability.md` § `[bkit-telemetry]` prefix; § Harvest — every repo, every chat (line 408: run `usage` is `null` when a chat lacks call times "(Antigravity, Cursor)") | partial | No line for an untimed subagent; TASK 2 adds it. Line 408 names Antigravity as untimed; TASK 1 rewrites it. |
| row format | `.bkit/jsonl.md` (source `.bkit/core/.bkit/jsonl.md`) | yes — `outcome.context` field contract | `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields, `outcome` row (line 154) and `chat` row (line 161: `null` = a call has no time, "e.g. Antigravity, Cursor") | partial | Host enum, per-host formulas, subagent rows, the Claude Code `orchestrator` entry (the field says Claude Code records subagents only) and the Cursor limitation need updating; TASK 2 and TASK 3. Line 161's Antigravity example is stale after TASK 1; TASK 1 rewrites it. |
| host catalog | `.bkit/providers.md` (source `.bkit/core/.bkit/providers.md`) | yes — host limitation home | `.bkit/core/.bkit/providers.md` § Antigravity (row `Session + context telemetry`, line 98), § Per-surface compaction behaviour (Cursor row, line 720) | partial | Line 98 says Antigravity child conversations "are not rolled up at close"; TASK 2 rewrites it. The Cursor row records "No local token count" for live size; TASK 3 adds that the close writes no `outcome.context`. |
| capabilities | `docs/capabilities.md` | no — no rule in `scripts/graphify/bkit-graph-drift-rules.json` covers the chat reader (3 rules: managed-version marker, tracker block substitution, Cursor API access) | `docs/capabilities.md` header and `scripts/graphify/bkit-graph-drift-rules.json` | none | None. |
| areas | `docs/areas.md` | no — no responsibility moves | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| deployments | `docs/deployments.md` | no — no release or CI change | none | none | None. |
| setup / noise | `docs/setup.md`, `docs/noise.md` | no — no setup step or signal downgrade | none | none | None. |

## Data Schema Integration

No database table changes. The change writes one field of the existing outcome row in the JSONL ledger `.bkit/stats.jsonl`, and reads host-owned chat stores read-only.

### Data Schema Usage

- **Input (Read):** status `session` rows (`platform`, `session` fingerprint) and `compaction-advice` rows from `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, per `docs/data-schema.md` § Checkout records.
- **Input (Read, host-owned, read-only):**
  - Codex rollouts under `$CODEX_HOME/sessions` and `archived_sessions`: `session_meta.payload.source.subagent`, `token_count` `info.last_token_usage` and `timestamp`.
  - OpenCode `opencode.db` `session_v2.parent_id` / `agent` and `session_message`.
  - Antigravity `conversations/<id>.db` `gen_metadata` and step metadata.
- **Output (Write):** outcome `context` `host`, `byAgent` in `.bkit/stats.jsonl`.

### Data Schema Changes

- **MODIFY:** outcome `context.host` — adds enum value `codex` (`docs/data-schema.md` § Checkout records, row `Outcome context`).
- **MODIFY:** outcome `context.byAgent` on `claude-code`, `codex`, `antigravity` and `opencode` — holds subagent agent types beside `orchestrator`; `orchestrator` is new on `claude-code`, and subagent types are new on the other three. On every host, keys match `MODEL_ENTRY_AGENT` or are `unknown` (Q2). The shape `{peak, runs}` is unchanged, so rows written before this change stay valid.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Antigravity call time from packed step indices | `.bkit/core/engine/shared/chats.ts` | `git grep -n -i "packed" -- '.bkit/core/engine/**/*.ts'` (only git `packed-refs` and tarball hits); `git grep -l "pbFields\|pbAll"` (only `chats.ts`); `docs/capabilities.md` § Architecture — modules (`shared/chats`, no packed-field reader); Node has no built-in protobuf decoder | `pbFields` / `pbAll` in `chats.ts` — decode a varint and a length-delimited field, but not a packed list of varints | EXTEND | `agyRecords` decodes field 2 as varints when `pbAll` returns a Buffer, and keeps the number path for the unpacked form. |
| Subagent peaks on Antigravity and OpenCode | `.bkit/core/engine/commands/workflow/run-facts.ts` | Serena `find_symbol` `hostContextBlock`, `agentContextBlock`, `groupByRoot`, `callsInRun`; references to `agentContextBlock` (`workflows.ts:568-575`, `workflows.ts:2019-2030`); `docs/capabilities.md` | `hostContextBlock` — reads members and computes peaks, but files only named or root members under `orchestrator`; `groupByRoot` in `chats.ts` already folds subagents with agent names | EXTEND | Read every member: the named or root members go to `orchestrator` as today, and the rest go under their agent name. The compaction counts still use orchestrator members only. |
| Claude Code orchestrator peak | `.bkit/core/engine/commands/workflow/run-facts.ts` | Read `hostContextBlock` Claude branch (`run-facts.ts:1053-1070`); `readChatSync` and `ChatContents` in `.bkit/core/engine/shared/chats.ts` (`:138-141`, `:1892-1898`); `callsInRun` (`run-facts.ts:951-973`); `pickWithFallback` / `hasAgents` (`run-facts.ts:1189-1210`); `claudeDir` test helper (`run-facts.test.ts:865-882`) | `readChatSync(entry).main` — the main chat's timed `model-call` records, already loaded and unread; `callsInRun` — already applies the Claude Code formula | EXTEND | The Claude branch passes `chat.main` through `callsInRun` into `byAgent.orchestrator`; `hasAgents` counts a `claude-code` block only when it holds a subagent entry, so the fallback order stays as today. |
| Codex in `outcome.context` | `.bkit/core/engine/commands/workflow/run-facts.ts` | `git grep -n 'claude-code\|antigravity\|opencode\|"claude-code", "antigravity", "opencode"'` (4 hits: `run-facts.ts:975`, `:1225`, `telemetry.ts:669`, `:2173`); `HOST_CHAT_VARS` (`run-facts.ts:691-697`); `listCodex` / `codexRecords` in `chats.ts:946-1080` | `listCodex` + `codexRecords` — list a Codex chat with its subagent rollouts and give timed calls; `contextSource` and `agentContextBlock` leave out Codex | EXTEND | Add `codex` to `ContextHost`, `contextSource` (`codexThreadId`), the primary branch, the fallback lists and the final host loop. |
| `codex` accepted by the stats ledger | `.bkit/core/engine/ledgers/telemetry.ts` | `git grep -n 'CONTEXT_HOSTS'` (definition `telemetry.ts:654` and its one use, `:2167`) | `CONTEXT_HOSTS`, `ContextBlock`, the outcome `context` validator | EXTEND | Add `codex` to the set, the type and the refusal message. |
| Agent-name bound on `byAgent` keys | `.bkit/core/engine/commands/workflow/run-facts.ts` | `git grep -n MODEL_ENTRY_AGENT` (`telemetry.ts:699`, `:2213`; `run-facts.ts:24`, `:1334`, `:1433`) | `MODEL_ENTRY_AGENT`, already imported in `run-facts.ts` and applied to `outcome.models` agents | EXTEND | `hostContextBlock` files a key that fails `MODEL_ENTRY_AGENT` under `unknown`. |
| Log line for an untimed subagent | `.bkit/core/engine/commands/workflow/run-facts.ts` | `grep -n "bkit-telemetry" docs/observability.md` (§ `[bkit-telemetry]` prefix); `log?.(` calls in `hostContextBlock` | The `log` callback `hostContextBlock` already uses for `chats not listed` and `chat not read` | EXTEND | One more `log?.()` call through the same callback. |

## Architecture & Component Changes

Every file below already exists, so no file is added or removed.

**Ledger rows:** `688-codex-context-is-last-input-tokens`, `688-non-claude-context-records-orchestrator-and-subagents`, `688-antigravity-reads-packed-step-indices`, `688-context-agent-keys-bounded`, `688-codex-guardian-counted-as-subagent`, `688-oos-dollar-figures`, `688-oos-trial-brief-check`, `688-oos-cursor-token-counts`, `688-oos-decision-pause-behaviour`, `688-oos-526-opencode-cost`, `688-oos-close-reads-chat-members-once`, `688-oos-skip-members-written-before-run`, `688-oos-claude-code-orchestrator-peak`, `688-oos-1283-context-parity-gate`, `688-oos-harvest-resplit-antigravity-chats`, `1208-record-each-workflow-challenge-out-of-goal-bkit-core-engine-commands-workflow-run-facts-ts-682-df0d208b`, `1198-cursor-live-context-size-source`

### Database Migrations

None — no database. `.bkit/stats.jsonl` rows are validated on append, and earlier rows stay valid.

### Backend — chat reader

#### [MODIFY] `.bkit/core/engine/shared/chats.ts`

- **Existence Check:** exists, 2,049 lines. `agyRecords` is at lines 1632-1719, and the field-2 read is at 1656-1659.
- `agyRecords`: collect the step indices of `gen_metadata` field 2 from both forms. A number is one index (unpacked). A Buffer is a run of varints (packed), decoded the same way `pbFields`' `varint` reads one. A malformed packed run yields no index, so the call stays `time: null` as today, and the reader never throws.
- No exported signature changes.

### Backend — close telemetry

#### [MODIFY] `.bkit/core/engine/commands/workflow/run-facts.ts`

- **Existence Check:** exists, 1,528 lines. `contextSource` is at 671-686, `callsInRun` at 951-973, `ContextHost` at 975, `hostContextBlock` at 1007-1144 and `agentContextBlock` at 1164-1234.
- `ContextSource` gains `codexThreadId?: string`. `contextSource` sets it only when `chat.platform === "codex"` and an id is present; the Claude Code id inherited by a Codex chat is still dropped.
- `ContextHost` adds `"codex"`. `callsInRun` uses `input + cacheRead` for every host except `claude-code`, which already covers Codex. Only its doc comment changes.
- `hostContextBlock` (non-Claude branch, now covering `codex`, `antigravity` and `opencode`):
  - The orchestrator members are the members whose fingerprint `linkedSessions` holds. With none, the entry's first member (its root) is the orchestrator. These feed `byAgent.orchestrator`, `entrySessions` and `peakBySession`, exactly as today.
  - When some member is named but the root (`members[0]`, `agent: null`) is not, the root is skipped: it is neither orchestrator nor subagent, as today.
  - Every other member is a subagent. Its calls in the run go to `byAgent[key]`, where `key` is `member.agent` when it matches `MODEL_ENTRY_AGENT`, else `unknown`. `runs` counts members with at least one call in the run, and `peak` is the largest call.
  - Subagent members with model calls but no timed call log `[bkit-telemetry] {host} subagent chat has no timed model calls; left out of outcome.context` once per host per close, however many there are, with no chat id or agent name.
  - `listChatsSync` for `codex` passes no directory option: `listCodex` resolves `CODEX_HOME` itself.
- `hostContextBlock` (Claude branch):
  - `sub.agent` goes through the same `MODEL_ENTRY_AGENT` check before it becomes a key.
  - `chat.main` (already read by `readChatSync(entry)`) goes through `callsInRun` with host `claude-code`, so its context is input + cache write + cache read. A main chat with at least one call in the run adds 1 to `byAgent.orchestrator.runs`, and `peak` is its largest call. `peakBySession` is not fed, because Claude Code's compaction state is `native` and the `recommend-once` counts never run for it.
- `agentContextBlock`:
  - `hasAgents` counts a `claude-code` block only when it holds a key other than `orchestrator`. A Claude Code block holding only `orchestrator` is returned only when no other candidate host gives a block, so today's fallback order is unchanged.
  - A new primary branch: `src.codexThreadId` → `pickWithFallback("codex", id, ["claude-code", "antigravity", "opencode"])`.
  - `codex` joins every other branch's fallback list and the final host loop, which becomes `["claude-code", "codex", "antigravity", "opencode"]`. A host is still opened only when `named(host)` holds, which is true for every host when the run's rows give no host list (`run-facts.ts:1185-1186`).
  - Because `hasAgents` (`run-facts.ts:1189-1190`) now also sees subagent entries, a primary non-Claude block whose only in-run calls are a subagent's is kept and no longer falls back to another host.
  - Its doc comment lists the per-host formulas, the member roles, the fallback rule above and Cursor's absence.
- Callers `workflows.ts:568-575` and `workflows.ts:2019-2030` pass `contextSource(...)` and need no change.

### Backend — ledger validation

#### [MODIFY] `.bkit/core/engine/ledgers/telemetry.ts`

- **Existence Check:** exists. `CONTEXT_HOSTS` is at 654-658, `ContextBlock` at 660-676 and the validator message at 2173.
- `CONTEXT_HOSTS` and `ContextBlock.host` add `"codex"`. The message reads `outcome context needs host claude-code|codex|antigravity|opencode and a byAgent object`. The `ContextBlock` doc comment states the member roles. `cursor` stays refused.

### Observability

#### [MODIFY] `docs/observability.md`

- **Existence Check:** exists, with § `[bkit-telemetry]` prefix at line 141.
- Adds the untimed-subagent line.

### Built output and mirrors

- `dist/` is rebuilt with `pnpm build` (`docs/technology.md` § Conventions, `Runtime packages`).
- `.bkit/jsonl.md` and `.bkit/providers.md` are re-rendered from `.bkit/core/.bkit/` with `pnpm tsx .bkit/core/engine/cli.ts upgrade`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None. No artifact is replaced. Test cases whose assertion changes are updated in place:

- `UPDATE:` `.bkit/core/engine/commands/workflow/run-facts.test.ts` `drops a Claude Code chat id inherited by a Codex chat` — now also expects `codexThreadId` (TASK 3).
- `UPDATE:` `.bkit/core/engine/ledgers/telemetry.test.ts` `validate accepts outcome context with opencode host and compaction advice counts, keeps legacy rows valid, and rejects unknown host` — `codex` moves from the refused list to the accepted list (TASK 3).
- `agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent` stays unchanged and must still pass: the parent root is not named, so it is not read as the orchestrator, and it is not a subagent either. Its parent's only call is before the run, so the new TASK 2 test `agentContextBlock files a named OpenCode fork's other children as subagents and leaves its unnamed root out` covers a root that calls inside the run.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/knowledge.jsonl` | None — the Antigravity packed-field finding is recorded as decision `688-antigravity-reads-packed-step-indices`. |
| `docs/decisions.jsonl` | Rows `688-codex-context-is-last-input-tokens`, `688-non-claude-context-records-orchestrator-and-subagents`, `688-antigravity-reads-packed-step-indices`, `688-context-agent-keys-bounded` and `688-codex-guardian-counted-as-subagent`, written at plan time. |
| `docs/architecture.md` | None — no topology change. |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | § Checkout records, row `Outcome context`: enum `claude-code\|codex\|antigravity\|opencode`; `byAgent` holds `orchestrator` plus subagent types on all four hosts (TASK 3). |
| `docs/design.md` | None — no UI. |
| `docs/testing.md` | None — the tests follow the existing patterns. |
| `docs/observability.md` | § Harvest — every repo, every chat, line 408: `null` run `usage` applies to a chat whose calls carry no time (Cursor, and Antigravity chats without timed calls), no longer to every Antigravity chat (TASK 1). § `[bkit-telemetry]` prefix: the untimed-subagent line (TASK 2). |
| `.bkit/core/.bkit/jsonl.md` | The `chat` row, line 161: the `null` example no longer names every Antigravity chat as untimed (TASK 1). The `outcome` row, `context?` field: host enum, Codex source and formula (`last_token_usage.input_tokens`), `orchestrator` plus subagent entries on all four token-reporting hosts (Claude Code, Codex, Antigravity, OpenCode), the Claude Code orchestrator source (main transcript) and formula, the member-role rule, the `MODEL_ENTRY_AGENT` key bound, and Cursor's absence as a verified limitation with its reason (four-host shape, Claude Code orchestrator, roles, key bound and Cursor's absence in TASK 2; Codex source, formula and enum value in TASK 3). |
| `.bkit/core/.bkit/providers.md` | § Antigravity, row `Session + context telemetry`: replaces "not rolled up at close" with the spawner-linked rollup and the transcript-only exception. § Per-surface compaction behaviour, Cursor row Notes: `bkit workflows close` writes no `outcome.context`, as a verified limitation (Antigravity row in TASK 2; Cursor row in TASK 3). |

## Rollback Strategy

Code-only — `git revert` sufficient.

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None | No database. |
| **Code** | `git revert {COMMIT}` of the build's squash commit | Outcome rows already written with `host: "codex"` stay in `.bkit/stats.jsonl`. `computeAgentContext` (`analysis.ts:252-277`) reads `byAgent` without checking the host. |
| **Risk window** | None | No migration or deploy step. |

## Agent Execution Runbook

One group within the `bkit.workflows.tasks` caps: 4 tasks and 16 `TEST FIRST` tests (cap 25). TASK 2 has 8 tests in 1 test file (cap 10 tests across 3 files). The issue's Task 2 seeds TASK 2 and TASK 3: its `DONE WHEN` is kept and widened to Codex, Antigravity and OpenCode. Its test, `context block counts calls by their own time across the run's chats`, already passes on Claude Code, so TASK 3 names the Codex version and keeps the original green.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Five-host subagent context peaks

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

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Rebuild `dist/` and re-render the mirrors
  - **UPDATE:** `dist/shared/chats.js`: rebuilt by `pnpm build`
  - **UPDATE:** `dist/commands/workflow/run-facts.js`: rebuilt by `pnpm build`
  - **UPDATE:** `dist/ledgers/telemetry.js`: rebuilt by `pnpm build`
  - **UPDATE:** `.bkit/jsonl.md`: re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/providers.md`: re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **READ:** `docs/technology.md`: § Conventions, rows `Runtime packages` and `Canonical sources`
  - **DEPENDS ON:** 3
  - **READ:** `.bkit/core/engine/audits/templates/compaction-parity.test.ts`: asserts that the core and mirror `### Per-surface compaction behaviour` sections are equal (`:93-106`); it is red from TASK 3's Cursor-row edit until this re-render, so the TASK 3 builder does not chase it
  - **DONE WHEN:** `pnpm build` exits 0 and `dist/` holds the change; `pnpm tsx .bkit/core/engine/cli.ts upgrade` leaves `.bkit/jsonl.md` and `.bkit/providers.md` equal to their `.bkit/core/.bkit/` sources; `bkit check` reports no mirror drift; `.bkit/core/engine/audits/templates/compaction-parity.test.ts` passes
  - **TEST FIRST:** n/a — rebuilt output and re-rendered docs, no behaviour change of their own

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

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

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` (the deepest declared `bkit:gate:*` script that runs tests) and `node dist/cli.js check` pass.
- [ ] **Harvest script:** `pnpm test:harvest` passes. The gate does not run it (`package.json:84`), and TASK 1 changes `shared/chats.ts` output that `scripts/harvest/bkit-harvest.mjs` imports (knowledge row `harvest-script-imports-shared-chats-exports-outside-vitest`).
- [ ] **Test Synchronization:** no E2E suite exists (`docs/testing.md` § Tiers this project has). `agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent` and `context block counts calls by their own time across the run's chats` stay unchanged and green.
- [ ] **Build Configuration:** the new tests sit in existing `*.test.ts` / `*.integration.test.ts` files, which `tsconfig.json`'s `exclude` (`**/*.test.ts`, which also matches `*.integration.test.ts`) keeps out of `dist/`.
- [ ] **Unit (`.bkit/core/engine/shared/chats.test.ts`, `.bkit/core/engine/commands/workflow/run-facts.test.ts`, `.bkit/core/engine/ledgers/telemetry.test.ts`):** the TASK 1-3 rows of `Derived Test Matrix`. Host fixtures are written to temporary directories, Codex is pointed at them with `vi.stubEnv("CODEX_HOME", dir)`, and each `agentContextBlock` test passes an explicit `hosts` list, so no test reads the developer's own chat stores.
- [ ] **Integration (`.bkit/core/engine/commands/workflow/workflows.integration.test.ts`):** the real-CLI Codex close, with a temporary repo, a temporary HOME, a temporary `CODEX_HOME`, a Codex host record under a private `TMPDIR`, and the other host chat variables removed from the env.
- [ ] **Apply local migrations:** not applicable — no database.
- [ ] **Run all tests:** `pnpm test:coverage:unit` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Live Codex chat:** on a machine with Codex rollouts, call `agentContextBlock` through `pnpm tsx` with `codexThreadId` set to a recent main thread and a window covering it. The block shows `host: "codex"`, an `orchestrator` peak at or below that thread's largest `last_token_usage.input_tokens`, and one entry per subagent type its rollouts name.
- [ ] **Live Antigravity store:** run the same call with `conversationId` set to a recent Antigravity 2.0 conversation that spawned subagents. `orchestrator` and the subagent types show non-zero peaks, where planning measured 0 timed calls before TASK 1. Also time one real `bkit workflows close` on that machine: TASK 2 reads every chat member a second time after `modelsBlock` (each OpenCode read copies the whole `opencode.db`, and planning counted about 240 subagent conversations per Antigravity chat), so record the close duration before and after the change.
- [ ] **Dogfood:** `pnpm build`, then `node dist/cli.js` in a fresh scratch consumer: run `workflows start` and `workflows close` from a Codex shell (`CODEX_THREAD_ID` set). `.bkit/stats.jsonl` then holds an outcome row with `context.host: "codex"`, and `node dist/cli.js stats` lists its agent types.
- [ ] **Codex's own context figure (stated limitation):** compare one bkit Codex peak with the context figure Codex shows for the same turn. A gap about the size of the previous response's output confirms that Codex counts output, and the decision row `688-codex-context-is-last-input-tokens` then needs a same-key update.
- [ ] **Cursor:** close a run from a Cursor shell. The outcome row has no `context`, and `.bkit/jsonl.md` names the reason.
