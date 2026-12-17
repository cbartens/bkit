## Session Prompt — this run's, newer than everything below

/bkit-plan https://github.com/cbartens/bkit/issues/910

## Issue description — oldest

### Problem

The orchestrator (the session that follows a workflow file) still carries a lot in its own memory: values set in one step and tested in a later one, counts of its own attempts, and gate boxes it ticks itself. None of this needs judgment. All of it is lost by a context compaction or by a resume in a new session, and no command prints it back.

#860 — Move deterministic bookkeeping and safe recovery into the engine (https://github.com/cbartens/bkit/issues/860) moves eight kinds of bookkeeping into the engine. A read of all six workflow files found six more groups that its scope and plan do not name. This issue is the follow-up for those. The full list with every line number is at https://github.com/cbartens/bkit/issues/860#issuecomment-6758621630.

None of these is a reproduced failure. Line numbers are from `dev` on 2026-11-10.

**1. Values that exist only in the orchestrator's memory.** No command stores them or prints them back.

- ship: `SHIP_OPENED_PR` (`bkit-ship.md:295`, `329`), `RECONCILE_NEXT` (`271`, `417`, `451`, `480`), `RECONCILE_REQUIRED` (`642`, `652`, `697`, `771`), `REVALIDATE_REASON` (`644`, `710-711`, `734`, `909`), `LIMIT_NEXT` (`658`-`820`), which step sent the run to the Merge Question (`824`, `862`), and `RUNTIME_HEADLESS`, printed once at `367` and needed again at the Merge Question (`76`).
- debug: `LOOP_POINT`, `LOOP_FIX`, `LOOP_LIMIT` (`bkit-debug.md:410-426`, `123`, `149`), `CI_REPRODUCED` (`524-528`), `DEBUG_MODE` (`415`, `556`), and "not headless", tested at `78` and `171` with no command in the file that prints it.
- build: steps that run "only if routed here" (`bkit-build.md:760`, `878`, `1048`, `1078`, `1110`), a resume noticed by a value "not being held" (`767`, `883`, `1054`, `1084`), `CONVERTED` (`504`), whether a test exception was written this pause (`230`), and the close block's outputs kept across a push retry (`1216`).
- plan and design: which of two blocks to run again after exit 81 (`bkit-plan.md:455`, `bkit-design.md:517`), and everything held past the hard stop for owner answers given after close (`bkit-plan.md:508-534`).
- every workflow: the text of the no-issue warning, shown again at close (`bkit-plan.md:72`, `134`, `477`; `bkit-design.md:573`; `bkit-build.md:341`, `123`, `1226`; `bkit-debug.md:717`).

**2. Counts the orchestrator keeps itself.**

- "This is the second exit 1" at `bkit-plan.md:276`, `403` and `527`.
- The gate poll in debug, "once per turn, for at most six turns" (`bkit-debug.md:841`).
- "Max 1 transition per run" for the switch from `gh` to the MCP tools (`bkit-plan.md:47`, and the same header line in every file). A row records the switch afterwards; nothing refuses a second one.
- The Grill's turn number and running question number (`bkit-design.md:271`, `276`, `286`, `288`, `297`).
- `REVIEW_PLAN` worked out from the round number (`bkit-plan.md:342-347`).

**3. Gate checklists.** Every step ends in a gate: a list of boxes the orchestrator ticks. `steps gate` (the command that checks a gate) appears 4 times in `bkit-design.md`, which has 12 gates, and 8 times in `bkit-ship.md`, which has 16. The other boxes are ticked from memory. Some assert something no command confirmed, for example "Worktree ready" (`bkit-build.md:464-466`), "Plan not revised" (`552-556`) and "Source files implemented" (`660-666`). No file says what ticking a box means or where a tick is recorded.

**4. Failure Path inputs supplied from memory.** `workflows fail` (the command that records a failed run) is given `--max-exceeded` only when the orchestrator remembers that a limit sent it there (`bkit-ship.md:89`). `stderr.log` is described as holding the failed command's output, and no command writes it (`bkit-plan.md:85`). No rule says which step to name when the failure happens inside the Decision Pause, inside the Failure Path itself, or in a header duty.

**5. When `gh` is missing, the orchestrator does the engine's work by hand.**

