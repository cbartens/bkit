# Brief: group 2 — Challenge round 1 findings (tests)

Plan: Close the build workflow's takeover, verify and plan-convert gaps Implementation Plan

## Why and what

### Context

Five gaps in how `/bkit-build` hands work between its steps let a run lose work it still owes, skip a check or stop on a red it cannot clear. Issue: [#1316](https://github.com/cbartens/bkit/issues/1316).

### Narrative

Five gaps in how `/bkit-build` hands work between its steps. Each one lets a run lose track of work it still owes, skip a check it should run, or stop on a red it cannot clear.

A takeover is a later task that rewrites a test an earlier task already wrote. A borrowed Step 7 is the tests step of a takeover group, run while another group is still being worked on.

1. **A takeover interrupted inside another group's tests can lose its way back.** After the borrowed test writer records its completion, `status resume` returns Step 7 of the takeover group, not the step the run came from. Ordinary and borrowed Step 7 write the same rows, so the log cannot say who called, or which group to return to. **The owner keeps this fallback** (see Open Questions & Assumptions), so this issue records the decision and changes no code for it.
2. **A takeover group that a `Fix now` task adds is never pending.** `pendingTakeoverGroups` in `.bkit/core/engine/commands/workflow/open-decision.ts` counts only tasks that a `build-takeover` status row names. Only `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts` writes that row, when `steps finish` refuses a change to an earlier test. When the owner answers `Fix now` and the new plan task takes over an earlier test, no such row is written, so `tasks takeover --pending` does not list the group and its tests are not written first.
3. **Verify has no route for a planned test that is itself wrong.** Step 9 sends work back to the tests step only when `VERIFY_LOOSENED` is not `none`. Every other fixable gap goes to the fixer, and no code step may rewrite a planned test. So a planned test that looks in the wrong place has nowhere to go. In the build of #1208, a planned test read the wrong table row and could not pass however correct the code was.
4. **Plan convert can drop a condition the owner accepted.** `tests plan-check` reads the plan alone, so it cannot compare a converted plan with the conditions in the issue. A converted plan that loses one passes.
5. **A group gate has no route for a red that only a later group clears (`HIGH`).** The gate of one group can fail on a test that a later group's task rewrites or makes pass. No code step may edit a planned test, and a gate re-run looks for pending takeovers in the current group only. So the build spends its fix rounds on a red that no step of this group can clear. The plan reviewer is told to catch such a plan, but can miss it.

### Success Criteria

- A takeover group that a `Fix now` task adds, with no `build-takeover` row, is reported pending until its tests are recorded.
- A planned test that is itself wrong goes back to the tests step once. The second time, the owner decides.
- `tests plan-check` refuses a converted plan that lost a line of Success Criteria or a recorded `Decided (owner …)` line.
- The kept fallback for an interrupted takeover is recorded in `docs/decisions.jsonl`.
- When every failing test of a group gate is named by a later group's open task, the build goes on to that group without a fix round. Those tests must pass in the later group's gate, or in the holistic gate when that group is the last one.

### Out of Scope

- The graph finding from the same audit row (`failures-33`) is not part of this issue.
- Holistic verify rounds. They do not use the `Loosened` line, so a wrong planned test found there still goes to the owner or the fixer as today.

## Where it fits

- Group 1: Build workflow hand-off gaps — done
  - TASK 1: Report takeover groups that a `Fix now` task adds as pending — done
  - TASK 2: Send a planned test that is itself wrong back to the tests step — done
  - TASK 3: Let `tests plan-check` compare a converted plan with the accepted conditions — done
  - TASK 4: Record the kept fallback and close the ledger rows — done
  - TASK 5: Go on to the later group when only its tests keep a group gate red — done
- Group 2: Challenge round 1 findings — this group
  - TASK 6: A group gate that is red on a later group's test and also on a stage that writes no report (`prose`, `slop`, `instructions`, `mirror`, `graph`, `tables`) prints `continue`, so the build leaves the group with its own red unfixed — open
  - TASK 7: A regression in `other suite > gate assertion` goes on without a fix round, because a later task plans the bare name `gate assertion` in the same file — open
  - TASK 8: A converted plan that kept every condition is refused twice over formatting alone, and the build ends in the Failure Path — open
  - TASK 9: A converter that keeps a condition's words but adds an exception to them passes the check, so the build drops part of what the owner accepted — open
- Group 3: Challenge round 1 findings — next
  - TASK 10: One unclosed code fence in the session prompt or an older comment hides every later heading, so a plan that lost its success criteria passes — open
  - TASK 12: A code fence left open in the session prompt or in a comment hides every later Success Criteria heading, and the plan check passes a plan that lost those criteria without saying that it compared none — open
- Group 4: Challenge round 1 findings — later
  - TASK 11: The manager can answer `Fix now` on a planned test found wrong a second time when the item mentions a protected file, although the owner must decide — open

### Skills to read

None.

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** A group gate that is red on a later group's test and also on a stage that writes no report (`prose`, `slop`, `instructions`, `mirror`, `graph`, `tables`) prints `continue`, so the build leaves the group with its own red unfixed
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/loops.ts:40` · **Round:** 1
  - **DONE WHEN:** a group gate that failed for any reason besides a later group's planned test starts a fix round. The owner decided how ("Q50 A", `docs/plans/202612/logs/1316-build-takeover-gaps/build-decision-1-2.md` Q1 and Q2): in both gate scripts, every failed stage that has no report of its own writes a JUnit case that names the stage. What passes and what fails does not change. One sentence in `.bkit/core/.bkit/workflows.md` § Group gate says that a project's own check must report every failed stage. A stage that wrote its own failing case gets no second one, because an extra failure would start a fix round for a later group's test. In the template, a stage that a consumer adds reports its failure without further code
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `every failing stage writes a JUnit case` fails on a red `slop` or `tables` stage leaving no case in `BKIT_TEST_REPORT_DIR`
    - `scripts/gate/bkit-gate-changed.test.mjs` `the template gate writes a JUnit case for a failing stage without a report` fails on a red stage of a template copy, one added by a consumer included, leaving no case in `BKIT_TEST_REPORT_DIR`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** A regression in `other suite > gate assertion` goes on without a fix round, because a later task plans the bare name `gate assertion` in the same file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/loops.ts:54` · **Round:** 1
  - **DONE WHEN:** one planned test covers at most one failing test. When a bare planned name fits several failing tests of its file, `loops next` prints `fix`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `a bare planned name that fits two failing tests starts a fix round` fails on `continue` for `later suite > gate assertion` together with `other suite > gate assertion`

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** A converted plan that kept every condition is refused twice over formatting alone, and the build ends in the Failure Path
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:1284` · **Round:** 1
  - **DONE WHEN:** a condition is found when it differs from the plan only in line wraps, emphasis marks, link brackets or table padding, text inside an HTML comment is no condition, and a missing or changed condition is still refused.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a condition wrapped over two plan lines` fails on an `accepted` problem
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a criteria table with other separator padding` fails on an `accepted` problem
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a condition the plan formatter rewrote` fails on an `accepted` problem
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check ignores a multi-line HTML comment in the criteria` fails on an `accepted` problem for the comment's text

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** A converter that keeps a condition's words but adds an exception to them passes the check, so the build drops part of what the owner accepted
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:1285` · **Round:** 1
  - **DONE WHEN:** outside `### Dropped`, a condition counts only when a whole plan item equals it after the formatting differences of Task 8 are removed. Under `### Dropped`, a link to the replacing comment may follow it. Tasks 8 and 9 change the same comparison, so build them together.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check refuses a condition with words added before or after it` fails on exit 0 for both plans

<!-- bkit:task 9 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A converted plan that lost a Success Criteria line is refused | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| A converted plan that lost a `Decided (owner …)` line is refused | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| A condition with other spaces or markers, or quoted under `### Dropped`, is accepted | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| A group gate that is red only on tests of a later group goes on to that group and starts no fix round | integration | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` | 5 |
| A group gate that is also red on another test starts a fix round | integration | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` | 5 |
| every failing stage writes a JUnit case | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 6 |
| the template gate writes a JUnit case for a failing stage without a report | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 6 |
| a bare planned name that fits two failing tests starts a fix round | Integration | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` | 7 |
| plan-check accepts a condition wrapped over two plan lines | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check accepts a criteria table with other separator padding | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check accepts a condition the plan formatter rewrote | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check ignores a multi-line HTML comment in the criteria | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check refuses a condition with words added before or after it | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 9 |
| plan-check still finds a lost criterion after an unclosed fence in an earlier part | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 10 |
| plan-check reads the criteria after a session prompt that leaves a code fence open | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 12 |
| plan-check reads the existing plan's criteria after a comment that leaves a code fence open | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 12 |

## Deviations

Run constraints from the manager of run #1147, copied word for word:

- The new rules do not apply to this build itself.
- Overlap: #1376 (Let the manager decide what Decision order settles and can be undone) changes `open-decision.ts`, `decisions.ts`, `bkit-build.md` and `workflow-shape.test.ts` on its own branch, and #1374 changes one sentence in `bkit-build.md` that begins with what the input file holds. Leave their wording alone and change only the lines your tasks need. Whichever lands second merges `dev` and keeps both.
- Task 5 must not let any other red through: a gate that also fails on a test no later group names, or that names no failing test, starts a fix round as today.
- The word limits: trim words only in the sentences you change. If the new text still passes a limit, stop and post the exact old and new counts for `rules`, `prompts` and `workflows`. The owner approves them.
- Allowed files: those in the issue's tasks, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion stays: name it in your next comment and go on. Anything else: stop and report the file, the exact change and the reason.
- This machine runs as root, which breaks 16 permission tests. Put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Four more integration tests fail here because of the machine (https://github.com/cbartens/bkit/issues/1399): two in `machine-lock.integration.test.ts` and two direnv tests in `husky-pre-push.integration.test.ts`.
- Four lines in `.husky/pre-push`: Do not change that file and do not remove the lines.
- `docs/capabilities.md`: it cannot be refreshed here, because `graphify` is missing.
- Never take Claude Code's `rm` stand-in off `PATH`, for no test and in no helper agent.

For subagents: "stop and post" and "stop and report" mean: write it in your log as `BLOCKED` with the exact counts or change. Do not commit, push or comment.

Added by the manager for this fix round, copied word for word:

- **TASK 11 waits.** Build every other task, also TASK 12, and leave TASK 11 open.
- **TASKS 8 and 9** change the same comparison: build them together. **TASKS 10 and 12** are the same fault: one fix, and keep all three tests.
- **The template script:** every stage that a consumer adds must be able to report a failure as well. A change in another protected file is a new question.
- **`.bkit/core/.bkit/workflows.md`:** Put your changes only into § Verdict vocabulary, § Group gate and § Test-first.
- The word limits stay: prompts 89966, workflows 59159.

Owner decision for TASK 6: read `docs/plans/202612/logs/1316-build-takeover-gaps/build-decision-1-2.md`. It approves the edits of `scripts/gate/bkit-gate-changed.mjs`, `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` and `scripts/gate/bkit-gate-changed.test.mjs`, and nothing else protected.
