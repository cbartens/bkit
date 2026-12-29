## Session Prompt — this run's, newer than everything below

/bkit-build #952 publish=false

## Issue description — oldest

### Problem

The in-repo stats can say how long a run took on the clock, but not where the time went. A 2,977-minute build and a 313-minute build cannot be compared without reading their `status.jsonl` by hand, because the totals mix five different things:

1. Agents working
2. Tests running
3. Waiting for the machine-wide `tests` lock while another build's tests run
4. Waiting for the owner at a Decision Pause
5. Nothing happening: laptop asleep, or the session closed and resumed later

This hid the slowdown in [#951 — Build: repeat whole-feature checks re-check everything, costing hours](https://github.com/cbartens/bkit/issues/951). It also leaves no evidence for how many builds to run at once.

**What is recorded today, and the gaps:**

<!-- prettier-ignore -->
| Time kind | Recorded? | Gap |
| --- | --- | --- |
| Wall clock per run | `outcome.time.totalMinutes` | none |
| Per step | `outcome.steps.byStep[*].totalMinutes` = the time since the status row before it (`stepsBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`) | Includes every other kind below, so it is wall clock per step |
| Owner wait | `owner-pause` and `owner-answer` rows exist with timestamps | `MARK_ROWS` skips them, so the wait lands inside `build-decision`. One run shows `build-decision` = 2,056.8 min, nearly all of it waiting. Never reported apart in `.bkit/stats.md` |
| Test run time | Only `build-run-tests` writes a `test-run` row, with an end time but no start or duration | Tests run inside verify, tests-red, tasks and group-gate steps are not recorded at all |
| Lock wait | Not recorded. `scripts/ci/bkit-machine-lock.sh` prints `⏳ … is waiting` to stderr only, and keeps only the last held time per checkout in `<lock>.last`, overwritten each run | A run that gives up waiting (exit 75) and re-runs is invisible. Example, 803's log: "the first run exited 75 while it waited on the tests lock held by `.worktrees/914-build-planned-test`, so I ran it again" |
| Idle / suspended | Not detected. `session` rows mark a resume, but `stepsBlock` does not use them | Sleep or an overnight gap is charged to whichever step finishes next. One run shows `build-run-tests` = 954.9 min and `build-close-workflow` = 308.9 min |
| Machine-wide view | None | Nothing shows how busy the `tests` lock was while several builds ran, or how long each build waited on the others |

**The harvest is closer but does not fill the gap.** `scripts/harvest/bkit-harvest.mjs` computes `activeMinutes` from chat event times, treating any gap over `IDLE_GAP_MS` (5 min) as idle. Its last run here was 3 Nov, and it shows how much wall clock is not work: one build has 4,800 minutes total and 384 active. But:

- It runs on request and across repos, not at workflow close, so `.bkit/stats.md` never shows it.
- From reading `activeSpans`, a single tool call longer than 5 minutes produces no events while it runs, so a long test gate or lock wait would count as idle rather than as testing or queueing. This has not been tested.
- It cannot tell lock waits from test runs, because neither leaves a record.

### Outcome

Every build `outcome` row, and `bkit stats` / `.bkit/stats.md`, splits each run's wall clock into **agent work, tests, lock wait, owner wait and idle**. The five parts add up to the total. The same split exists per step, so a slow step can be told apart from a step that waited.

A machine-level view shows how busy the `tests` lock was and how long runs queued for it. That gives evidence for how many builds to run at once and whether `BKIT_TEST_SLOTS` should change.

### Success criteria

- An outcome row carries the five-way split, per run and per step, and the parts sum to `time.totalMinutes` (within rounding).
- Owner wait equals the sum of `owner-pause` → `owner-answer` gaps, and is no longer counted inside `build-decision`'s work time.
- Every test run inside a workflow step records its start, end and lock wait, including runs that gave up waiting (exit 75).
- A gap with no activity (laptop asleep, session closed) is counted as idle, not charged to the next step.
- `.bkit/stats.md` shows median and p90 per kind for build runs, plus the `tests` lock's busy share and total queue time over the reporting window.

### Constraints and non-goals

- One definition of each time kind: the harvest and the in-repo stats compute it the same way ("One runner, two callers" in `.agents/rules.md`).
- No change to how workflows run or gate; this is measurement only.
- Shipped surface stays stack-agnostic: the lock-wait record must work for any consumer that adopts the machine lock template.
- Waiting *between* runs on one issue is [#942 — Harvest report: show waiting time and issue-to-ship days per issue](https://github.com/cbartens/bkit/issues/942), not this issue.

### Open questions

- Where should the lock record its waits? Options: a status row (the wrapper would need the run's status file, for example via an env var the step sets), or a machine-wide ledger beside the lock files that the stats join by checkout and time.
- How should idle be detected? Options: a gap threshold between engine-call rows (subagents make no engine calls while they work, so it may misfire), session rows, or macOS sleep and wake records (`pmset -g log`, not portable).
- Should the concurrency guidance be a number in the docs, or a `bkit stats` line computed from the lock's measured busy share ("the tests lock was busy 85% of the time with 5 builds; queueing starts at about N")?
- Does the split need history? Older rows cannot be re-derived for lock waits or test time, so the split would start from the release that adds it.

### Scope clarification

Owner decision, 9 December 2026: keep the reviewed timing plan here, including failed-run causes and the timing figures in the generated report. The counting, failure classification and report freshness findings from the 4 December audit are tracked in [#1203 — Workflow stats miscount repeats, mix flaky tests and go stale](https://github.com/cbartens/bkit/issues/1203).

### References

- `.bkit/core/engine/commands/workflow/run-facts.ts` — `stepsBlock`, `MARK_ROWS`
- `scripts/ci/bkit-machine-lock.sh` — the `tests` lock wrapper and its `.last` held-time file
- `scripts/harvest/bkit-harvest.mjs` — `activeSpans`, `IDLE_GAP_MS`
- `.bkit/workflows.md` — `BKIT_TEST_SLOTS`; `docs/decisions.jsonl` key `724-tests-lock-fixed-slots-not-live-load`
- [#951 — Build: repeat whole-feature checks re-check everything, costing hours](https://github.com/cbartens/bkit/issues/951)
- [#942 — Harvest report: show waiting time and issue-to-ship days per issue](https://github.com/cbartens/bkit/issues/942)
- [#845 — Stats review](https://github.com/cbartens/bkit/issues/845)
- [#688 — Stats: per-run tokens, context, plan reads, owner waits](https://github.com/cbartens/bkit/issues/688)
- [#928 — Tests lock: a hung run holds it forever, so every push waits](https://github.com/cbartens/bkit/issues/928) — in flight and editing `scripts/ci/bkit-machine-lock.sh`
- [#750 — Workflow optimisation](https://github.com/cbartens/bkit/issues/750)

## Issue comment — posted 2026-11-15T02:34:40.000Z

Together with 
Harvest report: show waiting time and issue-to-ship days per issue #942

## Issue comment — posted 2026-11-17T02:30:47.000Z

Two findings from [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012) belong with this issue (T1 and U2). They are not filed separately.

**Tokens (T1).** The harvest (`pnpm harvest`, `scripts/harvest/bkit-harvest.mjs`) already counts tokens per chat and per workflow run. What is missing is that it runs.

- It runs on request and last ran 2026-11-03.
- Claude Code deletes chat files after 30 days, so a run not harvested in that time is lost for good.
- `bkit stats` and `.bkit/stats.md` show each agent's peak context and no token total. 0 of 130 `outcome` rows in `.bkit/stats.jsonl` carry a token field. **[re-counted]**
- Proposed: improve the harvest here, not add a second token count to the engine. Run it on a schedule shorter than 30 days, and show its per-run token medians beside the time split.

**Why a run failed (U2).** One run in three does not finish, and the failure row says neither where nor why.

- Build 22 of 55, ship 10 of 24, plan 11 of 39. **[read by the auditor]**
- `bkit workflows fail` already accepts `--step-number`, `--step-title` and `--error`. All 51 `workflow-failed` rows hold only `type`, `workflow`, `at`. **[re-counted]**
- A failed run writes no `outcome` row, so `bkit stats` cannot show a failure rate.
- The auditor rebuilt the causes by hand. The last step before a failure was most often `build-tests-red` (6), `plan-close-workflow` (5), `ship-deferred-sweep` (4).
- Proposed: write the step and a closed-list `cause` on the row, append an `outcome` row with `ending:"failed"`, and add a failed-runs line to `bkit stats`.

Related: [#845 — Stats review](https://github.com/cbartens/bkit/issues/845), [#942 — Harvest report: show waiting time and issue-to-ship days per issue](https://github.com/cbartens/bkit/issues/942).

## Issue comment — posted 2026-11-17T11:36:53.000Z

Owner decisions for this issue, 2026-11-17 (v6.3 run). The six open choices are settled as follows, and the issue goes to a plan run, not a design run:

1. Lock waits: the tests lock writes each wait to its existing status file and the engine reads it (in line with decision `966-tests-lock-outcome-by-status-file`).
2. Idle time comes from session resume marks, not from gaps between engine calls, because subagents make no engine calls while they work.
3. The advice on how many builds to run at once is a line `bkit stats` computes from the measured busy share, not a number in the docs.
4. The split starts with the release that adds it. Older rows stay unsplit.
5. No harvest schedule is built here. It becomes its own issue.
6. A failed run gets an `outcome` row with `ending:"failed"` and a `cause` from a fixed list, which the plan run draws from the existing failure paths.

Migration approved: an unedited old `scripts/ci/bkit-machine-lock.sh` is replaced, an edited one is kept and warned about, with a test on the old shape and a row in `docs/migrations.md`.

## Issue comment — posted 2026-11-18T07:10:31.000Z

**Owner answer, 2026-11-18: idle time is read from the run's chat transcripts at close.** This replaces point 2 of the decisions comment of 2026-11-17 above. The other five points stand.

What is now decided:

- When a workflow closes, the engine reads the run's chat transcripts and counts a gap over 5 minutes between chat events as idle. This is the rule the harvest already uses (`IDLE_GAP_MS` in `scripts/harvest/bkit-harvest.mjs`).
- Recorded test, lock-wait and owner-wait time counts as not idle, because one long tool call leaves no chat events while it runs.
- The first build measures Claude Code runs only. A run on another host records idle as `null` ("not measured"), never 0, and `bkit stats` says how many runs measured idle.
- The other hosts are their own issue, filed at the owner's request: "Stats: measure idle time on Codex, OpenCode, Cursor and Antigravity runs" (https://github.com/cbartens/bkit/issues/1046).

Why point 2 was reopened: a `session` row is not a resume mark. `recordChat` (`.bkit/core/engine/commands/workflow/workflows.ts`) writes one only when a workflow starts, only when the chat differs from the run's last `session` row, and only on Claude Code. A laptop that sleeps, or an owner who returns hours later in the same chat, writes no row. Of 138 runs under `docs/plans/*/logs/`, 55 have no `session` row and 6 have more than one, so session rows would have reported almost no idle time.

Decision row: `952-idle-time-from-chat-transcripts-at-close` in `docs/decisions.jsonl`.

Route: the label moves from `next:design` to `next:build`. The work is planned as three builds, each on its own: failed runs record their step and cause; the time split in the engine; the lock-wait record with the `scripts/ci/bkit-machine-lock.sh` change and its migration. None has started.

## Issue comment — posted 2026-11-24T07:42:50.000Z

2026-11-24 · Tracker organisation

Filed [#952 — Stats: split build time into work, tests, lock waits and owner waits](https://github.com/cbartens/bkit/issues/952) as a **Task** under [#1083 — Area: Progress and project memory](https://github.com/cbartens/bkit/issues/1083) in [v6.4](https://github.com/cbartens/bkit/milestone/20).

Former parent: [#750](https://github.com/cbartens/bkit/issues/750).

Status: Backlog · Priority: Medium · Size: L.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-25T02:24:18.000Z

Filed under [Workflow stats, harvest, audits and documentation](https://github.com/cbartens/bkit/issues/754). The previous Area was [#1083](https://github.com/cbartens/bkit/issues/1083).

[Area ownership decisions and research](https://github.com/cbartens/bkit/issues/1095#issuecomment-7150657738).

<!-- area-ownership-history-20261125 -->

## Issue comment — posted 2026-12-01T07:52:31.000Z

2026-12-01 · Opening-round owner decision (`952-single-issue-plan-with-three-task-groups`): keep `#952` as a single issue (relabeled `next:plan`) and run `/bkit-plan` with three cohesive task groups covering failed-run `cause`, engine time split + Claude transcript idle reader, and lock-wait recording + `bkit-machine-lock.sh` migration.

## Issue comment — posted 2026-12-01T13:59:32.000Z

Landed the reviewed 3-group `/bkit-plan` for [#952 — Stats: split build time into work, tests, lock waits and owner waits](https://github.com/cbartens/bkit/issues/952) locally on `dev` at `44d9e3b69` (unpushed while v6.3 builds; worktree and branch pruned).

- **Plan:** `docs/plans/202612/952-stats-split-build-plan.md` (3 cohesive task groups / 10 tasks / 27 `TEST FIRST` tests per owner decision `952-single-issue-plan-with-three-task-groups`)
- **Verification:** Independent review (`rev-952-2`) **PASS** (0 CRITICAL, 0 HIGH, 0 MEDIUM; aligned with `#1102` single-line `summary` on `ending: "failed"` outcome rows and `#1002`); `bkit tests plan-check --existence=refuse --ledger-rows` = 0 problems / 0 existence findings; Prettier & Vale 0 errors; `ledger-integrity.test.ts` 31/31 passed.
- **Open Questions:** None unresolved (all 6 design questions settled by owner; 3 assumptions recorded). Ready for `/bkit-build #952`.

## Issue comment — posted 2026-12-04T01:30:09.000Z

**2026-12-04 — two stats findings from the Project goals audit folded in here.** Source: [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012). Both are about the numbers `bkit stats` reads being wrong or stale. That is the same ground as splitting build time, so they belong with this work rather than in an issue of their own.

**E6. The friction and failures ledgers can't answer the questions they exist for.**
- `owner-pause/build.decision` has 90 rows, but its stored `recurrenceCount` reads 29, because each worktree counts from its own copy of the ledger.
- 107 of 265 friction rows copy `owner-pause` rows that the status log already holds.
- Friction rows stay OPEN after the fix ships, and no updater prompt exists for friction.
- In the failures ledger, the closer's `by` overwrites the finder's. So "which step catches bugs?" can't be answered.
- 123 of 278 failures entries are flaky tests, mixed in with real bugs.
- Proposed change:
  - Count rows per key when the query runs, instead of storing a count.
  - Carry the first writer forward as `firstBy`.
  - Put `pauses` and `waitMinutes` on the `outcome` row.
  - Give flaky tests their own line in `bkit stats`.
- Size M, priority Medium.

**H4. `.bkit/stats.md` is a committed report that nothing regenerates.** It shows about a quarter of the evidence.
- Proposed change: either `bkit workflows close` rewrites it in the commit that appends the `outcome` row, or we stop committing it.
- Size S, priority Low.

## Issue comment — posted 2026-12-09T00:22:36.000Z

9 December planning review. The timing split, failed-run causes and timing figures remain in scope. The counting and report-freshness findings are tracked on [#1203 — Workflow stats miscount repeats, mix flaky tests and go stale](https://github.com/cbartens/bkit/issues/1203). Group 3 currently asks Task 7 to copy working-tree bytes as the v6.2.0 fixture, but the current template matches v6.3.0. Recover the v6.2.0 fixture from its tag and check the current released baseline in Tasks 7 and 9. Keep the exact-byte rule for untouched copies. The board shows In review.

## Issue comment — posted 2026-12-09T06:21:42.000Z

The reviewed plan landed on local `dev` at `54bf4927af43f2f53c1a8b6b67fc95785b1857c9`. The refreshed candidate passed strict plan and ledger validation, whitespace, Prettier, Vale and the two targeted test suites. This records the local planning close.

## Issue comment — posted 2026-12-10T23:21:33.000Z

Plan adjusted for [#1208 — Record each workflow's host, model and effort from one chat reader](https://github.com/cbartens/bkit/issues/1208), which adds one shared module, `.bkit/core/engine/shared/chats.ts`, for opening host chat files.

- **Changed:** in `docs/plans/202612/952-stats-split-build-plan.md` Task 5, if `shared/chats.ts` already exists when this builds, `claudeChatTimestamps` takes its timestamps from that reader and does not open chat files itself. Commit 089a44b50 on `dev` (not pushed).
- **Not blocked:** this issue stays Ready. If it lands first, #1208 moves `claudeChatTimestamps` onto the shared reader. Either order ends with one module reading chat files.
- Nothing else in the plan changed.

## Plan — docs/plans/202612/952-stats-split-build-plan.md — last committed 2026-12-15T04:20:29.000Z

<!-- bkit:anchor
baseSha: 525787f01a66df5a400b5929a0850e3175eff1bc
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.2.0
-->

Verdict: PASS
<!-- verdict:end -->

Verdict: PASS
<!-- verdict:end -->

# Stats: Split Build Time Into Work, Tests, Lock Waits, Owner Waits and Idle Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

`.bkit/stats.jsonl` and `bkit stats` currently report only total wall-clock minutes per workflow run (`outcome.time.totalMinutes`) and per step (`outcome.steps.byStep[*].totalMinutes`), mixing agent work, test execution, `tests`-lock queue waits, owner waits at decision pauses, and idle gaps (such as a sleeping laptop or a closed session resumed hours later). In addition, failed workflow runs (`bkit workflows fail`) write a bare `{ type: "workflow-failed", workflow, at }` status row with no step, no failure cause, and no `outcome` row in `.bkit/stats.jsonl`, leaving failure rates and failure causes invisible in `bkit stats`.

Per the settled owner decisions (`952-single-issue-plan-with-three-task-groups`, `952-idle-time-from-chat-transcripts-at-close`, and `966-tests-lock-outcome-by-status-file`), this plan delivers `#952` in three cohesive task groups:

- **Group 1 — Failed-run outcomes and causes:** Record the failing step and a closed-list `cause` on `workflow-failed` status rows, append an `outcome` row with `ending: "failed"` and `cause` to `.bkit/stats.jsonl`, and report failed-run counts, rates, and causes in `bkit stats`.
- **Group 2 — Five-way time split, Claude transcript idle reader, and concurrency advice:** Split per-run and per-step wall-clock minutes into `agentWork`, `tests`, `lockWait`, `ownerWait`, and `idle` using one shared time-split module called by both the engine and `scripts/harvest/bkit-harvest.mjs`; read Claude Code chat and subagent transcripts at run end (`IDLE_GAP_MS = 5 min`, recording `idle: null` on other hosts); and add build per-kind median/p90 tables plus a measured `tests`-lock busy-share, queue-time, and concurrency advice line to `bkit stats`. Older rows stay unsplit, and no harvest schedule is built here.
- **Group 3 — Lock-wait status-file timings and machine-lock migration:** Extend `.bkit/templates/scripts/ci/bkit-machine-lock.sh` and `scripts/ci/bkit-machine-lock.sh` to write wait duration, hold duration, and slot count to `LOCAL_STACK_LOCK_STATUS_FILE` on acquired, gave-up (exit 75), refused (exit 73), and held-too-long (exit 124) runs; emit `test-span` timing status rows from every engine test and push lock wrapper inside workflow steps; and ship an idempotent `bkit install` / `bkit upgrade` migration replacing unedited shipped copies, keeping and warning on edited copies, testing on old shapes, and registering the migration in `docs/migrations.md`.

The 9 December owner clarification keeps timing, failed-run causes, and timing figures in this plan. Ledger recurrence counting, first-writer attribution, flaky-test classification, and automatic report freshness remain in [#1203 — Workflow stats miscount repeats, mix flaky tests and go stale](https://github.com/cbartens/bkit/issues/1203). Task 10 regenerates the report for this feature; it adds no automatic regeneration policy.

**Workstream Dependencies:** None (`952-single-issue-plan-with-three-task-groups` plans the whole issue in build order: Group 1 → Group 2 → Group 3).

**Related Issues:**

- #952 — Stats: split build time into work, tests, lock waits and owner waits (open) — https://github.com/cbartens/bkit/issues/952
- #951 — Build: repeat whole-feature checks re-check everything, costing hours (referenced) — https://github.com/cbartens/bkit/issues/951
- #942 — Harvest report: show waiting time and issue-to-ship days per issue (open) — https://github.com/cbartens/bkit/issues/942
- #845 — Stats review (referenced) — https://github.com/cbartens/bkit/issues/845
- #688 — Stats: per-run tokens, context, plan reads, owner waits (referenced) — https://github.com/cbartens/bkit/issues/688
- #928 — Tests lock: a hung run holds it forever, so every push waits (closed) — https://github.com/cbartens/bkit/issues/928
- #750 — Workflow optimisation (referenced) — https://github.com/cbartens/bkit/issues/750
- #1012 — Project Goals audit: where bkit falls short, and what to change (referenced) — https://github.com/cbartens/bkit/issues/1012
- #1046 — Stats: measure idle time on Codex, OpenCode, Cursor and Antigravity runs (open) — https://github.com/cbartens/bkit/issues/1046
- #1083 — Area: Progress and project memory (referenced) — https://github.com/cbartens/bkit/issues/1083
- #1080 — How to organise work in the tracker (referenced) — https://github.com/cbartens/bkit/issues/1080
- #754 — Workflow stats, harvest, audits and documentation (open) — https://github.com/cbartens/bkit/issues/754
- #1095 — Area ownership decisions and research (referenced) — https://github.com/cbartens/bkit/issues/1095
- #1203 — Workflow stats miscount repeats, mix flaky tests and go stale (open) — https://github.com/cbartens/bkit/issues/1203

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

Every build `outcome` row, and `bkit stats` / `.bkit/stats.md`, splits each run's wall clock into **agent work, tests, lock wait, owner wait and idle** so the five parts add up to the total per run and per step, while a machine-level view shows how busy the `tests` lock was, how long runs queued for it, and why failed runs stopped.

### Success Criteria

- An outcome row carries the five-way split, per run and per step, and the parts sum to `time.totalMinutes` (within rounding).
- Owner wait equals the sum of `owner-pause` → `owner-answer` gaps, and is no longer counted inside `build-decision`'s work time.
- Every test run inside a workflow step records its start, end and lock wait, including runs that gave up waiting (exit 75).
- A gap with no activity (laptop asleep, session closed) is counted as idle, not charged to the next step.
- `.bkit/stats.md` shows median and p90 per kind for build runs, plus the `tests` lock's busy share, total queue time, concurrency advice line, and failed-run counts and causes over the reporting window.

### Process Sketch

- **WHEN** a workflow enters its Failure Path after taking the workflow lock **→ THEN** `bkit workflows fail` records the step and a closed-list `cause` on the `workflow-failed` status row and appends an `outcome` row with `ending: "failed"` and `cause` to `.bkit/stats.jsonl`.
- **WHEN** a workflow step executes a gate, test file, or pre-push hook under the `tests` lock **→ THEN** `bkit-machine-lock.sh` writes wait duration, hold duration, and slot count to `LOCAL_STACK_LOCK_STATUS_FILE` and the engine appends a `test-span` timing row to `status.jsonl`, including when the lock wait gives up at exit 75 (CLI exit 81).
- **WHEN** an owner pause occurs (`owner-pause` followed by `owner-answer`) **→ THEN** the pause interval is attributed to `ownerWait` rather than `build-decision`'s `agentWork`.
- **WHEN** a workflow closes on Claude Code **→ THEN** the engine reads the session and subagent transcripts, counts chat-event gaps over 5 minutes outside recorded `tests`, `lockWait`, and `ownerWait` spans as `idle`, and writes the five-way split per run and per step so the parts sum to `totalMinutes`.
- **IF** a workflow runs on a host other than Claude Code (or has no readable Claude transcript) **→ THEN** `idle` is recorded as `null` (`"not measured"`), never `0`, while `agentWork + tests + lockWait + ownerWait` still equals `totalMinutes`.
- **WHEN** `bkit stats` runs **→ THEN** `.bkit/stats.md` renders the failed-runs summary by `cause`, the build per-kind median and p90 table (stating how many runs measured `idle`), and the `tests`-lock busy share, total queue time, and concurrency advice line, while older unsplit `outcome` rows remain intact and excluded from split-only aggregates.
- **IF** a consumer runs `bkit upgrade` with an old `scripts/ci/bkit-machine-lock.sh` **→ THEN** an unedited shipped copy is replaced with the current template, while a consumer-edited copy lacking wait/hold timing fields is preserved with a manual-merge warning.

### Concrete Example

**Setup:** An owner runs two concurrent `/bkit-build` workflows on Claude Code with 2 `tests` lock slots (`BKIT_TEST_SLOTS=2`), while a third build fails at `build-tests-red` after exhausting its retry allowance (`--max-exceeded`). During build 1 (60.0 min wall clock), tests run for 12.0 min, waiting on the `tests` lock takes 4.0 min (including one initial exit-75 give-up of 1.0 min and a second wait of 3.0 min before acquiring), a Decision Pause waits 20.0 min for `owner-answer`, the laptop sleeps for 10.0 min with no chat events, and agents work for 14.0 min.

**Steps:**

1. Build 3 hits its retry cap and runs `bkit workflows fail --max-exceeded --step-number=6 --step-title="Tests Red"` → System writes `workflow-failed` with `cause: "max-attempts"` and `stepNumber: 6` to `status.jsonl` and appends an `outcome` row with `ending: "failed"` and `cause: "max-attempts"` to `.bkit/stats.jsonl`.
2. Build 1 runs `bkit tests run`, `bkit tests changed`, `bkit tests red`, `bkit tests green`, and `bkit branches push` → `bkit-machine-lock.sh` writes `wait_ms`, `held_ms`, and `slots=2` to `LOCAL_STACK_LOCK_STATUS_FILE`, and each engine command appends a `test-span` row to `status.jsonl` (including the 1.0 min exit-75 give-up).
3. Build 1 closes via `bkit workflows close` on Claude Code → Engine reads the run's `status.jsonl` and Claude transcripts (`IDLE_GAP_MS = 300000`), computes `time.split` = `{ agentWork: 14.0, tests: 12.0, lockWait: 4.0, ownerWait: 20.0, idle: 10.0 }` (sum `60.0 = time.totalMinutes`) plus per-step splits (with the 20.0 min pause in `ownerWait`, not `build-decision`'s `agentWork`), and appends the `outcome` row.
4. Owner runs `bkit stats` → System writes `.bkit/stats.md` with the failed-runs line (`1 failed of 3 workflow runs (33.3%): max-attempts=1`), the build five-way split table showing median and p90 per kind and `idle measured on 2 of 2 build runs`, and the `tests`-lock busy share, total queue time (`4.0 min`), and concurrency advice line.

**Outcome:** `.bkit/stats.jsonl` holds valid schema-3 `outcome` rows for both completed and failed runs, every split sums to `totalMinutes` per run and per step, and `.bkit/stats.md` displays failure causes, per-kind build medians/p90s, and `tests`-lock concurrency guidance without reading `status.jsonl` by hand.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A build runs on Antigravity, Codex, Cursor, or OpenCode (or on Claude Code when transcript files are missing or unreadable) | `time.split.idle` and every `steps.byStep[*].split.idle` are `null` (never `0`); `agentWork + tests + lockWait + ownerWait` sums to `totalMinutes`; `bkit stats` states how many build runs measured `idle`. |
| A single tool call (test gate or `tests`-lock wait) runs longer than 5 minutes with no chat events until `tool_result` | Recorded `tests`, `lockWait`, and `ownerWait` spans are subtracted before idle detection and their boundaries anchor adjacent chat turns, so neither the tool run nor its immediate bookends are miscounted as `idle`. |
| `bkit tests run`, `bkit tests changed`, or `bkit branches push` gives up waiting on the `tests` lock (exit 75 → CLI exit 81) and is re-run | The gave-up attempt writes `outcome=gave-up` and `wait_ms` to `LOCAL_STACK_LOCK_STATUS_FILE`, appends a `test-span` status row with `outcome: "gave-up"` and `lockWaitMs` (while keeping `test-run` absent so `status-holes` stays unchanged), and both waits sum into `lockWait`. |
| Multiple `owner-pause` rows appear before one `owner-answer`, or a failed run ends while an `owner-pause` is still unanswered | Consecutive `owner-pause` rows before an `owner-answer` merge into one pause span from the first `owner-pause`, and an open `owner-pause` at `workflow-failed` closes at the failure timestamp; `build-decision` `agentWork` excludes the pause. |
| Two failed runs of the same workflow occur at the same `HEAD` SHA before making any commit | Outcome `identity()` keys `ending: "failed"` rows on `time.start` (falling back to `parentSha` / `ts`) so separate failed attempts do not overwrite one another in `fold()`, while `done` / `close-failed` / `held` rows keep their `parentSha` identity for `restateOutcome`. |
| `bkit workflows fail` runs before Step 1 acquires the workflow lock (`--token` or `--fid` absent, or `status.jsonl` missing) | Matches existing pre-lock safety: writes no `workflow-failed` row and no `outcome` row, leaving foreign run state untouched. |
| `.bkit/stats.jsonl` contains historical pre-split `outcome` rows alongside new split `outcome` rows | Pre-split rows remain valid and untouched; `bkit stats` includes them in overall run counts and durations, and computes five-way split percentiles and `tests`-lock busy share over split-carrying build rows only (reporting the split sample count). |
| Consumer runs `bkit upgrade` with an adopted `scripts/ci/bkit-machine-lock.sh` | Byte-identical old shipped copy is replaced with the current template (`unhashed` update, dry-run parity); consumer-edited copy without `wait_ms=` status-file output is kept unchanged with a warning naming `.bkit/templates/scripts/ci/bkit-machine-lock.sh`. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `validate` accepts `ending: "failed"` with a valid closed-list `cause` and rejects `ending: "failed"` with a missing or unknown `cause` or `cause` on non-failed endings | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| `identity` keeps two `ending: "failed"` outcome rows at the same `parentSha` with distinct `time.start` values distinct while keeping `done` → `close-failed` restatement on one key | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| `workflowTelemetry` excludes `ending: "failed"` outcome rows from the rolling close baseline and current close summary | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| `restateOutcome` ignores `ending: "failed"` outcome rows sharing `parentSha` with a closed run so CI restatement never copies `cause` or `failedStep` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| `bkit workflows fail` records `cause`, `parentSha`, `stepNumber`, `stepTitle`, and `lastStep` on `workflow-failed`, appends an `ending: "failed"` outcome row to `.bkit/stats.jsonl` (excluded from `handover --list-stray`), and skips both when `--token` is absent | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `bkit workflows fail` derives each closed-list `cause` (`max-attempts`, `rebase-conflict`, `deferred-blocked`, `ci-failed`, `lock-failed`, `summary-failed`, `step-error`) and honours an explicit `--cause` override while rejecting an unknown `--cause` with exit 2 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `bkit workflows handover --push` and `--flush` carry the failed run's `ending: "failed"` outcome row from a shared checkout into `.bkit/stats.jsonl` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `computeRunFigures` and `runFigureLines` report failed workflow runs, failure rate, and breakdown by `cause` without mixing `utility` rows into workflow figures or skewing completed-run elapsed stats | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 3 |
| `buildRepoStats` renders the `### Failed runs` section and cause table in `.bkit/stats.md` when failed outcome rows exist | Unit | `.bkit/core/engine/commands/stats.test.ts` | 3 |
| Shared `splitTimeWindow` partitions run and step windows into `agentWork`, `tests`, `lockWait`, `ownerWait`, and `idle` plus `activeIntervals`, subtracting `owner-pause` → `owner-answer` from `build-decision` work time and summing to `totalMinutes` | Unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` | 4 |
| Shared `splitTimeWindow` excludes recorded `tests`, `lockWait`, and `ownerWait` spans (and their immediate boundaries) from 5-minute chat-gap idle detection, and sets `idle: null` when transcripts are unmeasured | Unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` | 4 |
| `validate` enforces `time.split`, `time.activeSpans`, `steps.total.split`, and `steps.byStep[*].split` part sums against `totalMinutes` (within rounding) and accepts `idle: null` | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 4 |
| Claude transcript idle reader collects main-session (`<session>.jsonl`) and subagent (`subagents/*.jsonl`) event timestamps for Claude Code runs and returns `null` on Antigravity or when transcripts are absent | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
| `timeBlock`, `stepsBlock` (opt-in `split` preserving single-argument callers), and `testsLockBlock` populate `time.split`, `time.activeSpans`, `steps.byStep[*].split`, and `testsLock` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
| `bkit workflows close` and `bkit workflows fail` populate per-run `time.split`, `time.activeSpans`, per-step `steps.byStep[*].split`, and `testsLock` summary on outcome rows | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| `scripts/harvest/bkit-harvest.mjs` computes active spans and run step/owner splits via the shared engine `time-split.ts` module (`splitTimeWindow`, `ownerStops`, `MARK_ROWS`) with identical results, excluding >5-minute test/lock spans from idle | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 5 |
| `latestOutcomes`, `outcomeBySha`, and `runCheck` in `scripts/harvest/bkit-harvest.mjs` key `ending: "failed"` outcome rows by `time.start` without overwriting closed runs or reporting false `Outcome only` mismatches | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 5 |
| `computeRunFigures` computes median and p90 per time kind over non-failed split build runs, counts runs measuring `idle`, leaves older unsplit rows out of split percentiles, and derives `tests`-lock busy share from `time.activeSpans`, queue minutes, and concurrency threshold across all split build runs | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 6 |
| `computeRunFigures` guards `testsLockBusy` against `slots === null` and `testShare <= 0` (`queueingStartsAtBuilds: null` with fallback advice, never `NaN` or `Infinity`) | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 6 |
| `bkit stats` renders the build five-way time-split table (median, p90, and `idle` measured count) and the `tests`-lock busy-share concurrency advice line in `.bkit/stats.md` | Unit | `.bkit/core/engine/commands/stats.test.ts` | 6 |
| `bkit-machine-lock.sh` writes `outcome=acquired` (and `gave-up`, `refused`, `held-too-long`), `wait_ms`, `held_ms`, and `slots` to `LOCAL_STACK_LOCK_STATUS_FILE` across acquired runs, exit-75 give-ups, exit-73 refusals, and exit-124 hold-limit stops | Integration | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` | 7 |
| `readLockStatus` parses `waitMs`, `heldMs`, and `slots` from the lock status file while remaining backwards-compatible with 3-line status files | Unit | `.bkit/core/engine/commands/lib.test.ts` | 7 |
| `appendTestSpan` is a silent no-op outside any `IN_PROGRESS` workflow run and `underTestsLock` captures lock/wall timings without breaking lockless callers | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 8 |
| `bkit tests run`, `bkit tests changed`, `bkit tests red`, `bkit tests green`, `bkit tests base`, and `bkit branches push` append `test-span` timing rows (start, end, `testMs`, `lockWaitMs`, `slots`, `outcome`) to the active run's `status.jsonl` — including exit-75 lock-wait give-ups (exit 81) — while keeping push receipts valid | Integration | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | 8 |
| `bkit install` / `bkit upgrade` (`migrateMachineLockCopy`) replaces exact-byte shipped `v6.1.0`–`v6.3.0` `scripts/ci/bkit-machine-lock.sh` copies (including dry-run writeset parity and both distinct tagged `v6.2.0` and `v6.3.0` baselines), preserves and warns on consumer-edited copies lacking `wait_ms=`, and matches `docs/migrations.md` | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 9 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Breaking Changes:** None in the JSONL ledger schema (`schema: 3` gains optional additive fields `cause`, `failedStep`, `time.split`, `time.activeSpans`, `steps.*.split`, `testsLock`, and `"failed"` in `OUTCOME_ENDINGS`; historical pre-split rows continue to parse and fold unchanged). For consumers with an adopted `scripts/ci/bkit-machine-lock.sh`, `bkit install` / `bkit upgrade` automatically replaces unedited `v6.1.0`–`v6.3.0` copies (`migrateMachineLockCopy`) and keeps edited copies intact with a manual-merge warning; an older unmerged copy continues to gate and report exit-81 lock waits cleanly while recording `0` lock-wait milliseconds until merged. The named-script migration approval (`1012-v63-migrations-approved-by-name`) covers untouched copies of this script without an upper release bound. Both distinct `v6.2.0` and `v6.3.0` digests are covered; consumer-edited copies remain unchanged and receive a warning to merge `.bkit/templates/scripts/ci/bkit-machine-lock.sh` by hand.

**Naming Review:**

- **New module, test & fixtures:** `.bkit/core/engine/commands/workflow/time-split.ts`, `.bkit/core/engine/commands/workflow/time-split.test.ts`, `tests/fixtures/machine-lock/machine-lock-6.2.0.sh`, and `tests/fixtures/machine-lock/machine-lock-6.3.0.sh` (engine internal leaf and test fixtures; no `bkit-` prefix per `.agents/rules.md` § Branding).
- **CLI flag:** `--cause=<max-attempts|rebase-conflict|deferred-blocked|ci-failed|lock-failed|summary-failed|step-error>` on `bkit workflows fail` (optional override; auto-derived when omitted).
- **Status event & fields:** `type: "test-span"` in `status.jsonl` (`MARK_ROWS`); `cause`, `parentSha`, `stepNumber`, `stepTitle`, `subStep`, `lastStep` on `workflow-failed`; `startedAt`, `durationMs`, `lockWaitMs`, `slots` on `test-run`.
- **Outcome telemetry fields:** `ending: "failed"`, `cause`, `failedStep`, `time.split` (`{ agentWork, tests, lockWait, ownerWait, idle }`), `time.activeSpans` (`Array<[number, number]>`), `steps.total.split`, `steps.byStep[<step>].split`, `testsLock` (`{ slots, heldMinutes, waitMinutes, giveUps }`).
- **Lock status file keys (`LOCAL_STACK_LOCK_STATUS_FILE`):** `outcome=acquired` (added alongside `gave-up`, `refused`, `held-too-long`), `wait_ms=<ms>`, `held_ms=<ms>`, `slots=<N>`.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

All six design questions from `#952` were settled by the owner on 2026-11-17, 2026-11-18, and 2026-12-01 (`952-single-issue-plan-with-three-task-groups`, `952-idle-time-from-chat-transcripts-at-close`, `966-tests-lock-outcome-by-status-file`). No unresolved questions remain.

- **Assumption:** Claude Code continues to write main-session transcripts at `<claudeDir>/projects/<project>/<session>.jsonl` and subagent transcripts at `<claudeDir>/projects/<project>/<session>/subagents/agent-*.jsonl` with ISO `timestamp` fields → if Claude Code changes its local transcript layout, the close reader finds no readable transcript and records `idle: null` (`"not measured"`) instead of silently reporting `0` idle minutes.
- **Assumption:** Consumer test gates run under `scripts/ci/bkit-machine-lock.sh run --lock tests -- <command>` so `LOCAL_STACK_LOCK_STATUS_FILE` receives `wait_ms`, `held_ms`, and `slots` → if a consumer gate runs without the machine-lock wrapper, `test-span` still records wall-clock `testMs` around the runner while `lockWaitMs` reads `0`.
- **Assumption:** `pnpm test:harvest` executes `scripts/harvest/bkit-harvest.test.mjs` directly under Node 24 (`node`, without `tsx`) → if the shared time-split module imported `.js`-mapped sibling `.ts` files or used non-erasable TypeScript syntax (`enum`, `namespace`, parameter properties), plain `node` module resolution or type stripping would fail, so `.bkit/core/engine/commands/workflow/time-split.ts` is kept a zero-import pure leaf using erasable TypeScript syntax only that Node 24's built-in TypeScript stripping, `tsx`, Vitest, and `tsc` all load natively.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Session resume marks vs. chat-transcript gaps for `idle`:** Measuring `idle` from `session` status rows was considered and rejected (`952-idle-time-from-chat-transcripts-at-close`). `recordChat` writes a `session` row only when `bkit workflows start` runs in a different session than the previous `session` row, missing laptop sleep and same-chat pauses across almost all runs. Reading Claude Code chat and subagent transcripts at close with `IDLE_GAP_MS = 5 min` — while excluding recorded `tests`, `lockWait`, and `ownerWait` spans — matches the harvest's definition and relies on transcripts `run-facts.ts` already opens for context peaks.
- **Gap threshold over `engine-call` status rows vs. chat transcripts:** Subagents make no `bkit` CLI calls while editing or reviewing code, so an engine-call gap threshold misclassifies long subagent turns as `idle`. Rejected.
- **Machine-wide lock ledger in `~/.cache/bkit/machine-lock/` vs. `LOCAL_STACK_LOCK_STATUS_FILE`:** Writing a separate machine-wide lock ledger beside `.lock` files would keep queue waits outside git-tracked run logs and make `.bkit/stats.md` non-deterministic across machines. Extending `LOCAL_STACK_LOCK_STATUS_FILE` (`966-tests-lock-outcome-by-status-file`) with `wait_ms`, `held_ms`, and `slots` keeps lock communication in one atomic file handoff and stores all run facts in `status.jsonl` and `.bkit/stats.jsonl`.
- **Importing `run-facts.ts` from `bkit-harvest.mjs` vs. a zero-import `time-split.ts` leaf:** `pnpm test:harvest` executes `bkit-harvest.test.mjs` under plain Node 24 (`node`), which cannot resolve `run-facts.ts`'s `.js`-aliased sibling TypeScript imports (`./ledgers.js`, `./status.js`). Extracting a pure zero-import leaf `.bkit/core/engine/commands/workflow/time-split.ts` lets Node 24 native TypeScript stripping, `tsx`, Vitest, and `tsc` execute one shared implementation (`952-shared-time-split-leaf-and-test-span-row`).
- **Keying `ending: "failed"` outcome rows on `parentSha` alone vs. `time.start`:** Two failed runs before any commit share the same `HEAD` SHA, so `parentSha` dedup would overwrite earlier failures in `fold()`. Keying `ending: "failed"` rows on `time.start` (falling back to `parentSha`, then `ts`) preserves every failed run while leaving `done` / `close-failed` / `held` keyed on `parentSha` for `restateOutcome` (`952-failed-outcome-cause-enum-and-identity`).
- **Future phase recommendation:** Once `#1046` adds session-id discovery and transcript event readers for Codex, OpenCode, Cursor, and Antigravity, plug their timestamp streams into `splitTimeWindow` without changing the `OutcomePayload` schema or `bkit stats` tables.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Measuring `idle` time from Codex, OpenCode, Cursor, and Antigravity transcripts (`952-idle-time-non-claude-hosts`) | Explicitly excluded by owner decision `952-idle-time-from-chat-transcripts-at-close` (2026-11-18); non-Claude hosts record `idle: null` and `bkit stats` states how many runs measured `idle`. | Follow-up [#1046 — Stats: measure idle time on Codex, OpenCode, Cursor and Antigravity runs](https://github.com/cbartens/bkit/issues/1046) |
| Scheduled sub-30-day `pnpm harvest` execution and per-run token medians (`952-harvest-schedule-and-token-medians`) | Explicitly excluded by owner decision point 5 in `952-time-split-six-choices` (2026-11-17): "No harvest schedule is built here. It becomes its own issue." | Dedicated follow-up issue from [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012) (finding T1) |
| Backfilling the five-way time split onto historical `outcome` rows (`952-backfill-older-outcome-rows`) | Explicitly excluded by owner decision point 4 in `952-time-split-six-choices` (2026-11-17): historical rows have no recorded lock-wait or test-span intervals and stay unsplit. | None — permanent historical boundary |
| Waiting time between separate workflow runs on one issue and issue-to-ship days (`952-between-run-wait-and-issue-to-ship-days`) | Explicitly excluded in `#952` `Constraints and non-goals`: `#952` splits wall clock within a single workflow run only. | [#942 — Harvest report: show waiting time and issue-to-ship days per issue](https://github.com/cbartens/bkit/issues/942) |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Ledger recurrence counting, first-writer attribution, flaky-test classification, and automatic report freshness | [#1203 — Workflow stats miscount repeats, mix flaky tests and go stale](https://github.com/cbartens/bkit/issues/1203), owner clarification of 9 December | `analysis.ts`, `stats.ts`, and shared telemetry ledgers | Keep in #1203; retain this plan's failed-run causes and timing report figures. |
| Machine-lock holder reporting | [#1071](https://github.com/cbartens/bkit/issues/1071), `plan-related-issues.md` | Both machine-lock script copies and their documented interface | Keep in its own issue; add no subcommand or migration here. |
| Manager unstick accounting and limits | [#1188](https://github.com/cbartens/bkit/issues/1188), `plan-related-issues.md` | Failed-run handling, status events, and stats | Keep separate; manager dispatch settings stay outside this plan's acceptance criteria. |
| Owner Stop handovers | [#913](https://github.com/cbartens/bkit/issues/913), `plan-related-issues.md` | Failure and handover boundaries | Keep separate; preserve the distinction between a resumable owner Stop and a failed run. |
| Between-run waiting time and issue-to-ship days in the harvest report | [#942 — Harvest report: show waiting time and issue-to-ship days per issue](https://github.com/cbartens/bkit/issues/942) | `scripts/harvest/bkit-harvest.mjs` `ownerBlock` and `time-split.ts` | Keep deferred to [#942 — Harvest report: show waiting time and issue-to-ship days per issue](https://github.com/cbartens/bkit/issues/942) (this plan splits wall clock within a single workflow run only). |
| Non-Claude host transcript idle readers | [#1046 — Stats: measure idle time on Codex, OpenCode, Cursor and Antigravity runs](https://github.com/cbartens/bkit/issues/1046) | `.bkit/core/engine/commands/workflow/run-facts.ts` and `time-split.ts` | Keep deferred to [#1046 — Stats: measure idle time on Codex, OpenCode, Cursor and Antigravity runs](https://github.com/cbartens/bkit/issues/1046) per owner decision `952-idle-time-from-chat-transcripts-at-close`. |
| Broader stats report cleanup, subscription-value comparison, and behavioural regression measurement | [#845 — Stats review](https://github.com/cbartens/bkit/issues/845), [#688 — Stats: per-run tokens, context, plan reads, owner waits](https://github.com/cbartens/bkit/issues/688), [#1110 — Harvest report: compare subscription value per host](https://github.com/cbartens/bkit/issues/1110), [#43 — Feature: Behavioural regression evaluation and measurement](https://github.com/cbartens/bkit/issues/43) | `scripts/harvest/bkit-harvest.mjs`, `.bkit/core/engine/commands/analysis.ts`, `stats.ts`, and `telemetry.ts` | Keep in their dedicated issues; coordinate only via shared `time-split.ts` and `OutcomePayload` schemas. |
| Record per-workflow OpenCode cost in `.bkit/stats.jsonl` | [#526 — Telemetry: record per-workflow OpenCode cost in stats.jsonl](https://github.com/cbartens/bkit/issues/526) | `OutcomePayload` in `telemetry.ts` and `closeWorkflow` in `workflows.ts` (Tasks 1, 5) | Keep separate in [#526 — Telemetry: record per-workflow OpenCode cost in stats.jsonl](https://github.com/cbartens/bkit/issues/526). |
| Build and update GitHub Project roadmap timeline using active vs wall-clock durations | [#1141 — Feature: Build and update GitHub Project roadmap timeline](https://github.com/cbartens/bkit/issues/1141) | `.bkit/stats.jsonl` split durations (`analysis.ts`, `stats.ts`) | Keep separate; [#1141 — Feature: Build and update GitHub Project roadmap timeline](https://github.com/cbartens/bkit/issues/1141) consumes the split fields once landed. |
| Clamp negative or non-finite token counts in `plannerCalls` | `docs/deferrals.jsonl` (`1122-support-antigravity-jsonl-challenge-low-bkit-core-engine-commands-workflow-run-facts-ts-430`) | `.bkit/core/engine/commands/workflow/run-facts.ts` (Task 5) | Keep deferred to its own scope unless the owner approves bundling. |
| Mixed `BKIT_TEST_SLOTS` head-of-line waiter behavior | `docs/deferrals.jsonl` (`916-tests-lock-waiting-challenge-low-bkit-templates-scripts-ci-bkit-machine-lock-sh-344`) | `.bkit/templates/scripts/ci/bkit-machine-lock.sh` (Task 7) | Keep deferred; requires owner decision reopening `916-queue-first-in-line-only-tries`. |
| Record automatic local dev sync blocked or divergent outcomes on close telemetry rows | `docs/deferrals.jsonl` (`849-local-dev-sync-outcome-telemetry`) | `.bkit/stats.jsonl` `outcome` rows and `bkit stats` (Tasks 1–6) | Keep deferred to its own issue. |
| Calibrate `/bkit-plan` complexity-check predicate once small-plan `taskCount` outcome rows accumulate | `docs/deferrals.jsonl` (`442-plan-complexity-check-predicate`) | `.bkit/stats.jsonl` `outcome` rows | Keep deferred until data accumulates. |
| Host-level hook routing raw `npx vitest` invocations through the `tests` lock | `docs/deferrals.jsonl` (`724-host-hook-catches-raw-test-runners`) | `scripts/ci/bkit-machine-lock.sh` and `tests` lock coverage | Keep deferred — requires hook-policy design across hosts. |
| Retuning `vitest.timeout-budget.ts` once `tests`-lock concurrency guidance settles | `docs/deferrals.jsonl` (`724-timeout-budget-and-ci-serialisation-unchanged`) | `tests` lock slot sizing and `bkit stats` busy-share data | Keep deferred until `bkit stats` collects split build runs in production. |
| Timing flakes under heavy machine load in `machine-lock.integration.test.ts` | `docs/failures.jsonl` (`machine-lock-waiting-run-gave-up-before-holder-finished`, `machine-lock-test-lock-order-refusal-timing-flaky-under-machine-load`, `machine-lock-jumped-run-keeps-front-order-flaky-under-machine-load`) | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` (touched in Task 7) | Keep separate unless reproduced directly while adding Task 7 status-file timing tests; avoid tight millisecond assertions in new Task 7 tests. |

The retained deferral candidates above are historical references. The current supplied `related-deferrals.md` reads `None.` and does not establish their current status. None is a prerequisite for this bounded refresh.

## Security & Privacy

- [x] **User Input** — `--cause` on `bkit workflows fail` is validated against the closed `FAILURE_CAUSES` set before any write (exit 2 on unknown values), and `telemetry.ts` `validate()` enforces `FAILURE_CAUSES`, `OUTCOME_ENDINGS`, and numeric `TimeSplit` / `TestsLockBlock` invariants on every appended row.
- [x] **PII** — Claude Code transcript reading in `run-facts.ts` extracts numeric ISO `timestamp` values only (never prompt text, file paths, branch names, or consumer names) and writes only aggregate minute counts to `.bkit/stats.jsonl`; `bkit workflows fail` continues to scrub secrets and local paths from `{workflow}-error.md` and `{workflow}-stderr.md` before quoting.

No new HTTP routes, database tables, webhooks, redirects, or secrets are introduced.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** `package.json` and `pnpm-lock.yaml` are in sync; zero new dependencies are required.
- [ ] **Dependency Versions:** Historical evidence from the landed plan: Node `v24.16.0` (satisfies `>=24`), `pnpm` `10.34.9`, and `git` `2.56.0` verified. `pnpm bkit:deps:outdated` checked: minor/patch updates exist on devDependencies (`vitest` `5.1.0` → `5.1.1`, `@vitest/coverage-v8` `5.1.0` → `5.1.1`, `lint-staged` `17.6.0` → `17.6.2`, `oxlint` `1.92.0` → `1.95.0`, `oxlint-tsgolint` `7.0.2006` → `7.0.2008`, `prettier` `3.9.10` → `3.10.1`) plus major updates on `@types/node` (`24.19.2` → `26.6.6`, kept on Node 24) and `vite` (`6.4.5` → `8.3.8`); that plan found no build blocker. Recheck toolchain versions and `pnpm bkit:deps:outdated` during build pre-flight; this bounded refresh did not rerun dependency/network checks.
- [ ] **Existing-Solution Search (reuse over duplicate):** in-repo symbol/text searches and Node/POSIX built-in checks are recorded in `Reuse Inventory`.
- [ ] **User Context:** the landed plan's file-access evidence is carried forward. This refresh read `plan-input-2.md`, the canonical plan, indexed project documents, `migrateMachineLockCopy`, the fixture inventory, both release-tag digests, and both current script digests. Owner decisions remain in the input and `docs/decisions.jsonl`.
- [ ] **Project Context:** active `docs/knowledge.jsonl` rows (`554-red-green-judged-by-junit-named-test`, `467-workflows-fail-needs-lock-token`, `test-suite-guard-reasons`, `detector-and-analysis-signal-rules`, `bkit-generate-graph-refresh-reads-index-not-worktree`, `workflow-ledgers-importing-tests-closes-a-steps-cycle`, `tests-command-shared-lock-classifier-import-direction`, `machine-lock-indirect-state-needs-unset-defaults`, `machine-lock-holder-report-allows-empty-primary-slot`, `machine-lock-wrapper-cancellation-keeps-foreground-owner-alive`, `machine-lock-fifo-timeout-may-consume-partial-line`) and `docs/decisions.jsonl` rows (`952-single-issue-plan-with-three-task-groups`, `952-idle-time-from-chat-transcripts-at-close`, `966-tests-lock-outcome-by-status-file`, `724-tests-lock-fixed-slots-not-live-load`) read.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, and `docs/testing.md` assessed through `.agents/docs.md`, alongside `docs/data-schema.md`, `docs/observability.md`, `docs/deployments.md`, `docs/migrations.md`, `docs/areas.md`, and `docs/capabilities.md`. Recorded in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None (`#928 — Tests lock: a hung run holds it forever, so every push waits` has already merged and landed in `scripts/ci/bkit-machine-lock.sh` and `docs/migrations.md`).

### Conditional

- [ ] **Secrets & Env Vars:** Not applicable — no new secrets, credentials, or service-account roles; `LOCAL_STACK_LOCK_STATUS_FILE` is an existing per-invocation local temp-file env var.
- [ ] **Schema State:** persistent JSONL and status-log schemas confirmed against `docs/data-schema.md` and `.bkit/core/.bkit/jsonl.md` (no SQL database).
- [ ] **Architecture & UI:** package and file-placement boundaries confirmed against `docs/architecture.md` (`ledgers/` imports no `commands/` module; no UI surface).
- [ ] **Observability:** `[bkit-telemetry]`, `[bkit-analysis]`, and `[bkit-stats]` log prefixes and fail-open telemetry rules confirmed against `docs/observability.md`.
- [ ] **Deployments & Setup:** engine build (`dist/`), CLI/mirror regeneration (`pnpm bkit:generate`), and file-upgrade migration rules confirmed against `docs/deployments.md` and `docs/migrations.md`.
- [ ] **Notifications:** Not applicable — no alerts or toast notifications.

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
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § File placement, re-consulted for the helper consolidation | covered | Task 5 deletes only the duplicated helper definitions recorded in `Supersession Inventory`, retaining both containing files and their imports/re-exports. The shared leaf stays under `.bkit/core/engine/commands/workflow/` and respects package boundaries. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None — uses TypeScript, Vitest, Node test runner (`test:harvest`), Bash 3.2+, and `/usr/bin/perl` `Time::HiRes` already required by `bkit-machine-lock.sh`. |
| security | `docs/security.md` | yes | `docs/security.md` § Input validation, § PII, § Public repo content | covered | None — transcript reader extracts numeric event timestamps only (never prompt text, paths, or consumer names), and `bkit workflows fail` scrubs error/stderr files as today. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, § Test data, § Which tier does a behaviour need?, re-consulted for lock timing and migration coverage | covered | Task 7 uses actual waiter/holder or command-entry signals with no tight millisecond assertions; Task 9 retains older-release migration cases alongside both tagged baselines. Task 10 adds `time-split.test.ts` to the unit inventory if listed; existing test commands remain. |
| data-schema | `docs/data-schema.md` | yes | `docs/data-schema.md` § Checkout records, `.bkit/core/.bkit/jsonl.md` § Ledgers & Writers, § Shared Blocks, § Per-Kind Fields & § Identity / Dedup | covered | Update `.bkit/core/.bkit/jsonl.md` (`§ Ledgers & Writers`, `§ Shared Blocks`, `§ Per-Kind Fields`, `§ Identity / Dedup`) for `ending: "failed"`, `cause`, `failedStep`, `time.split`, `time.activeSpans`, `steps.*.split`, and `testsLock`. |
| design | `docs/design.md` | no — CLI and markdown telemetry report only; no UI | `none` | none | None. Not applicable. |
| observability | `docs/observability.md` | yes | `docs/observability.md` § Signals, § `[bkit-telemetry]` prefix, § `[bkit-stats]` prefix, § Harvest — every repo, every chat | covered | Update `docs/observability.md` (`§ [bkit-telemetry] prefix` and `§ Harvest — every repo, every chat`) for `bkit workflows fail` outcome emission and recorded test/lock/owner span exclusion from 5-minute idle gaps; keep all appends fail-open (`exit 0`). |
| deployments | `docs/deployments.md` | yes | `docs/deployments.md` § Release path, § Dev rollback runbook | covered | Rebuild `dist/` and re-render mirrors via `pnpm bkit:generate` so shipped CLI and docs stay in sync. |
| migrations | `docs/migrations.md` | yes | `docs/migrations.md` § Migrations, re-consulted for named-script release coverage and old-shape verification | covered | Add a row in `docs/migrations.md` for the named-script status-file timing migration in Task 9, covering exact-byte `6.1.0`–`6.3.0` copies under `1012-v63-migrations-approved-by-name`; both tagged baselines are pinned separately and older-release cases remain. |
| areas & capabilities | `docs/areas.md`, `docs/capabilities.md` | yes | `docs/areas.md` § Area breakdown (Workflow analysis, stats and harvest), re-consulted as the indexed responsibility map; `docs/capabilities.md` § Register & § Architecture — packages | covered | Task 10 reads the current responsibility map and refreshes the capability graph via `pnpm bkit:generate` followed by working-tree `bkit-graphify.sh build` + `register` + `pnpm bkit:graph:check` when adding `time-split.ts`. |
| workflows & CLI | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/templates.md` | yes | `.bkit/core/.bkit/workflows.md` § Rationale, `.bkit/core/.bkit/cli.md` § Contract, `.bkit/core/.bkit/templates.md` § Machine lock | covered | Run `pnpm cli:sync` in Task 2 when adding `--cause`, and update `.bkit/core/.bkit/templates.md` / `.bkit/core/.bkit/jsonl.md` + run `bkit upgrade` in Group 3. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no SQL database (`docs/data-schema.md` § Overview); workflow state and run telemetry live in `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `.bkit/stats.jsonl`, and the local Claude Code transcript directory read at workflow close.

### Data Schema Usage

- **Input (Read):**
  - `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`workflow-started`, `step-done`, `session`, `owner-pause`, `owner-answer`, `test-run`, `test-span`, `workflow-done`, `workflow-failed`)
  - `<claudeDir>/projects/<project>/<session>.jsonl` and `<session>/subagents/agent-*.jsonl` (`timestamp` fields on chat events within `[startMs, endMs]`, read-only at close/fail on Claude Code)
  - `LOCAL_STACK_LOCK_STATUS_FILE` (ephemeral temp file written by `bkit-machine-lock.sh`: `lock`, `outcome`, `holder`, `wait_ms`, `held_ms`, `slots`)
  - `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `docs/deferrals.jsonl` (read folded by `bkit stats` / `runAnalysis`)
- **Output (Write):**
  - `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`workflow-failed` enriched with `parentSha`, `cause`, `stepNumber`, `stepTitle`, `subStep`, `lastStep`; new `test-span` mark rows; `test-run` enriched with `startedAt`, `durationMs`, `lockWaitMs`, `slots`)
  - `.bkit/stats.jsonl` (`outcome` rows with `ending: "failed"` + `cause` + `failedStep`, `time.split`, `time.activeSpans`, `steps.total.split`, `steps.byStep[*].split`, and `testsLock`)
  - `.bkit/stats.md` (rendered by `bkit stats`)

### Data Schema Changes

- **MODIFY (`status.jsonl` `workflow-failed` event):** adds `parentSha: string`, `cause: FailureCause`, and optional `stepNumber: number`, `stepTitle: string`, `subStep: string`, `lastStep: string` (widening `StatusEvent` in `.bkit/core/engine/ledgers/status.ts`).
- **ADD (`status.jsonl` `test-span` mark event, in `MARK_ROWS`):** `{ type: "test-span", workflow, step?, at, startedAt, endedAt, testMs, lockWaitMs, outcome: "ran" | "gave-up" | "refused" | "held-too-long", slots? }`.
- **MODIFY (`status.jsonl` `test-run` mark event):** adds optional `startedAt: string`, `durationMs: number`, `lockWaitMs: number`, `slots: number`.
- **MODIFY (`.bkit/stats.jsonl` `outcome` payload, `schema: 3`, additive fields):**
  - `summary`: required non-empty single-line summary (`telemetry.ts:643, 1913-1924`; populated on every `ending: "failed"` `outcome` row just as `closeWorkflow` does at `workflows.ts:1594`).
  - `ending`: widens `"done" | "close-failed" | "held"` to `"done" | "close-failed" | "held" | "failed"`.
  - `cause?: "max-attempts" | "rebase-conflict" | "deferred-blocked" | "ci-failed" | "lock-failed" | "summary-failed" | "step-error"` (required when `ending === "failed"`, absent otherwise).
  - `failedStep?: string` (optional on `ending === "failed"`: `lastStep` or `stepTitle`).
  - `time.split?: { agentWork: number, tests: number, lockWait: number, ownerWait: number, idle: number | null }`.
  - `time.activeSpans?: Array<[number, number]>` (sorted disjoint `[startMs, endMs]` intervals within `[time.start, time.end]` excluding `ownerWait` spans and, when `idle !== null`, >5-minute `idle` gaps).
  - `steps.total.split?: TimeSplit` and `steps.byStep[<step>].split?: TimeSplit`.
  - `testsLock?: { slots: number | null, heldMinutes: number, waitMinutes: number, giveUps: number }`.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Outcome schema, `ending: "failed"` + `cause` validation, `identity` dedup, `workflowTelemetry` close-baseline filtering, and `totalsProblem` split sum check | `.bkit/core/engine/ledgers/telemetry.ts` | `git grep` for `OUTCOME_ENDINGS`, `OutcomePayload`, `totalsProblem`, `workflowTelemetry` in `.bkit/core/engine/ledgers/`; `docs/capabilities.md` | `OutcomePayload`, `OUTCOME_ENDINGS`, `identity`, `totalsProblem`, `validate`, `workflowTelemetry` in `telemetry.ts` — owns all `.bkit/stats.jsonl` validation and dedup | EXTEND | Add `"failed"` to `OUTCOME_ENDINGS`, closed `FAILURE_CAUSES` set, `TimeSplit` / `TestsLockBlock` / `time.activeSpans` types, `ending === "failed"` `time.start` identity anchor, exclusion of `ending === "failed"` in `workflowTelemetry`, and `totalsProblem` split-sum check. |
| Failed-run `cause` classification, enriched `workflow-failed` status row, `ending: "failed"` outcome emission, `strayPaths` shared-ledger exclusion, and close-time split wiring | `.bkit/core/engine/commands/workflow/workflows.ts` | `git grep` for `failState`, `failVerb`, `strayPaths`, `closeWorkflow` in `.bkit/core/engine/commands/workflow/` | `failState`, `failVerb`, `strayPaths`, `closeWorkflow` in `workflows.ts` (plus `StatusEvent` in `ledgers/status.ts`) — owns `workflow-failed` and `outcome` writes | EXTEND | Derive closed-list `cause` (with `--cause` override and immediate `pnpm cli:sync`), return `tree` from `failState`, exclude `SHARED_LEDGERS` from `strayPaths`, emit `outcome` row with `ending: "failed"` when lock token is held, and populate `time.split`, `time.activeSpans`, `steps.*.split`, and `testsLock` in `closeWorkflow` and `failVerb`. |
| Pure five-way interval partition (`IDLE_GAP_MS`, `MARK_ROWS`, `activeSpans`, `mergeSpans`, `overlapMs`, `ownerStops`, `splitTimeWindow`) shared by engine and harvest | `.bkit/core/engine/commands/workflow/time-split.ts` | `git grep` for `activeSpans`, `IDLE_GAP_MS`, `stepsBlock`, `MARK_ROWS` in `.bkit/core/engine/` and `scripts/harvest/`; checked `package.json` `test:harvest` (`node` without `tsx`) | `run-facts.ts` (`stepsBlock`, `MARK_ROWS`) and `bkit-harvest.mjs` (`IDLE_GAP_MS`, `activeSpans`, `ownerBlock`) | NEW | Reason (b): extending `run-facts.ts` breaks `scripts/harvest/bkit-harvest.mjs` and `bkit-harvest.test.mjs` under `pnpm test:harvest` (`node` without `tsx`), because `run-facts.ts` imports `.js`-aliased TypeScript siblings (`./ledgers.js`, `./status.js`) that plain Node 24 cannot resolve. A zero-import erasable-syntax `.ts` leaf loads natively in both `node` and `tsc`. |
| Unit test suite for the pure five-way time-split module | `.bkit/core/engine/commands/workflow/time-split.test.ts` | `ls .bkit/core/engine/commands/workflow/*.test.ts`; `docs/testing.md` § Where tests live (colocated `*.test.ts`) | `run-facts.test.ts` — tests `run-facts.ts` I/O and git/transcript helpers | NEW | Reason (a): no colocated unit test file exists yet for the new `time-split.ts` module (`docs/testing.md` § Conventions colocates `*.test.ts` beside its module). |
| Claude Code main + subagent chat transcript timestamp reader, `restateOutcome` failed-row exclusion, and `stepsBlock` / `testsLockBlock` builders | `.bkit/core/engine/commands/workflow/run-facts.ts` | `git grep` for `claudeContextBlock`, `subagentCalls`, `stepsBlock`, `restateOutcome` in `.bkit/core/engine/commands/workflow/run-facts.ts` | `claudeTranscripts`, `claudeContextBlock`, `stepsBlock`, `restateOutcome` in `run-facts.ts` — already walks `<claudeDir>/projects/<project>/<session>` at close | EXTEND | Exclude `ending === "failed"` in `restateOutcome`, read event timestamps from `<session>.jsonl` plus `<session>/subagents/*.jsonl`, and compute opt-in `time.split`, `time.activeSpans`, `steps.*.split`, and `testsLock` via `time-split.ts` without breaking single-argument `stepsBlock(rows)` callers. |
| Harvest parity with engine time-split definitions and `ending: "failed"` outcome joining | `scripts/harvest/bkit-harvest.mjs` | `git grep` for `IDLE_GAP_MS`, `activeSpans`, `MARK_ROWS`, `ownerBlock`, `runRows`, `latestOutcomes`, `runCheck` in `scripts/harvest/` | `bkit-harvest.mjs` — duplicates `MARK_ROWS`, owns `IDLE_GAP_MS` / `activeSpans` / `runRows`, and joins outcomes by `parentSha` | EXTEND | Wire `IDLE_GAP_MS`, `MARK_ROWS`, `activeSpans`, `mergeSpans`, `overlapMs`, `ownerStops`, and `splitTimeWindow` from `time-split.ts` into `ownerBlock` and `runRows` ("One runner, two callers"), and key `ending === "failed"` rows on `time.start` across `joinSha`, `latestOutcomes`, `outcomeBySha`, and `runCheck`. |
| Failed-runs aggregation, per-kind build median/p90, and `tests`-lock busy-share + concurrency advice computation | `.bkit/core/engine/commands/analysis.ts` | `git grep` for `computeElapsedStats` and `computeRunFigures` in `.bkit/core/engine/commands/` | `computeElapsedStats`, `computeRunFigures`, `runAnalysis` in `analysis.ts` — computes all stats report figures | EXTEND | Add `computeFailureStats`, `computeBuildTimeSplit` (p50 + p90 per kind over non-failed split build runs, `idleMeasuredRuns`), and `computeTestsLockBusy` (active window union from `time.activeSpans` across all split build runs, busy share, queue minutes, concurrency threshold `N` with `null`-slots and zero-`testShare` guards). |
| Markdown rendering for failed runs, five-way build time split, and `tests`-lock concurrency advice in `.bkit/stats.md` | `.bkit/core/engine/commands/stats.ts` | `git grep` for `runFigureSections` and `renderStatsMarkdown` in `.bkit/core/engine/commands/stats.ts` | `runFigureSections`, `renderStatsMarkdown` in `stats.ts` | EXTEND | Render the failed-runs summary and cause table, the build five-way split median/p90 table (with `idle` measured count), and the `tests`-lock busy-share and concurrency advice line. |
| Checked-in `v6.2.0` machine-lock fixture for old-shape upgrade migration testing | `tests/fixtures/machine-lock/machine-lock-6.2.0.sh` | `rg --files tests/fixtures/machine-lock`; `git show v6.2.0:.bkit/templates/scripts/ci/bkit-machine-lock.sh` with SHA256 verification; compared the v6.3.0 tag and both current copies | `machine-lock-6.1.1.sh` and `stack-lock-6.0.0.sh` — pin older shipped releases only | NEW | Reason (a): no fixture captures the shipped `v6.2.0` bytes (`4d6ace20…`); recover them from the release tag because the current copies match the distinct `v6.3.0` bytes. |
| Checked-in `v6.3.0` machine-lock fixture for the current released upgrade baseline | `tests/fixtures/machine-lock/machine-lock-6.3.0.sh` | `rg --files tests/fixtures/machine-lock`; `git show v6.3.0:.bkit/templates/scripts/ci/bkit-machine-lock.sh` with SHA256 verification; compared the current template and adopted copy | Existing fixtures stop at `v6.1.1`; the `v6.2.0` tag has a different digest | NEW | Reason (a): no fixture pins the distinct shipped `v6.3.0` bytes (`13154206…`) independently of the template that Task 7 changes. |
| Machine-lock status-file timing output (`outcome=acquired`, `wait_ms`, `held_ms`, `slots`) | `.bkit/templates/scripts/ci/bkit-machine-lock.sh` | `git grep` for `_lsl_run_write_status` and `LOCAL_STACK_LOCK_STATUS_FILE` in `.bkit/templates/` and `scripts/ci/` | `.bkit/templates/scripts/ci/bkit-machine-lock.sh` (and repo copy `scripts/ci/bkit-machine-lock.sh`) — already writes `lock`, `outcome`, `holder` on exits 73/75/124 | EXTEND | Measure monotonic wait and hold milliseconds (`Time::HiRes::clock_gettime(CLOCK_MONOTONIC)`), hoist `_LOCAL_STACK_LOCK_SLOTS`, and write `outcome=acquired` (plus `gave-up`, `refused`, `held-too-long`), `wait_ms`, `held_ms`, and `slots` atomically for owned-lock releases and exits 73, 75, and 124. CI bypass and reuse of a parent lock emit no acquired record. |
| Lock status parser and `test-span` timing emitter across `tests` and `branches push` commands | `.bkit/core/engine/commands/lib.ts` | `git grep` for `readLockStatus`, `underTestsLock`, `runTestFile` in `.bkit/core/engine/commands/` | `readLockStatus` (`lib.ts`), `underTestsLock` & `runTestFile` (`junit.ts`), `tests.ts`, `tests-changed.ts`, `tests-base.ts`, `branches.ts` (`push-gate.ts` already forwards `LOCAL_STACK_LOCK_STATUS_FILE`) | EXTEND | Parse optional `waitMs`, `heldMs`, and `slots` in `readLockStatus` (omitting absent keys on 3-line legacy files), return wall-clock + lock timings from `underTestsLock` / lock-free `runTestFile`, and append `test-span` mark rows across `tests run` (including exit-81 give-ups), `tests changed`, `tests red`, `tests green`, `tests base`, and `branches push` (`runPush` when `status !== null`, keeping `runPushGate` read-only). |
| Idempotent `bkit-machine-lock.sh` upgrade migration for status-file wait/hold timings | `.bkit/core/engine/install/modules/core.ts` | `git grep` for `migrateMachineLockCopy` and `SHIPPED_MACHINE_LOCK_HASHES` in `.bkit/core/engine/install/` | `migrateMachineLockCopy` and `SHIPPED_MACHINE_LOCK_HASHES` in `core.ts` — already upgrades unedited shipped copies and warns on edited ones | EXTEND | Add the distinct tagged `v6.2.0` and `v6.3.0` SHA256 values (`4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72`, `13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c`) to `SHIPPED_MACHINE_LOCK_HASHES` under the existing named-script approval, warn on edited copies missing `wait_ms=`, and register the `6.1.0`–`6.3.0` release coverage in `docs/migrations.md`. |

## Architecture & Component Changes

Changes span three areas: **Ledger & Telemetry Codec** (`.bkit/core/engine/ledgers/`), **Workflow Engine, Stats & Harvest** (`.bkit/core/engine/commands/`, `scripts/harvest/`), and **Machine Lock Template & Upgrade Migration** (`.bkit/templates/scripts/ci/`, `scripts/ci/`, `tests/fixtures/machine-lock/`, `.bkit/core/engine/install/`, `docs/`).

**Ledger rows:** `952-failed-outcome-cause-enum-and-identity`, `952-shared-time-split-leaf-and-test-span-row`, `952-idle-time-non-claude-hosts`, `952-harvest-schedule-and-token-medians`, `952-backfill-older-outcome-rows`, `952-between-run-wait-and-issue-to-ship-days`

### Database Migrations

None — bkit has no SQL database. File-upgrade migration for `scripts/ci/bkit-machine-lock.sh` is detailed under **Machine Lock Template & Upgrade Migration** below and registered in `docs/migrations.md`.

### Ledger & Telemetry Codec

#### [MODIFY] `.bkit/core/engine/ledgers/telemetry.ts` and `.bkit/core/engine/ledgers/status.ts`

- **Existence Check:** `.bkit/core/engine/ledgers/telemetry.ts` (`OUTCOME_ENDINGS` at line 638, `OutcomePayload` at line 642, `identity` at line 875, `totalsProblem` at line 1354, `validate` at line 1564, `workflowTelemetry` at line 2322) and `.bkit/core/engine/ledgers/status.ts` (`StatusEvent` at line 404) exist.
- Add `"failed"` to `OUTCOME_ENDINGS` and export `FAILURE_CAUSES` (`"max-attempts" | "rebase-conflict" | "deferred-blocked" | "ci-failed" | "lock-failed" | "summary-failed" | "step-error"`), and widen the `workflow-failed` branch of `StatusEvent` in `status.ts` with optional `parentSha`, `cause`, `stepNumber`, `stepTitle`, `subStep`, and `lastStep`.
- Export `TimeSplit` (`{ agentWork: number; tests: number; lockWait: number; ownerWait: number; idle: number | null }`) and `TestsLockBlock` (`{ slots: number | null; heldMinutes: number; waitMinutes: number; giveUps: number }`), adding optional `split?: TimeSplit` and `activeSpans?: Array<[number, number]>` to `TimeBlock`, optional `split?: TimeSplit` to `StepTime`, and `cause?: FailureCause`, `failedStep?: string`, and `testsLock?: TestsLockBlock` to `OutcomePayload`.
- Update `identity()` so `ending === "failed"` outcome rows anchor on `failed:${event.time?.start ?? anchor}` while `done` / `close-failed` / `held` keep `anchor` (`run.parentSha` fallback `pr` / `ts`), and filter `e.ending !== "failed"` in `workflowTelemetry` (`telemetry.ts:2322`) so partial failed runs neither skew rolling close baselines nor render as the closing run.
- Update `validate()` and `totalsProblem()` to require a valid `cause` iff `ending === "failed"` (rejecting `cause` or `failedStep` when `ending !== "failed"`), validate `testsLock` numeric fields and sorted disjoint `time.activeSpans` within `[time.start, time.end]` (summing to `agentWork + tests + lockWait` within rounding), and enforce `agentWork + tests + lockWait + ownerWait + (idle ?? 0) === totalMinutes` within `0.5` min on `time.split` and `steps.byStep[*].split` and within `0.1 * Math.max(1, parts.length)` per part on `steps.total.split` summing `byStep[*].split` (`idle` is `null` iff any part's `idle` is `null`).

### Workflow Engine, Stats & Harvest

#### [NEW] `.bkit/core/engine/commands/workflow/time-split.ts`

- **Reuse Check:** `Reuse Inventory` row 3, reason (b) — extending `run-facts.ts` breaks `scripts/harvest/bkit-harvest.mjs` and `bkit-harvest.test.mjs` under `pnpm test:harvest` (`node` without `tsx`) because `run-facts.ts` imports `.js`-aliased TypeScript siblings.
- Pure zero-import TypeScript leaf using erasable TypeScript syntax only (no `enum`, `namespace`, or parameter properties) and exporting `IDLE_GAP_MS` (`5 * 60_000`), `MARK_ROWS` (adding `"test-span"`), `activeSpans`, `mergeSpans`, `subtractSpans`, `overlapMs`, `ownerStops`, `ownerWaitSpans`, `testAndLockSpans`, and `splitTimeWindow`.
- Disjoint interval hierarchy over `[fromMs, toMs]`: (1) `ownerWait` from `ownerStops` (`owner-pause` → `owner-answer`, closing an unanswered pause at `workflow-failed` `endMs`), (2) `lockWait` from `test-span` / `test-run` wait intervals minus `ownerWait`, (3) `tests` from `test-span` / `test-run` execution intervals minus (`ownerWait` ∪ `lockWait`), and (4) remaining `R`: when `chatTimestamps !== null`, seed `seededActive` from `activeSpans([...chatTimestamps, ...boundaries])` (where `boundaries` are the start/end timestamps of `ownerWait` ∪ `lockWait` ∪ `tests`), and when pre-merged `chatSpans !== null` from harvest, union them via `mergeSpans([...chatSpans, ...activeSpans([...chatSpans.flat(), ...boundaries])])` so interior segments of >5-minute continuous chat spans are not split; set `idle = |R| - overlapMs(seededActive, R)`, `agentWork = |R| - idle`, and `activeIntervals = mergeSpans(tests ∪ lockWait ∪ (R ∩ seededActive))`; when unmeasured (`null`), set `idle = null`, `agentWork = |R|`, and `activeIntervals = subtractSpans([[fromMs, toMs]], ownerWait)`. Residual-adjust `agentWork` after tenth-minute rounding so numeric parts equal `minutesOf(toMs - fromMs)`.

#### [NEW] `.bkit/core/engine/commands/workflow/time-split.test.ts`

- **Reuse Check:** `Reuse Inventory` row 4, reason (a) — colocated Vitest unit suite for the new `time-split.ts` module (`docs/testing.md` § Where tests live).
- Covers five-way partition math, `activeIntervals` generation, `owner-pause` subtraction from `build-decision`, >5-minute tool-call immunity from `idle`, `idle: null` on non-Claude hosts, consecutive `owner-pause` coalescing, unanswered `owner-pause` on failed runs, and residual rounding invariants.

#### [MODIFY] `.bkit/core/engine/commands/workflow/run-facts.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/run-facts.ts` exists (`timeBlock` at line 38, `stepsBlock` at line 116, `MARK_ROWS` at line 367, `claudeContextBlock` at line 436, `restateOutcome` at line 578).
- Filter `e.ending !== "failed"` in `restateOutcome` (`line 581`) so CI restatement never selects a failed outcome row at the same `parentSha`.
- Re-export `MARK_ROWS` from `./time-split.js`.
- Add `claudeChatTimestamps(startMs, endMs, src, chats)` walking matching `<claudeDir>/projects/<project>/<session>.jsonl` and `<session>/subagents/*.jsonl` files (returning `number[] | null`: `null` when host is not Claude Code or no matching session transcript can be read).
- Extend `timeBlock` and `stepsBlock` with optional `splitOpts` (keeping single-argument `stepsBlock(rows)` omitting `split` so existing callers stay unchanged; when `splitOpts` is passed, summing raw per-kind milliseconds across `n > 1` step occurrences before rounding and populating `time.split`, `time.activeSpans`, and `steps.*.split`), plus `testsLockBlock(rows)` computing `{ slots, heldMinutes, waitMinutes, giveUps }`.

#### [DELETE] `MARK_ROWS` definition in `.bkit/core/engine/commands/workflow/run-facts.ts`

- Task 5 removes the local definition, retains the containing file, and imports/re-exports the shared `MARK_ROWS` from `./time-split.js` for existing callers.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/workflows.ts` exists (`failState` at line 305, `failVerb` at line 545, `strayPaths` at line 1051, `closeWorkflow` at line 1491).
- Add `--cause` flag (`FAILURE_CAUSES` enum, exit 2 on invalid value; sync `.bkit/core/.bkit/cli.md` via `pnpm cli:sync`) and `deriveFailureCause` helper to `failVerb` / `failState`, return `tree` from `failState`, and exclude `SHARED_LEDGERS` from `strayPaths` so `handover --list-stray` never flags `.bkit/stats.jsonl`.
- Enrich `workflow-failed` status row with `parentSha`, `cause`, `stepNumber`, `stepTitle`, `subStep`, and `lastStep`, and when `token` and `fid` are held and `status.jsonl` exists, append a best-effort `outcome` row under `tree` with a required non-empty single-line `summary` (matching `workflows.ts:1594`), `ending: "failed"`, `cause`, `failedStep`, `time` (with `split` and `activeSpans`), `steps` (with `split`), `testsLock`, `ledgers`, `plan`, `build`, and `context`.
- Update `closeWorkflow` to pass `runRowsOf` and `claudeChatTimestamps` into `timeBlock`, `stepsBlock`, and `testsLockBlock` so every closed run writes `time.split`, `time.activeSpans`, `steps.*.split`, and `testsLock`.

#### [MODIFY] `scripts/harvest/bkit-harvest.mjs`

- **Existence Check:** `scripts/harvest/bkit-harvest.mjs` exists (`IDLE_GAP_MS` at line 1116, `activeSpans` at line 1121, `joinSha` at line 1513, `MARK_ROWS` at line 1551, `ownerBlock` at line 1580, `runRows` at line 1691, `latestOutcomes` at line 2497, `outcomeBySha` at line 4222, `runCheck` at line 4741).
- Replace local `IDLE_GAP_MS`, `activeSpans`, `mergeSpans`, `overlapMs`, and `MARK_ROWS` definitions with imports and re-exports from `../../.bkit/core/engine/commands/workflow/time-split.ts`, and wire `ownerStops` and `splitTimeWindow` into `ownerBlock()` and `runRows()` so harvest `activeMinutes` excludes `ownerWait` and preserves >5-minute recorded `tests` / `lockWait` spans identically to the engine; when `act === null` in `runRows()`, keep `time.activeMinutes` and `steps.*.activeMinutes` as `null` (`bkit-harvest.test.mjs:3199-3203`), and keep `ownerBlock()` `open: true, minutes: null` for non-`workflow-failed` runs (`:3204-3208`).
- Update `joinSha` (falling back to `workflow-failed.parentSha` when present), `latestOutcomes`, `outcomeBySha`, and `runCheck` so `ending === "failed"` outcome and run rows key on `(repo, workflow, time.start)` without overwriting closed runs at the same `parentSha` or raising false `Outcome only` / `Run only` mismatches, while keeping `if (!r.run?.parentSha || r.scan?.settled === false) continue` in `runCheck` so pre-`#952` failed runs (`parentSha: null`) neither flood `runOnly` nor crash `renderRunCheck` (`:4785` `.slice(0, 8)`).

#### [DELETE] `IDLE_GAP_MS`, `MARK_ROWS`, `activeSpans`, `mergeSpans`, and `overlapMs` definitions in `scripts/harvest/bkit-harvest.mjs`

- Task 5 removes these local definitions, retains the containing file, and imports/re-exports their shared replacements from `../../.bkit/core/engine/commands/workflow/time-split.ts` for existing callers.

#### [MODIFY] `.bkit/core/engine/commands/analysis.ts`

- **Existence Check:** `.bkit/core/engine/commands/analysis.ts` exists (`computeElapsedStats` at line 101, `computeRunFigures` at line 489, `runAnalysis` at line 568).
- Add `FailureStats` (`failedRuns`, `totalRuns`, `failureRate`, `byCause`, `byWorkflow`), `BuildTimeSplitStats` (`runs`, `idleMeasuredRuns`, per-kind `{ p50, p90 }` for `agentWork`, `tests`, `lockWait`, `ownerWait`, `idle`), and `TestsLockBusyStats` (`runs`, `slots`, `activeWindowMinutes`, `heldMinutes`, `busyShare`, `queueMinutes`, `giveUps`, `peakConcurrentBuilds`, `queueingStartsAtBuilds`, `adviceLine`) to `RunFigures`.
- Scope `elapsed`, `regression`, and `BuildTimeSplitStats` to non-failed (`ending !== "failed"`) outcome rows so aborted partial runs do not skew completed-run durations or per-kind build medians; scope `TestsLockBusyStats` to all workflow `build` outcome rows carrying `time.split` and `testsLock` (`failed` included), resolving scalar `TestsLockBusyStats.slots` from the latest non-null run in the window, deriving `activeWindowMinutes` and `peakConcurrentBuilds` from `mergeSpans` / endpoint sweep of `time.activeSpans` (fallback `[[time.start, time.end]]`), computing slot-normalized `busyShare = activeWindowMinutes > 0 && slots !== null && slots > 0 ? heldMinutes / (activeWindowMinutes * slots) : null`, and guarding `slots === null`, `slots <= 0`, `activeWindowMinutes <= 0`, or `testShare <= 0` (`heldMinutes <= 0` or active work+test minutes `<= 0`) with `queueingStartsAtBuilds: null` and a plain-English fallback `adviceLine` so `NaN` and `Infinity` never occur.

#### [MODIFY] `.bkit/core/engine/commands/stats.ts`

- **Existence Check:** `.bkit/core/engine/commands/stats.ts` exists (`runFigureSections` at line 77, `renderStatsMarkdown` at line 181).
- Render `### Failed runs` (failed/total rate + cause breakdown), `### Build time split` (median and p90 per kind + `idle measured on M of N split build runs`), and `### Tests lock & concurrency` (busy share, total queue time, give-ups, and the computed concurrency advice line).

### Machine Lock Template & Upgrade Migration

#### [NEW] `tests/fixtures/machine-lock/machine-lock-6.2.0.sh`

- **Reuse Check:** `Reuse Inventory` row 9, reason (a) — recover the exact release bytes with `git show v6.2.0:.bkit/templates/scripts/ci/bkit-machine-lock.sh`, preserve them byte for byte, and verify SHA256 `4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72`. Task 9 uses this pinned fixture independently of the current template.

#### [NEW] `tests/fixtures/machine-lock/machine-lock-6.3.0.sh`

- **Reuse Check:** `Reuse Inventory` row 10, reason (a) — recover the distinct release bytes with `git show v6.3.0:.bkit/templates/scripts/ci/bkit-machine-lock.sh`, preserve them byte for byte, and verify SHA256 `13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c`. Keep both fixtures because their digests differ.

#### [MODIFY] `.bkit/templates/scripts/ci/bkit-machine-lock.sh` and `scripts/ci/bkit-machine-lock.sh`

- **Existence Check:** both files exist and match the `v6.3.0` tagged template (SHA256 `13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c`), distinct from `v6.2.0`. The Group 3 test writer obtains both fixtures from their release tags before running the group’s tests. Task 7 then changes the current released baseline.
- Record monotonic millisecond timestamps before `take_local_stack_lock`, on lock acquisition, and on release/exit via `/usr/bin/perl -MTime::HiRes=clock_gettime,CLOCK_MONOTONIC -e 'printf "%.0f\n", clock_gettime(CLOCK_MONOTONIC) * 1000'` guarded by `[ -x /usr/bin/perl ]` (defaulting `0` when `/usr/bin/perl` is unavailable so `machine-lock.integration.test.ts:1099-1115` still exits 73 cleanly), hoist `_LOCAL_STACK_LOCK_SLOTS` (defaulted with `${_LOCAL_STACK_LOCK_SLOTS:-1}` for `bash -eu` source callers), and keep deferred `TERM`/`INT`/`HUP` trap handling unchanged.
- Extend `_lsl_run_write_status` to write `lock=<name>`, `outcome=<acquired|gave-up|refused|held-too-long>`, `holder=<note>` (empty `holder=` on `acquired` runs so post-release concurrent holders are never misreported), `wait_ms=<ms>`, `held_ms=<ms>`, and `slots=<N>` atomically on both `acquired` exit paths (the deferred-trap cleanup and normal owned-lock release, gated on actually holding a lock so `CI=true` and reused-parent paths skip `outcome=acquired` emission) as well as exits `75`, `73`, and `124`. Keep both files byte-identical.

#### [MODIFY] `.bkit/core/engine/commands/lib.ts`, `.bkit/core/engine/commands/workflow/junit.ts`, `.bkit/core/engine/commands/workflow/tests.ts`, `.bkit/core/engine/commands/workflow/tests-changed.ts`, `.bkit/core/engine/commands/workflow/tests-base.ts`, and `.bkit/core/engine/commands/workflow/branches.ts`

- **Existence Check:** all six files (plus read-only `.bkit/core/engine/commands/ci/push-gate.ts`) exist and were read this session.
- Extend `LockStatus` / `readLockStatus` (`lib.ts`) with optional numeric `waitMs`, `heldMs`, and `slots` (omitting keys when absent from 3-line legacy status files); keep `classifyLockOutcome` returning `"gate"` for `outcome === "acquired"`.
- Extend `LockedRun` / `underTestsLock` and lock-free `runTestFile` (`junit.ts`, importing only `commands/lib.ts` and `ledgers/status.ts` to preserve circular-import boundaries) with `startedAt`, `endedAt`, `durationMs`, `lockWaitMs`, and `slots`, plus `appendTestSpan` writing `type: "test-span"` mark rows unconditionally when given an explicit `--file` (`status`) + `workflow` (matching `appendTestRun` and keeping `tests-lock.integration.test.ts:305` valid), while implicit callers without `--file` resolve via `resolveActiveRun` and no-op when no `IN_PROGRESS` run exists.
- Wire `tests run` (including exit-81 lock-wait give-ups, while keeping `test-run` unwritten on lock-wait), `tests changed`, `tests red`, `tests green`, `tests base` (recording against the active feature worktree `top`, never the throwaway base checkout `tmp`), and `branches.ts` `runPush` (emitting one `test-span` row from `status.heldMs` / `status.waitMs` only when `status !== null`, while keeping `runPushGate` in `push-gate.ts` read-only on the working tree so push receipts, `checkLanding`, and `gateMerged` stay clean).

#### [MODIFY] `.bkit/core/engine/install/modules/core.ts` and `docs/migrations.md`

- **Existence Check:** `.bkit/core/engine/install/modules/core.ts` (`migrateMachineLockCopy` at line 838) and `docs/migrations.md` exist.
- Add `"4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72"` (`v6.2.0`) and `"13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c"` (`v6.3.0`) to `SHIPPED_MACHINE_LOCK_HASHES` so exact-byte unedited `6.1.0`–`6.3.0` copies auto-upgrade (`unhashed` write, dry-run identical). This continues only the script migration approved by `1012-v63-migrations-approved-by-name`; it authorizes no other migration.
- Add a check `if (!text.includes("wait_ms="))` in `migrateMachineLockCopy` warning on consumer-edited copies that lack wait/hold timing fields in `LOCAL_STACK_LOCK_STATUS_FILE`.
- Add the corresponding row to `docs/migrations.md` § Migrations.

### Cron Jobs & Scheduled Tasks

None (owner decision point 5 explicitly excluded a harvest schedule from `#952`).

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Disposition | Replacement | Task |
| --- | --- | --- | --- |
| `MARK_ROWS` definition in `.bkit/core/engine/commands/workflow/run-facts.ts` | DELETE | Shared `MARK_ROWS` in `.bkit/core/engine/commands/workflow/time-split.ts`; retain the containing file and its import/re-export. | 5 |
| `IDLE_GAP_MS` definition in `scripts/harvest/bkit-harvest.mjs` | DELETE | Shared `IDLE_GAP_MS` in `.bkit/core/engine/commands/workflow/time-split.ts`; retain the containing file and its import/re-export. | 5 |
| `MARK_ROWS` definition in `scripts/harvest/bkit-harvest.mjs` | DELETE | Shared `MARK_ROWS` in `.bkit/core/engine/commands/workflow/time-split.ts`; retain the containing file and its import/re-export. | 5 |
| `activeSpans` definition in `scripts/harvest/bkit-harvest.mjs` | DELETE | Shared `activeSpans` in `.bkit/core/engine/commands/workflow/time-split.ts`; retain the containing file and its import/re-export. | 5 |
| `mergeSpans` definition in `scripts/harvest/bkit-harvest.mjs` | DELETE | Shared `mergeSpans` in `.bkit/core/engine/commands/workflow/time-split.ts`; retain the containing file and its import/re-export. | 5 |
| `overlapMs` definition in `scripts/harvest/bkit-harvest.mjs` | DELETE | Shared `overlapMs` in `.bkit/core/engine/commands/workflow/time-split.ts`; retain the containing file and its import/re-export. | 5 |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Architecture decisions `952-failed-outcome-cause-enum-and-identity` and `952-shared-time-split-leaf-and-test-span-row` appended during planning. |
| `docs/deferrals.jsonl` | Scope-declared deferrals `952-idle-time-non-claude-hosts`, `952-harvest-schedule-and-token-medians`, `952-backfill-older-outcome-rows`, and `952-between-run-wait-and-issue-to-ship-days` appended during planning. |
| `.bkit/core/.bkit/cli.md` | Regenerate via `pnpm cli:sync` in Task 2 when adding `bkit workflows fail --cause` (and re-verify via `pnpm bkit:generate` in Task 10). |
| `.bkit/core/.bkit/jsonl.md` | Update `§ Ledgers & Writers` (adding `bkit workflows fail` while keeping `close`, `utility`, and `orchestrator`), `§ Shared Blocks`, `§ Per-Kind Fields` (`outcome`: `ending: "failed"`, `cause?`, `failedStep?`, `testsLock?`, preserving the leading `summary` column at `jsonl.md:152, 226`), and `§ Identity / Dedup` (`ending === "failed"` `time.start` identity rule), mirrored to `.bkit/jsonl.md` via `bkit upgrade`. |
| `.bkit/core/.bkit/templates.md` | Document `outcome=acquired`, `wait_ms`, `held_ms`, and `slots` in `LOCAL_STACK_LOCK_STATUS_FILE` under § Machine lock (mirrored to `.bkit/templates.md` via `bkit upgrade`). |
| `docs/observability.md` | Update `§ [bkit-telemetry] prefix` (`bkit workflows fail` best-effort `outcome` append) and `§ Harvest — every repo, every chat` (recorded `tests` / `lockWait` / `ownerWait` span exclusion from 5-minute idle gaps and failed-run `time.start` join). |
| `docs/migrations.md` | Add a row in § Migrations for `Machine-lock copies without wait and hold times` (`migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, covering `6.1.0`–`6.3.0`). |
| `docs/testing.md` | Note `.bkit/core/engine/commands/workflow/time-split.test.ts` if individual workflow unit test files are enumerated; keep tier rules unchanged. |
| `docs/capabilities.md` | Refresh via `pnpm bkit:generate` followed by working-tree `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (when `graphify` is installed) so `time-split.ts` is registered without relying on the staged index. |
| `.bkit/stats.md` | Regenerate via `node dist/cli.js stats` once the new sections (`Failed runs`, `Build time split`, `Tests lock & concurrency`) land. |

## Rollback Strategy

Code-only — `git revert` sufficient.

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **Code & `dist/`** | `git revert {COMMIT}` on a branch from `dev` (including compiled `dist/` and rendered mirrors) | All new `.bkit/stats.jsonl` and `status.jsonl` fields are additive (`parse()` and `fold()` ignore unknown fields); reverting leaves any already-appended rows readable, except `ending: "failed"` rows which an older `validate()` checks only on new writes, never on `parse()` / `fold()`. |
| **Consumer `bkit-machine-lock.sh`** | Consumers keep a backwards-compatible `LOCAL_STACK_LOCK_STATUS_FILE` (`lock=`, `outcome=`, `holder=` lines stay unchanged) | Older engine versions ignore extra `key=value` lines in `readLockStatus` and classify `outcome=acquired` with exit 0 as `"gate"`, so an upgraded `bkit-machine-lock.sh` works safely even against an older `bkit` binary. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Failed-run outcome rows, closed-list causes, and failed-runs stats

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add `ending: "failed"`, closed-list `FAILURE_CAUSES`, `time.start` failed-outcome dedup identity, and failed-row exclusions in `workflowTelemetry` and `restateOutcome`
  - **READ:** `§ Checkout records` in `docs/data-schema.md`: persistent ledger fold and identity contract
  - **READ:** `§ Per-Kind Fields` in `.bkit/core/.bkit/jsonl.md`: `outcome` row schema and `OUTCOME_ENDINGS`
  - **UPDATE:** `OUTCOME_ENDINGS` in `.bkit/core/engine/ledgers/telemetry.ts`: add `"failed"` alongside `"done"`, `"close-failed"`, and `"held"`, and export `FAILURE_CAUSES` (`"max-attempts"`, `"rebase-conflict"`, `"deferred-blocked"`, `"ci-failed"`, `"lock-failed"`, `"summary-failed"`, `"step-error"`) and `FailureCause`
  - **UPDATE:** `OutcomePayload` in `.bkit/core/engine/ledgers/telemetry.ts`: add `"failed"` to `ending`, `cause?: FailureCause`, and `failedStep?: string`
  - **UPDATE:** `identity` in `.bkit/core/engine/ledgers/telemetry.ts`: key `ending === "failed"` outcome rows on `failed:${event.time?.start ?? anchor}` while keeping `done` / `close-failed` / `held` keyed on `anchor` (`run.parentSha`, fallback `pr` / `ts`)
  - **UPDATE:** `validate` in `.bkit/core/engine/ledgers/telemetry.ts`: require a valid `FAILURE_CAUSES` `cause` when `ending === "failed"`, reject `cause` or `failedStep` when `ending !== "failed"`, and require `failedStep` to be a non-empty string when present
  - **UPDATE:** `workflowTelemetry` in `.bkit/core/engine/ledgers/telemetry.ts`: filter `e.ending !== "failed"` so partial failed runs neither skew the 5-run rolling close median nor render as the closing run
  - **UPDATE:** `restateOutcome` in `.bkit/core/engine/commands/workflow/run-facts.ts`: filter `e.ending !== "failed"` when looking up the closed run's `outcome` row at `parentSha` so CI dispatch restatement never copies `cause` or `failedStep`
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.test.ts`: unit tests (with required single-line `summary` on every `outcome` fixture) for `ending: "failed"` + `cause` validation, `time.start` dedup identity, and `workflowTelemetry` exclusion of failed outcome rows
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: unit test verifying `restateOutcome` ignores `ending: "failed"` outcome rows sharing `parentSha` with a closed run
  - **DONE WHEN:** `validate` accepts `ending: "failed"` iff `cause` is in `FAILURE_CAUSES`, `identity` keeps two pre-commit failed runs with distinct `time.start` values distinct while preserving `restateOutcome` supersession, `workflowTelemetry` and `restateOutcome` exclude `ending: "failed"` rows, and `.bkit/core/engine/ledgers/telemetry.test.ts` and `.bkit/core/engine/commands/workflow/run-facts.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validates failed outcome cause against FAILURE_CAUSES` fails on `ending: "failed"` being rejected by `OUTCOME_ENDINGS` and missing `cause` checks
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `keys failed outcome identity on time.start without changing done restatement` fails on two `ending: "failed"` rows at the same `parentSha` collapsing to one folded entry
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `workflowTelemetry excludes failed outcome rows from close baseline and current close row` fails on `workflowTelemetry` mixing `ending: "failed"` rows into `prev` medians or rendering a newer failed row as the close summary
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `restateOutcome ignores failed outcome rows sharing parentSha with a closed run` fails on `restateOutcome` selecting a later `ending: "failed"` row at the same `parentSha` and failing validation on `cause`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Record failing step and closed-list `cause` on `workflow-failed`, emit `ending: "failed"` outcome rows in `bkit workflows fail`, and sync `.bkit/core/.bkit/cli.md`
  - **READ:** `§ Signals` in `docs/observability.md`: fail-open `[bkit-telemetry]` append rules
  - **READ:** `§ Input validation` in `docs/security.md`: flag validation before state mutation and failure-file scrubbing
  - **UPDATE:** `StatusEvent` in `.bkit/core/engine/ledgers/status.ts`: widen the `workflow-failed` union branch with optional `parentSha`, `cause`, `stepNumber`, `stepTitle`, `subStep`, and `lastStep`
  - **UPDATE:** `failState` in `.bkit/core/engine/commands/workflow/workflows.ts`: return resolved worktree `tree` and record `parentSha`, `cause`, `stepNumber`, `stepTitle`, `subStep`, and `lastStep` (last `step-done` step of the active run) on the `workflow-failed` row in `status.jsonl`
  - **UPDATE:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: add optional `--cause` flag validated against `FAILURE_CAUSES` before writes (exit 2 on unknown values), derive `cause` in precedence order (`max-attempts` → `rebase-conflict` → `deferred-blocked` → `ci-failed` → `lock-failed` → `summary-failed` → `step-error`) when `--cause` is omitted, and append a best-effort `outcome` row under `state.tree` with a required non-empty single-line `summary` (matching `workflows.ts:1594`), `ending: "failed"`, `cause`, and `failedStep` to `.bkit/stats.jsonl` when `token` and `fid` are held and `status.jsonl` exists
  - **UPDATE:** `strayPaths` in `.bkit/core/engine/commands/workflow/workflows.ts`: exclude `SHARED_LEDGERS` (`.bkit/stats.jsonl`, `.bkit/friction.jsonl`, and `docs/{deferrals,failures,knowledge,decisions}.jsonl`) so `bkit workflows handover --list-stray` never flags `.bkit/stats.jsonl` after `workflows fail`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate via `pnpm cli:sync` so `.bkit/core/engine/tools/cli-doc.test.ts` stays green in Group 1 after adding `--cause` to `workflowsCommand`
  - **READ:** `carryOwnBook` in `.bkit/core/engine/commands/workflow/workflows.ts`: confirm shared-checkout `handover --push` and `--flush` carry the failed `outcome` row via `runShas`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: unit tests covering enriched `workflow-failed` rows, `ending: "failed"` outcome emission (including non-empty single-line `summary`) under `tree`, `handover --list-stray` shared-ledger exclusion, all seven `cause` derivations plus `--cause` override/rejection, pre-lock no-op safety, and `handover` carry
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit workflows fail` writes step and `cause` on `workflow-failed` and appends a valid `ending: "failed"` outcome row (with non-empty single-line `summary`) under `tree` that `handover` carries without flagging `.bkit/stats.jsonl` in `--list-stray`, pre-lock calls write neither row, and `.bkit/core/engine/commands/workflow/workflows.test.ts` and `.bkit/core/engine/tools/cli-doc.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail writes cause and step on workflow-failed and appends a failed outcome row` fails on `workflow-failed` lacking `cause` and `.bkit/stats.jsonl` holding no failed `outcome` row
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail derives every closed-list cause and validates --cause` fails on `--cause` being unrecognized and derived `cause` missing from `failVerb` output
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows handover carries the failed outcome row from a shared checkout` fails on no `ending: "failed"` outcome row existing to carry to `dev`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Aggregate failed runs and `cause` counts in `analysis.ts` and render `### Failed runs` in `bkit stats`
  - **READ:** `§ Log Format` in `docs/observability.md`: advisory fail-open `[bkit-stats]` report contract
  - **UPDATE:** `computeRunFigures` in `.bkit/core/engine/commands/analysis.ts`: add `failures: FailureStats` (`failedRuns`, `totalRuns`, `failureRate`, `byCause`, `byWorkflow`) to `RunFigures`, keep `elapsed` and `regression` scoped to non-failed outcome rows so partial failed runs do not skew completed-run durations, and add a failed-runs summary line to `runFigureLines`
  - **UPDATE:** `runFigureSections` in `.bkit/core/engine/commands/stats.ts`: render `### Failed runs` with the failed/total rate sentence and a `Cause | Failed runs` table under `Workflow runs` (and `Direct chats` when present)
  - **UPDATE:** `.bkit/core/engine/commands/analysis.test.ts`: unit test for `computeRunFigures` failed-run counts, rates, `byCause` ranking, and `utility` separation
  - **UPDATE:** `.bkit/core/engine/commands/stats.test.ts`: unit test for `buildRepoStats` rendering `### Failed runs` and the `Cause | Failed runs` table
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `runAnalysis` and `bkit stats` compute and render failed-run counts, failure rates, and `cause` breakdowns without mixing `utility` rows or skewing completed-run durations, and `analysis.test.ts` and `stats.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computes failed-run rate and cause breakdown separately from completed-run elapsed stats` fails on `RunFigures` having no `failures` field and `computeElapsedStats` mixing failed runs into completed durations
    - `.bkit/core/engine/commands/stats.test.ts` `renders Failed runs rate and cause table in .bkit/stats.md` fails on `buildRepoStats` omitting `### Failed runs`

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Five-way time split, Claude transcript idle reader, harvest parity, and concurrency advice

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Create the zero-import erasable-syntax `time-split.ts` leaf and enforce `TimeSplit` / `activeSpans` / `TestsLockBlock` validation in `telemetry.ts`
  - **READ:** `§ Package boundaries` in `docs/architecture.md`: leaf placement and `ledgers/` vs `commands/` import rules
  - **READ:** `§ Where tests live` in `docs/testing.md`: colocated `*.test.ts` unit convention
  - **CREATE:** `.bkit/core/engine/commands/workflow/time-split.ts`: zero-import pure leaf using erasable TypeScript syntax only (no `enum`, `namespace`, or parameter properties) and exporting `IDLE_GAP_MS` (`5 * 60_000`), `MARK_ROWS` (including `"test-span"`), `activeSpans`, `mergeSpans`, `subtractSpans`, `overlapMs`, `ownerStops`, `ownerWaitSpans`, `testAndLockSpans`, and `splitTimeWindow` (`agentWork`, `tests`, `lockWait`, `ownerWait`, `idle`, plus `activeIntervals` and residual-adjusted `agentWork` rounding)
  - **CREATE:** `.bkit/core/engine/commands/workflow/time-split.test.ts`: unit tests for five-way run and step partitioning, `activeIntervals` generation, `owner-pause` subtraction from `build-decision`, >5-minute tool-call immunity from `idle`, `idle: null` when transcripts are unmeasured, and residual rounding invariants
  - **UPDATE:** `TimeBlock` in `.bkit/core/engine/ledgers/telemetry.ts`: export `TimeSplit` and `TestsLockBlock`, add optional `split?: TimeSplit` and `activeSpans?: Array<[number, number]>` to `TimeBlock`, add optional `split?: TimeSplit` to `StepTime`, and add `testsLock?: TestsLockBlock` to `OutcomePayload`
  - **UPDATE:** `totalsProblem` in `.bkit/core/engine/ledgers/telemetry.ts`: check `agentWork + tests + lockWait + ownerWait + (idle ?? 0) === totalMinutes` within `0.5` min on `time.split` and `steps.byStep[*].split` and within `0.1 * Math.max(1, parts.length)` per part on `steps.total.split` summing `byStep[*].split`, check `time.activeSpans` is sorted disjoint within `[time.start, time.end]` and sums to `agentWork + tests + lockWait` within `0.5` min, and validate `testsLock` numeric fields in `validate`
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.test.ts`: unit tests (with required single-line `summary` on every `outcome` fixture) for `time.split`, `time.activeSpans`, `steps.*.split`, and `testsLock` validation and sum checks
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `time-split.ts` has zero imports and uses erasable TypeScript syntax only (loads under plain `node`, `tsx`, Vitest, and `tsc`, plus `pnpm build && node dist/cli.js help`), partitions any run or step window into the five parts summing to `totalMinutes` plus `activeIntervals`, `telemetry.ts` enforces split and `activeSpans` totals, and `time-split.test.ts` and `telemetry.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/time-split.test.ts` `partitions run and step windows into five parts and removes owner-pause from build-decision work` fails on `time-split.ts` not existing or leaving `owner-pause` inside `agentWork`
    - `.bkit/core/engine/commands/workflow/time-split.test.ts` `keeps long test and lock-wait spans out of idle and sets idle null when unmeasured` fails on >5-minute test or lock-wait tool calls counting as `idle` or unmeasured transcripts returning `0`
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `enforces time.split, activeSpans and steps.split totals against totalMinutes and accepts idle null` fails on `totalsProblem` accepting mismatched split or `activeSpans` sums

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Add Claude Code transcript idle reader in `run-facts.ts`, wire five-way splits into `workflows.ts`, and unify `bkit-harvest.mjs` onto `time-split.ts` and failed-outcome keys
  - **READ:** `§ PII` in `docs/security.md`: read numeric transcript timestamps only, never prompt text or paths
  - **READ:** `§ Package boundaries` in `docs/architecture.md`: retain both containing files and replace only duplicated definitions with shared imports/re-exports
  - **DELETE:** `MARK_ROWS` in `.bkit/core/engine/commands/workflow/run-facts.ts`: remove the local definition only; retain the containing file and import/re-export the shared definition
  - **DELETE:** `IDLE_GAP_MS` in `scripts/harvest/bkit-harvest.mjs`: remove the local definition only; retain the containing file and import/re-export the shared definition
  - **DELETE:** `MARK_ROWS` in `scripts/harvest/bkit-harvest.mjs`: remove the local definition only; import/re-export the shared definition
  - **DELETE:** `activeSpans` in `scripts/harvest/bkit-harvest.mjs`: remove the local definition only; import/re-export the shared definition
  - **DELETE:** `mergeSpans` in `scripts/harvest/bkit-harvest.mjs`: remove the local definition only; import/re-export the shared definition
  - **DELETE:** `overlapMs` in `scripts/harvest/bkit-harvest.mjs`: remove the local definition only; import/re-export the shared definition
  - **UPDATE:** `stepsBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: re-export `MARK_ROWS` from `./time-split.js`, add `claudeChatTimestamps` reading event timestamps from `<claudeDir>/projects/<project>/<session>.jsonl` plus `<session>/subagents/*.jsonl` (`null` on non-Claude hosts or missing transcripts; when `.bkit/core/engine/shared/chats.ts` exists, because #1208 landed first, build it on that reader's Claude Code records and open no chat file in `run-facts.ts`), add `testsLockBlock`, and accept optional `splitOpts` on `timeBlock` and `stepsBlock` (keeping single-argument `stepsBlock(rows)` omitting `split` so existing callers stay unchanged, summing raw per-kind milliseconds across `n > 1` step occurrences before rounding, and populating `time.split`, `time.activeSpans`, and `steps.*.split`)
  - **UPDATE:** `closeWorkflow` in `.bkit/core/engine/commands/workflow/workflows.ts`: compute `claudeChatTimestamps`, `time.split`, `time.activeSpans`, `steps.*.split`, and `testsLock` on both closed and failed (`failVerb`) outcome rows
  - **UPDATE:** `runRows` in `scripts/harvest/bkit-harvest.mjs`: replace duplicated `IDLE_GAP_MS`, `MARK_ROWS`, `activeSpans`, `mergeSpans`, and `overlapMs` with imports and re-exports from `../../.bkit/core/engine/commands/workflow/time-split.ts`, wire `ownerStops` into `ownerBlock()` (keeping `open: true, minutes: null` for non-`workflow-failed` runs per `bkit-harvest.test.mjs:3204-3208`) and `splitTimeWindow` into `runRows()` (keeping `time.activeMinutes` and `steps.*.activeMinutes` as `null` when `act === null` per `bkit-harvest.test.mjs:3199-3203`) so harvest `activeMinutes` excludes `ownerWait` and preserves >5-minute `tests` / `lockWait` spans, and update `joinSha`, `latestOutcomes`, `outcomeBySha`, and `runCheck` (keeping `if (!r.run?.parentSha || r.scan?.settled === false) continue` so pre-`#952` failed runs with `parentSha: null` neither flood `runOnly` nor crash `renderRunCheck`) to key `ending === "failed"` rows on `(repo, workflow, time.start)` without overwriting closed runs or raising false `Outcome only` mismatches
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: unit tests for `claudeChatTimestamps` (Claude main + subagents vs Antigravity/absent `idle: null`) and opt-in `timeBlock` / `stepsBlock` / `testsLockBlock` split builders (preserving existing single-argument `stepsBlock(rows)` assertions)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: end-to-end CLI tests verifying `bkit workflows close` and `bkit workflows fail` write `time.split`, `time.activeSpans`, `steps.*.split`, and `testsLock` on outcome rows
  - **UPDATE:** `scripts/harvest/bkit-harvest.test.mjs`: replace the regex test at line 3220 (`MARK_ROWS is the engine's`) with direct set/reference equality against `time-split.ts` / `run-facts.ts`, verify `runRows()` and `ownerBlock()` match `splitTimeWindow` on >5-minute test/lock spans, and verify `latestOutcomes`, `outcomeBySha`, and `runCheck` join failed outcome rows by `time.start`
  - **DEPENDS ON:** 2, 4
  - **DONE WHEN:** `bkit workflows close` and `bkit workflows fail` write `time.split`, `time.activeSpans`, `steps.*.split`, and `testsLock` (`idle` numeric on Claude Code transcripts, `null` otherwise), `bkit-harvest.mjs` computes active/owner splits through `time-split.ts` and joins `ending: "failed"` outcomes cleanly in `runCheck`, and `run-facts.test.ts`, `workflows.test.ts`, and `pnpm test:harvest` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `reads Claude main and subagent chat timestamps for idle and records null on other hosts` fails on `claudeChatTimestamps` missing and non-Claude runs lacking `idle: null`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied` fails on `timeBlock` and `stepsBlock` omitting `split` and `activeSpans`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows` fails on `closeWorkflow` and `failVerb` writing outcome rows without `time.split`, `time.activeSpans`, `steps.total.split`, or `testsLock`
    - `scripts/harvest/bkit-harvest.test.mjs` `shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module` fails on `MARK_ROWS` missing `"test-span"` and `runRows` counting >5-minute test/lock spans as idle
    - `scripts/harvest/bkit-harvest.test.mjs` `latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs` fails on `latestOutcomes` collapsing same-`parentSha` failed and closed rows and `runCheck` reporting failed outcomes as `outcomeOnly`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Compute build per-kind median/p90 splits and `tests`-lock concurrency advice in `analysis.ts` and render them in `stats.ts`
  - **READ:** `§ Conventions` in `docs/technology.md`: formatting and compact-table conventions (`markdownTable` under `<!-- prettier-ignore -->`)
  - **UPDATE:** `computeRunFigures` in `.bkit/core/engine/commands/analysis.ts`: add `buildTimeSplit: BuildTimeSplitStats` (median `p50` and `p90` per kind across non-failed workflow `build` outcome rows carrying `time.split`, `runs`, `idleMeasuredRuns`, leaving older unsplit rows and `ending === "failed"` rows out) and `testsLockBusy: TestsLockBusyStats` (across all workflow `build` outcome rows carrying `time.split` and `testsLock`, failed runs included: resolve scalar `slots` from the latest non-null run in the window, compute `activeWindowMinutes` and `peakConcurrentBuilds` from `mergeSpans` / endpoint sweep over `time.activeSpans` with fallback `[[time.start, time.end]]`, `heldMinutes`, slot-normalized `busyShare = activeWindowMinutes > 0 && slots !== null && slots > 0 ? heldMinutes / (activeWindowMinutes * slots) : null`, `queueMinutes`, `giveUps`, `testShare = heldMinutes / sum(agentWork + tests)`, and `queueingStartsAtBuilds = slots !== null && slots > 0 && testShare > 0 ? Math.max(1, Math.floor(slots / testShare)) : null` with a plain-English fallback `adviceLine` when `slots === null`, `slots <= 0`, `activeWindowMinutes <= 0`, or `testShare <= 0` so `NaN` and `Infinity` never appear)
  - **UPDATE:** `runFigureSections` in `.bkit/core/engine/commands/stats.ts`: render `### Build time split` (`Kind | Median (min) | p90 (min)` table + `Idle measured on M of N split build runs`) and `### Tests lock & concurrency` (busy-share, queue-time, give-ups table + computed concurrency advice line)
  - **UPDATE:** `.bkit/core/engine/commands/analysis.test.ts`: unit tests verifying p50/p90 per kind on non-failed split build rows, exclusion of pre-split and failed rows from `buildTimeSplit`, inclusion of failed rows in `testsLockBusy` via `time.activeSpans`, and `null`-slots / zero-`testShare` guards
  - **UPDATE:** `.bkit/core/engine/commands/stats.test.ts`: unit test verifying `.bkit/stats.md` renders `### Build time split` and `### Tests lock & concurrency` with the concurrency advice line
  - **DEPENDS ON:** 3, 4, 5
  - **DONE WHEN:** `bkit stats` computes and renders build per-kind median/p90, `idle` measured run counts, `tests`-lock busy share from `time.activeSpans`, total queue time, and concurrency advice line (with finite guards when `slots === null` or `testShare <= 0`) while keeping older unsplit rows out of split percentiles, and `analysis.test.ts` and `stats.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computes build five-way p50/p90, idle coverage, tests-lock busy share and concurrency advice` fails on `RunFigures` lacking `buildTimeSplit` and `testsLockBusy`
    - `.bkit/core/engine/commands/analysis.test.ts` `guards testsLockBusy against null slots and zero testShare and scopes buildTimeSplit to non-failed runs` fails on `queueingStartsAtBuilds` producing `NaN` or `Infinity` or `buildTimeSplit` mixing aborted failed builds into medians
    - `.bkit/core/engine/commands/stats.test.ts` `renders Build time split medians/p90s and Tests lock concurrency advice in .bkit/stats.md` fails on `buildRepoStats` omitting `### Build time split` and `queueing starts at about`

<!-- bkit:task 6 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Lock-wait status-file timings, workflow test-span emitters, machine-lock migration, and docs/dist sync

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Write `outcome=acquired`, `wait_ms`, `held_ms`, and `slots` to `LOCAL_STACK_LOCK_STATUS_FILE` in `bkit-machine-lock.sh`, and parse them in `readLockStatus`
  - **READ:** `§ Shell Injection` in `docs/security.md`: safe argv handling in shell and subprocess wrappers
  - **READ:** `§ Test data` in `docs/testing.md`: use actual waiter/holder or command-entry signals for timing assertions rather than process-start order
  - **READ:** `§ Test data` in `docs/testing.md`: before any Group 3 tests run, the test writer prepares `tests/fixtures/machine-lock/machine-lock-6.2.0.sh` as test data. Recover the exact release bytes using `git show v6.2.0:.bkit/templates/scripts/ci/bkit-machine-lock.sh`, preserve the output byte for byte, and verify SHA256 `4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72`; do not copy the current working-tree template as this release fixture
  - **READ:** `§ Test data` in `docs/testing.md`: in the same test-writing step, prepare `tests/fixtures/machine-lock/machine-lock-6.3.0.sh` as test data. Recover the distinct release bytes using `git show v6.3.0:.bkit/templates/scripts/ci/bkit-machine-lock.sh`, preserve the output byte for byte, and verify SHA256 `13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c`; verify that the pre-change template and adopted repo copy match this released baseline before adding timing output
  - **UPDATE:** `_lsl_run_write_status` in `.bkit/templates/scripts/ci/bkit-machine-lock.sh`: record monotonic millisecond timestamps (`Time::HiRes::clock_gettime(CLOCK_MONOTONIC)`) guarded by `[ -x /usr/bin/perl ]` (defaulting `0` when `/usr/bin/perl` is unavailable so the missing-Perl refusal case still exits 73 cleanly) across `take_local_stack_lock` and command execution, hoist `_LOCAL_STACK_LOCK_SLOTS` (defaulted with `${_LOCAL_STACK_LOCK_SLOTS:-1}` for `bash -eu` source callers), keep deferred `TERM`/`INT`/`HUP` trap handling intact, and write `lock=<name>`, `outcome=<acquired|gave-up|refused|held-too-long>`, `holder=<note>` (empty `holder=` on `acquired` runs), `wait_ms=<ms>`, `held_ms=<ms>`, and `slots=<N>` atomically across both `acquired` exit paths (the deferred-trap cleanup and normal owned-lock release, gated on actually holding a lock so `CI=true` and reused-parent paths skip `outcome=acquired` emission) as well as exits `75`, `73`, and `124`
  - **UPDATE:** `_lsl_run_write_status` in `scripts/ci/bkit-machine-lock.sh`: keep the repository's adopted copy byte-identical to `.bkit/templates/scripts/ci/bkit-machine-lock.sh` (`dogfood-templates.test.ts:399`)
  - **UPDATE:** `readLockStatus` in `.bkit/core/engine/commands/lib.ts`: parse optional non-negative integer `waitMs`, `heldMs`, and positive integer `slots` fields onto `LockStatus` while omitting absent keys on 3-line legacy status files (`lib.test.ts:1195, 1201, 1212`) and keeping `classifyLockOutcome` returning `"gate"` for `outcome === "acquired"`
  - **UPDATE:** `.bkit/core/engine/commands/lib.test.ts`: unit test for `readLockStatus` and `classifyLockOutcome` with `acquired`, `gave-up`, `refused`, `held-too-long`, and legacy 3-line files
  - **UPDATE:** `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts`: change all three `expect(lines).toHaveLength(3)` assertions to `toHaveLength(6)` for give-up (line 1237), refusal (line 1256), and hold-limit stop (line 2403). Update the content assertions, including `holder=lone gate` and `holder=old awake gate`, and acquired-status cases, preserving nested-lock isolation by asserting outer `lock=tests` / `outcome=acquired` is not overwritten by the inner `other` lock; add integration assertions verifying `wait_ms`, `held_ms`, and `slots` across `acquired`, `gave-up` (exit 75), `refused` (exit 73), and `held-too-long` (exit 124) using actual waiter/holder or command-entry signals without tight millisecond thresholds, while preserving unset-state defaults, named-lock identity, partial FIFO replies, cancellation ownership, and process-group cleanup
  - **DEPENDS ON:** 4
  - **DONE WHEN:** the two release fixtures match their tagged SHA256 values (`v6.2.0`: `4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72`; `v6.3.0`: `13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c`), both `bkit-machine-lock.sh` copies are byte-identical and write `outcome`, `wait_ms`, `held_ms`, and `slots` on owned-lock releases and the gave-up, refused, and held-too-long outcomes. CI bypass and reuse of a parent lock emit no acquired record. `readLockStatus` parses them cleanly without breaking legacy 3-line files, and `lib.test.ts` and `machine-lock.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `readLockStatus parses wait_ms, held_ms and slots and keeps outcome=acquired as gate` fails on `readLockStatus` dropping `waitMs`, `heldMs`, and `slots`
    - `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` `run writes wait_ms, held_ms and slots to LOCAL_STACK_LOCK_STATUS_FILE across acquired, gave-up, refused and held-too-long runs` fails on acquired runs writing no status file and gave-up, refused, and held-too-long status files omitting `wait_ms=`

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Emit `test-span` timing rows and enrich `test-run` rows across workflow test and push commands, including exit-75 lock-wait give-ups
  - **READ:** `§ Test reports` in `docs/testing.md`: `bkit:test:file` and `bkit:gate:*` runner boundaries
  - **READ:** `runPushGate` in `.bkit/core/engine/commands/ci/push-gate.ts`: confirm `forwardStatusTo` already forwards `LOCAL_STACK_LOCK_STATUS_FILE` to `branches.ts` and keep `runPushGate` read-only on the working tree so `runWithReceipt` (`cleanHead`), `checkLanding`, and `gateMerged` never see a dirtied `status.jsonl`
  - **UPDATE:** `underTestsLock` in `.bkit/core/engine/commands/workflow/junit.ts`: importing only `../lib.js` and `../../ledgers/status.js`, capture `startedAt`, `endedAt`, `durationMs`, `lockWaitMs`, and `slots` on `LockedRun` and lock-free `runTestFile`, and export `appendTestSpan` writing a `type: "test-span"` mark row (`workflow`, `step`, `at`, `startedAt`, `endedAt`, `testMs`, `lockWaitMs`, `outcome`, `slots`) unconditionally when given an explicit `--file` (`status`) + `workflow` (matching `appendTestRun`), while implicit callers without `--file` (`tests changed`, `tests base`, `branches push`, implicit `tests run`) resolve via `resolveActiveRun` and no-op when no `IN_PROGRESS` run exists
  - **UPDATE:** `appendTestRun` in `.bkit/core/engine/commands/workflow/tests.ts`: add `startedAt`, `durationMs`, `lockWaitMs`, and `slots` to completed local `test-run` rows, and emit `test-span` rows from `tests run` (including exit-81 lock-wait give-ups while still writing no `test-run` row on lock-wait), `tests red`, and `tests green` (keeping `tests red` and `tests green` lock-free with `lockWaitMs: 0`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-changed.ts`: emit `test-span` timing rows (including exit-81 lock-wait give-ups) when an active workflow run exists
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.ts`: emit `test-span` timing rows (`lockWaitMs: 0`) against the active feature worktree `top` (never the throwaway base checkout `tmp`) after `runTestFile` executes
  - **UPDATE:** `runPush` in `.bkit/core/engine/commands/workflow/branches.ts`: emit a single `test-span` timing row (`testMs = status.heldMs ?? 0`, `lockWaitMs = status.waitMs ?? 0`) when `status !== null` and an active workflow run exists, emitting nothing on lockless pushes (`status === null`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.test.ts`: update line `154` for `LockedRun` timing fields and add unit test verifying `appendTestSpan` is a silent no-op outside any `IN_PROGRESS` workflow run
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`: update line `305` so exit-81 `tests run --file` asserts zero `test-run` rows plus one `gave-up` `test-span` row, and add integration tests verifying `test-span` and `test-run` rows across `tests run` (exit-81 give-up and acquired retry), `tests changed`, `tests red`, `tests green`, `tests base`, and `branches push` (confirming push receipts stay valid)
  - **DEPENDS ON:** 5, 7
  - **DONE WHEN:** every workflow test and push execution (`tests run`, `tests changed`, `tests red`, `tests green`, `tests base`, `branches push`) appends `test-span` start/end/wait rows — including exit-75 give-ups — without dirtying `runPushGate` receipts or circular imports (`pnpm build && node dist/cli.js help`), and `junit.test.ts` and `tests-lock.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `appendTestSpan is a silent no-op when no IN_PROGRESS workflow run exists` fails on `appendTestSpan` missing or writing rows outside an active workflow run
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span lockWaitMs on an exit-75 give-up and testMs plus lockWaitMs on the retry` fails on exit-81 `bkit tests run` writing no `test-span` row to `status.jsonl`
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` fails on `tests changed`, `tests red`, `tests green`, `tests base`, and `branches push` leaving zero `test-span` rows in `status.jsonl`

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Ship the idempotent `bkit-machine-lock.sh` upgrade migration in `core.ts` and register it in `docs/migrations.md`
  - **READ:** `§ Migrations` in `docs/migrations.md`: idempotency, dry-run writeset parity, old-shape test, and release-range registration
  - **READ:** `§ Test data` in `docs/testing.md`: use both tag-derived fixtures prepared by the Group 3 test writer before the group’s first test run. Retain older-release migration cases, byte-preservation checks, dry-run parity, and no-write second-run assertions
  - **UPDATE:** `migrateMachineLockCopy` in `.bkit/core/engine/install/modules/core.ts`: add both distinct shipped SHA256 values (`v6.2.0`: `4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72`; `v6.3.0`: `13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c`) to `SHIPPED_MACHINE_LOCK_HASHES` so only exact-byte unedited `6.1.0`–`6.3.0` copies are replaced with the current template (`unhashed` write, dry-run identical). Preserve consumer-edited copies and warn when they lack `wait_ms=`, naming `.bkit/templates/scripts/ci/bkit-machine-lock.sh` to merge by hand and explaining that lock-wait and held-time durations stay 0 until merged. This is the already-approved named-script migration; no other migration joins the work
  - **UPDATE:** `§ Migrations` in `docs/migrations.md`: add the `Machine-lock copies without wait and hold times` row naming `migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, `6.1.0-6.3.0`, and `core.integration.test.ts`, with both distinct tagged baselines and the exact-byte replacement rule
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: retain the existing v6.1.1 replacement case and warning tests. Add the two proposed cases below, each parameterized over v6.2.0 and v6.3.0. For each untouched fixture, dry-run must report `{ path: lock, action: "update", unhashed: true }` and preserve the old bytes. The first real upgrade must report the same update and write the new timing template. The second must report no lock-script write. For each edited fixture without `wait_ms=`, assert byte-for-byte preservation and the warning's named manual action. Verify each fixture's digest independently of the mutable current template
  - **DEPENDS ON:** 7
  - **DONE WHEN:** `bkit install` / `bkit upgrade` replaces only exact-byte unedited `6.1.0`–`6.3.0` `bkit-machine-lock.sh` copies idempotently (with matching dry-run writeset), the first real upgrade reports a lock-script update for each tagged baseline, including v6.3.0, edited variants remain byte-identical and warn to merge the named template by hand when lacking `wait_ms=`, `docs/migrations.md` documents the row, and `core.integration.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `replaces unedited v6.2.0 and v6.3.0 bkit-machine-lock.sh copies idempotently with dry-run parity` fails if either untouched release lacks a reported lock-script update, including when v6.3.0 matches the pre-change template and an empty writeset would otherwise pass parity
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `keeps consumer-edited v6.2.0 and v6.3.0 bkit-machine-lock.sh copies lacking wait_ms= and prints the merge warning` fails on `migrateMachineLockCopy` overwriting an edited copy or omitting the named manual-merge action

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Update shipped reference docs, rebuild `dist/` and mirrors via `pnpm bkit:generate` plus working-tree graphify refresh, and refresh `.bkit/stats.md`
  - **READ:** `§ Repo Authoring` in `.agents/rules.md`: edit canonical `.bkit/core/*` sources, rebuild `dist/`, re-render mirrors via `bkit upgrade`, and dogfood on a scratch consumer
  - **READ:** `§ Area breakdown` in `docs/areas.md`: current responsibility map for Workflow analysis, stats and harvest
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: update `§ Ledgers & Writers` (adding `bkit workflows fail` to the `outcome` row while preserving `close`, `utility`, and `orchestrator` for `telemetry.test.ts:2277-2295`), `§ Shared Blocks` (`time.split`, `time.activeSpans`, `steps.total.split`, `steps.byStep[*].split`), `§ Per-Kind Fields` (`outcome`: `ending: "failed"`, `cause?`, `failedStep?`, `testsLock?`, preserving the leading `summary` column at `jsonl.md:152, 226`), and `§ Identity / Dedup` (`ending === "failed"` `time.start` identity rule)
  - **UPDATE:** `§ Machine lock` in `.bkit/core/.bkit/templates.md`: document `outcome=acquired`, `wait_ms`, `held_ms`, and `slots` in `LOCAL_STACK_LOCK_STATUS_FILE`
  - **UPDATE:** `docs/observability.md`: update `§ [bkit-telemetry] prefix` (`bkit workflows fail` best-effort `outcome` append) and `§ Harvest — every repo, every chat` (recorded `tests` / `lockWait` / `ownerWait` span exclusion from 5-minute idle gaps and failed-run `time.start` join)
  - **UPDATE:** `§ Where tests live` in `docs/testing.md`: ensure unit test conventions remain accurate with `time-split.test.ts`
  - **UPDATE:** `docs/capabilities.md`: run `pnpm bkit:generate` followed by working-tree `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (when `graphify` is installed, per `bkit-generate-graph-refresh-reads-index-not-worktree` since `bkit:graph:refresh` reads the staged index)
  - **UPDATE:** `.bkit/stats.md`: regenerate via `node dist/cli.js stats` after `dist/`, `.bkit/core/.bkit/cli.md`, and host mirrors are refreshed
  - **DEPENDS ON:** 6, 8, 9
  - **DONE WHEN:** `pnpm bkit:generate`, working-tree `bkit-graphify.sh build` + `register` + `pnpm bkit:graph:check` (when `graphify` is installed), `pnpm build && node dist/cli.js help`, `node dist/cli.js stats`, `node dist/cli.js check`, and a scratch-consumer dogfood run of `node dist/cli.js upgrade` and `node dist/cli.js stats` exit 0 with clean formatting and prose lint
  - **TEST FIRST:** n/a — pure documentation, compiled `dist/`, and generated mirror sync

<!-- bkit:task 10 end -->

<!-- bkit:group 3 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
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

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `node dist/cli.js check` pass.
- [ ] **Test Synchronization:** `pnpm test:harvest` (`node scripts/harvest/bkit-harvest.test.mjs`) passes alongside Vitest, confirming Node 24 loads `.bkit/core/engine/commands/workflow/time-split.ts` directly without `tsx`.
- [ ] **Build Configuration:** `tsconfig.json` excludes `*.test.ts` and `*.integration.test.ts` from `dist/` (post-commit `pnpm build && pnpm bkit:check:dist` exits 0).
- [ ] **Unit (`telemetry.test.ts`, `time-split.test.ts`, `run-facts.test.ts`, `workflows.test.ts`, `analysis.test.ts`, `stats.test.ts`, `lib.test.ts`, `junit.test.ts`, `cli-doc.test.ts`):** all new and updated unit suites pass in isolated temp directories with no real `~/.claude` or `~/.cache/bkit` mutation.
- [ ] **Integration (`machine-lock.integration.test.ts`, `tests-lock.integration.test.ts`, `core.integration.test.ts`):** real `bash` + `/usr/bin/perl` flock contention tests and both tagged `v6.2.0` and `v6.3.0` upgrade migration tests pass with isolated `XDG_CACHE_HOME` temp directories.
- [ ] **Apply local migrations:** Not applicable — no SQL database; file-upgrade migration verified against a fresh scratch consumer checkout via `node dist/cli.js upgrade`.
- [ ] **Run all tests:** `pnpm test:coverage:unit`, `pnpm bkit:test:bats`, `pnpm bkit:test:awake`, `pnpm test:harvest`, and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Run `node dist/cli.js stats` in the repository root and inspect `.bkit/stats.md` to confirm `### Failed runs`, `### Build time split`, and `### Tests lock & concurrency` render cleanly alongside existing pre-split historical rows.
- [ ] **Step 2:** In a temporary consumer directory containing each tagged `v6.2.0` and `v6.3.0` fixture as `scripts/ci/bkit-machine-lock.sh`, run `node /path/to/dist/cli.js upgrade --dry-run` followed by `node /path/to/dist/cli.js upgrade` and verify each exact-byte copy updates to the new template with `wait_ms=` support, then repeat upgrade to verify idempotence. Repeat with an edited variant of each baseline and verify its bytes stay unchanged and the warning names the template to merge by hand.