- It finds out by reading `runtimeGithubCli` in a row of the status file, with no command named (`bkit-plan.md:47`). The command that writes that row throws its output away (`bkit-plan.md:235`).
- It writes the engine's files itself, and the shape of the comments file is not given: `bkit-plan.md:143`, `bkit-design.md:143`, `bkit-build.md:350`, `bkit-ship.md:157`. PR and merge facts: `bkit-ship.md:285`, `683`, `753`. CI evidence, described only as "normalized": `bkit-debug.md:341`.
- It reads the PR's checks through the MCP tool and hands the answer back as `--poll-result` and `--attempts` (`bkit-debug.md:37`).

**6. Smaller ones.**

- `status resume` is described in the header (`bkit-plan.md:42`, `bkit-debug.md:43`) and run by no numbered step.
- Coverage rows and `FEATURE_CODE_STATE` are read back from the status file on resume with no command named (`bkit-ship.md:427`, `502`, `555`).
- Owner answers given after close are committed by hand, with no `bkit` command (`bkit-plan.md:530`, `bkit-design.md:617`).
- `--header=From={verify|holistic|challenge|tests|summary}` (`bkit-build.md:152`): no table maps the calling step to the value.

### Outcome

Every value a later step needs is stored by a command and printed back by a command. Across a turn boundary the orchestrator carries nothing except what the last command printed. A run resumed in a new session takes the same route as one that was never interrupted.

### Success criteria

- No step routes on a value that exists only in the orchestrator's memory. Each such value is printed by a command in the step that tests it.
- No step asks the orchestrator to count its own attempts. A command returns the count or refuses the extra attempt.
- Every gate box is either checked by a command or gone (see Open questions).
- `workflows fail` needs no input the orchestrator has to remember.
- When `gh` is missing, each file the orchestrator writes by hand has its shape written down, or a command takes the MCP output and writes the file.
- For each workflow, a test resumes a run after every step that sets one of the values in group 1 and reaches the same next step.

### Constraints and non-goals

- **Builds on #860.** It reuses that issue's run identity, its stored CI state and its correction budget, and adds no second mechanism for the same thing.
- **Behaviour stays.** When the workflows pause, their limits and their routes do not change.
- **Stack-agnostic and provider parity.** The workflow text changes ship in every host's render.
- **Docs in the same change:** `.bkit/workflows.md` and `.bkit/cli.md`.
- **Not in scope:** the calls that need judgment (the other sub-issues of the parent), and the recovery wording #860 rewrites.

### Decisions already made

- **A follow-up to #860, not added scope.** #860's plan stays as it is. (Owner, 2026-11-10.)

### Open questions

1. **Gate checklists (group 3).** They are the largest group and fit none of #860's eight findings.
   A) Every box is checked by `steps gate` from recorded evidence.
   B) Boxes with no command behind them are removed, and the rest stay as a reading aid.
   C) Split the gates into their own issue.
   No recommendation yet. It needs a count of how many boxes have no command behind them.
2. **One store or many?** Does the engine get one small "run state" store that any step can write and read, or does each value become a field on the row its own command already writes?
3. **Polling when `gh` is missing (group 5).** #860 has the poll command record its own observation. Who records it when the engine cannot reach the provider? This may be answered inside #860's build.
4. **The Grill's counters (group 2).** Do they move here, or with the Grill itself (see References)?
5. **Which items does #860's own pass over the workflow files already fix?** Its last task rewrites the callers in all six files. Check the list against the result before designing.

### References

- #905 — Model-independent orchestrators (https://github.com/cbartens/bkit/issues/905): parent, row 8 of its table.
- #860 — Move deterministic bookkeeping and safe recovery into the engine (https://github.com/cbartens/bkit/issues/860): this is its follow-up. The source list: https://github.com/cbartens/bkit/issues/860#issuecomment-6758621630
- #908 — Design Grill: an agent prepares the interview, the orchestrator relays (https://github.com/cbartens/bkit/issues/908): owns the Grill, whose counters are in group 2.
- `docs/plans/202611/860-move-deterministic-bookkeeping-plan.md`
- `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md`, `bkit-auto.md`
- `.bkit/core/engine/commands/workflow/status.ts`, `counters.ts`, `steps.ts`, `workflows.ts`, `runs.ts`

###### bkit:blocked-by start
- #860
###### bkit:blocked-by end

