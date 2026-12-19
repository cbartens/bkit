## Session Prompt — this run's, newer than everything below

/bkit-plan #688 publish=false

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
