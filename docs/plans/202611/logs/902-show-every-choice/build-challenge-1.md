Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A ship run resumed after a debug run drops that debug run's choices from its `## Decisions Taken Without You` roll-up: the owner stops at the Merge Question (run stays IN_PROGRESS, `bkit-ship.md:851`), runs `/bkit-debug`, whose ask-off Loop Question records a `debug.fix` row, then `/bkit-ship` resumes with no new `workflow-started` row (`workflows.ts:2661`, `lastRun` is per workflow), so `e.at < started.at` compares against the first ship start and filters the debug row out; build rows written in the same gap fall back to legacy lines only
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:2272`
  - **DONE WHEN:** `featureRows` keeps every design, build and debug choice row of the feature's status file whatever its time relative to the ship run's start row, so a resumed ship lists choices from runs that ran between its attempts, matching `.bkit/core/.bkit/workflows.md:1048` ("ship also lists the rows of the feature's earlier design, build and debug runs") and plan line 71.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows summary > ship rolls up choice rows written after a resumed ship run started` fails on a status file of `workflow-started` ship at `2020-01-04T00:00:00Z`, then `workflow-started` debug at `2020-01-05T00:00:00Z` and a `debug.fix` choice row at `2020-01-05T00:01:00Z`, with no second ship start row: the `## Decisions Taken Without You` section of `ship-summary.md` lacks `debug.fix`.

<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Two ask-off Loop Question choices from different debug runs show as one line at ship: diagnose files are numbered by the run's own test round (`debug-failure-diagnose-{NORMAL_ATTEMPT}.md`, `bkit-debug.md:96,610`), so debug run 1 and debug run 2 both record `debug.fix` / `Q1 — Fix` / `B) Try again` with artifact `debug-failure-diagnose-2.md`; the `choiceRowsOf` key `[workflow, point, artifact ?? file, q, question, chose]` matches and the second run's choice is dropped (an empty `LOOP_ARTIFACT` collapses the same way)
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary.ts:515`
  - **DONE WHEN:** Choice rows that belong to different runs of the feature never share a dedupe key (the key tells the run apart, not the row's `at`), so each debug run's recorded choice gets its own line at ship, while a `--fix-task` copy within one run (`decisions.ts:966-971`, fresh `at`, same run) still lists once; `.bkit/core/.bkit/workflows.md:1048` names the new key.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows summary > ship lists the same Loop Question choice from two debug runs as two lines` fails on a status file of two debug runs (each a `workflow-started` debug row then a `debug.fix` choice row with `question` `Q1 — Fix`, `chose` `B) Try again`, the same `reason` and the same `artifact` `${SREL}/debug-failure-diagnose-2.md`), then a ship start: the section holds one line starting `- debug.fix ` instead of two.

<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->

- [ ] **TASK 3:** After an owner-stopped grill (answers under `Assumed, not confirmed` though the owner was asked), the unconditional Gate 3 line `Assumed answers recorded (decisions record)` tells the agent to run the record anyway; `decisions record --from-grill` checks nothing about who was asked and stamps every row `why: ask:false` (`decisions.ts:690`), so the design and ship summaries list stopped-interview answers as taken because `ask` was off, the case Open Question Q3 and plan line 121 keep out
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-design.md:342`
  - **DONE WHEN:** The Gate 3 line carries the step 5 condition (recorded only when nobody was asked, `decisions record --from-grill`), as plan line 558 (`Assumed answers recorded when nobody was asked (decisions record --from-grill)`) and test row 162 scope it, so a gate review after an owner-stopped grill neither records rows nor reads the gate as unmet.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `every ask point records the choice it takes without asking > bkit-design.md Gate 3 names the grill record only when nobody was asked` fails on the `### 🔒 Gate 3 — Grill` checklist line that names `decisions record`: it lacks `nobody was asked`.

<!-- bkit:task 3 end -->