**Related delivery history:** [#905 — Feature: Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905).

## Issue comment — posted 2026-11-15T05:35:48.000Z

Related: #958 — Engine writes the files agents now hand-craft with shell scripts (https://github.com/cbartens/bkit/issues/958).

It overlaps with group 5 here only in kind. #958 covers files the orchestrator and subagents write by hand on every run (`decision-items.json`, `error.md`, result JSON, the `Verdict:` line), not only when `gh` is missing. Values held in the orchestrator's memory stay with this issue.

## Issue comment — posted 2026-11-17T11:36:49.000Z

Owner decision for the gate checklists, 2026-11-17 (v6.3 run):

- A tick box that no command reads is deleted.
- A tick box a command can check from recorded evidence becomes an engine check.
- The full list of deleted boxes is posted at the wave end; no per-box approval is needed first.

The same answer covers [#1014 — Engine fills in what agents copy, count, hand-write or tick](https://github.com/cbartens/bkit/issues/1014).

Settled without asking, as the build's working assumptions:

- New facts are fields on existing status rows, not new row types, and a status file written before the upgrade still resumes.
- The Design Grill counters stay with [#908 — Design Grill: an agent prepares the interview, the orchestrator relays](https://github.com/cbartens/bkit/issues/908).

## Issue comment — posted 2026-11-24T07:40:38.000Z

2026-11-24 · Tracker organisation

Filed [#910 — Bookkeeping: the engine keeps what the orchestrator remembers](https://github.com/cbartens/bkit/issues/910) as a **Task** under [#753 — Area: Development coordination](https://github.com/cbartens/bkit/issues/753) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

Former parent: [#905](https://github.com/cbartens/bkit/issues/905).

Status: Backlog · Priority: Medium · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-27T03:02:39.000Z

**Owner scope decision, November 27, 2026.** All four bookkeeping pieces remain in v6.3. That includes the fourth piece, which changes the values passed between workflow steps. Reconcile its inventory against the landed fix-loop, test-verdict and decision-routing changes, then plan and verify the remaining handoffs. The earlier suggestion to defer piece 4 is superseded.

Decision key `910-v63-includes-all-four-bookkeeping-pieces`.

## Issue comment — posted 2026-12-01T05:59:03.000Z

**2026-12-01 — Scope check after closing `#905`.**

- [#905 — Feature: Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905) is closed as not planned; all five workflow orchestrators are moving to the top model class ([#1136 — Run all orchestrators on top tier and default non-grill ask to false](https://github.com/cbartens/bkit/issues/1136)).
- This issue stays open and keeps its existing parent [#753 — Area: Workflow engine, dispatch and resume](https://github.com/cbartens/bkit/issues/753): deterministic engine bookkeeping is independent of orchestrator model strength (prevents state loss across compaction and resume, and hardens unattended child runs for [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260)).
- [#860 — Move deterministic bookkeeping and safe recovery into the engine](https://github.com/cbartens/bkit/issues/860) is closed, so `#910` is unblocked.

## Issue comment — posted 2026-12-04T01:30:15.000Z

**2026-12-04 — three findings from the Tech debt review folded in here.** Source: [#964 — Tech debt review](https://github.com/cbartens/bkit/issues/964). They were parked on [#905 — Feature: Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905), which closed as not planned on 2026-12-01, so no issue tracked them anymore. Each one is a value that lives only in the orchestrator's memory. If the context gets summarised or the session dies, that value is lost, and a resume can't rebuild it. That is exactly what this issue is about.

- **K6 (MEDIUM), `bkit-debug`.** The loop question's values are held only in memory:
  - `LOOP_POINT`, `LOOP_FIX`, `LOOP_LIMIT`, `LOOP_ATTEMPT`, `LOOP_MAX`, `LOOP_ASK` (`:413-431`, used at `:155`)
  - `DIAGNOSE_MODE`
  - a six-turn count (`:866`)

  `DEBUG_MODE` and `CI_REPRODUCED` are already engine-backed (`steps.ts:1195-1196`, `status.ts:323-325`), so those two can serve as the pattern for the rest.
- **N7 (MEDIUM), `bkit-design`.** Also held only in memory:
  - `REVIEW_SPIKE` (`:431`, `447`, `474`)
  - `SUMMARY_VERDICT` (`:556`, `589`)
  - `LOCK_TOKEN`
  - every interview answer until Step 3.5 (`:308`)

  `status row --type=owner-answer` (`:288`) stores no text, so even the owner's answers aren't kept.
- **O11 (LOW), `bkit-plan`.** Decisions made only in memory:
  - "second exit 1" (`:288`, `:430`, `:559`)
  - the scan of problem kinds (`:287`)
  - whether open questions exist (`:507`)
  - the verdict passed back to the engine (`:477`)

Line numbers are from the review, so check them against current `dev` before building.
