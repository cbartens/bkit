## Session Prompt — this run's, newer than everything below

/bkit-plan #952

Owner decisions already settled (follow strictly):
1. Single issue planned with 3 cohesive task groups per decision `952-single-issue-plan-with-three-task-groups`:
   - Group 1: Failed-run `ending: "failed"` outcome row + closed-list `cause` + `bkit stats` failed-runs line.
   - Group 2: Engine time split (`agentWork`, `tests`, `lockWait`, `ownerWait`, `idle`, per-run & per-step) + Claude Code chat-transcript idle reader at close (`IDLE_GAP_MS = 5 min`, non-Claude hosts record `idle: null`, per decision `952-idle-time-from-chat-transcripts-at-close`; other hosts live in follow-up issue 1046) + `bkit stats` busy-share concurrency advice line.
   - Group 3: Lock-wait recording via status file (per decision `966-tests-lock-outcome-by-status-file`) + `scripts/ci/bkit-machine-lock.sh` update + idempotent install/upgrade migration (replace unedited old copy, keep & warn edited copy, test on old shape, row in `docs/migrations.md`).
2. Split starts with the release that adds it; older rows stay unsplit. No harvest schedule here.
3. NEVER name any bkit consumer anywhere in the plan, logs, or ledgers.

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
