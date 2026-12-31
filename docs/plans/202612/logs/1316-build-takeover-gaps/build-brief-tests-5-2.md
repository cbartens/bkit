# Brief: group 5 — Challenge round 2 findings (tests)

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
- Group 2: Challenge round 1 findings — done
  - TASK 6: A group gate that is red on a later group's test and also on a stage that writes no report (`prose`, `slop`, `instructions`, `mirror`, `graph`, `tables`) prints `continue`, so the build leaves the group with its own red unfixed — done
  - TASK 7: A regression in `other suite > gate assertion` goes on without a fix round, because a later task plans the bare name `gate assertion` in the same file — done
  - TASK 8: A converted plan that kept every condition is refused twice over formatting alone, and the build ends in the Failure Path — done
  - TASK 9: A converter that keeps a condition's words but adds an exception to them passes the check, so the build drops part of what the owner accepted — done
  - TASK 13: A condition that differs from the plan only in emphasis marks on part of a word is refused — done
- Group 3: Challenge round 1 findings — done
  - TASK 10: One unclosed code fence in the session prompt or an older comment hides every later heading, so a plan that lost its success criteria passes — done
  - TASK 12: A code fence left open in the session prompt or in a comment hides every later Success Criteria heading, and the plan check passes a plan that lost those criteria without saying that it compared none — done
  - TASK 14: A code block in a list item, with one line or its closing marks not indented like its opening marks, hides every later heading of the same part, so a plan that lost a criterion passes — done
- Group 4: Challenge round 1 findings — done
  - TASK 11: The manager can answer `Fix now` on a planned test found wrong a second time when the item mentions a protected file, although the owner must decide — done
- Group 5: Challenge round 2 findings — this group
  - TASK 15: A converted plan that `tests plan-check --input` refused for a lost criterion passes the next time the build starts, because Step 4 then takes it for a plan that needed no conversion — open
  - TASK 16: A group gate that is red only on a later group's `node --test`, bats or workspace-package test still starts fix rounds that cannot clear it, because `loops next` compares the report's file text with the planned path as it stands — open

### Skills to read

None.

## The work

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** A converted plan that `tests plan-check --input` refused for a lost criterion passes the next time the build starts, because Step 4 then takes it for a plan that needed no conversion
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:637` · **Round:** 2
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: `workflows input` writes the plan part of the earlier input instead of the converted plan, and prints `converted: true`, ONLY while the plan on disk is, byte for byte, what the last conversion wrote and no step after Step 4 has run since that conversion. Everything else in the input is today's. The earlier input is the run's own, or the one a new run moved into `build-run-{n}/`. In every other case it writes today's input and prints no `converted` key, so the output that an existing test checks stays as it is.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: one short sentence in Step 2 that holds `CONVERTED` when `converted` is true, with the matching line of `.bkit/instructions.md`, and the new output key in `.bkit/core/.bkit/workflows.md` or `cli.md` where the command's output is described.
  - **DONE WHEN:** a plan that a conversion wrote and that never passed the compared check is compared again on a resume and in the next run, with the input that the conversion read, and a lost condition is still refused. A plan that no conversion wrote is still checked without `--input`. A plan that a person or `/bkit-plan` changed after the refusal is their plan: it gets today's input and no `converted: true`. The manager approved the edit of the protected `bkit-build.md`, and the changes to `workflows.ts` and `workflows.test.ts` (`build-decision-1-12.md` Q1). The workflows' word limit rises by exactly the added words, at most 30. The code in `workflows.ts` stays within about 50 lines without comments.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Step 4 compares an earlier conversion with its input on a resume` fails on `CONVERTED` of the running session being the only condition for `--input`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows input keeps the text a conversion read` fails on the second call replacing the first input with one that ends in the converted plan; its contrast case, a plan changed after the conversion, gets today's input without `converted: true`

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** A group gate that is red only on a later group's `node --test`, bats or workspace-package test still starts fix rounds that cannot clear it, because `loops next` compares the report's file text with the planned path as it stands
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/loops.ts:53` · **Round:** 2
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.ts`: only the file comparison inside `redOnLaterTestsOnly`. A reported path that is itself a tracked file counts only as that file. Else it counts as the one tracked file that ends with it on a whole path part. Reuse `caseFile` in `tests-base.ts` or its parts where they fit.
  - **DONE WHEN:** a failing test counts as the later group's test when its report names the planned file by an absolute path inside the checkout, or by a trailing part of the path that only one tracked file has. A path that fits two tracked files or none, or an absolute path outside the checkout, still starts a fix round. The manager approved this edit of the protected `loops.ts`, which carries out Q29 A (`build-decision-1-12.md` Q2).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `a gate red only on a later group's test goes on for each runner's file form` fails on `fix` for an absolute path, for a bats base name and for a path relative to its package
    - `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `a report path that fits two tracked files starts a fix round` fails on its contrast case, the same base name with one tracked file, printing `fix` instead of `continue`

<!-- bkit:task 16 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Verify logs a wrong planned test as `test-wrong` and names it on the `Loosened` line, and Step 9 sends it to the tests step | contract | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| The fixer skips a `test-wrong` gap | contract | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| Step 4 passes the input file to `plan-check` only after a conversion | contract | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| A group gate that is red only on tests of a later group goes on to that group and starts no fix round | integration | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` | 5 |
| A group gate that is also red on another test starts a fix round | integration | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` | 5 |
| a bare planned name that fits two failing tests starts a fix round | Integration | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` | 7 |
| Step 4 compares an earlier conversion with its input on a resume | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 15 |
| workflows input keeps the text a conversion read | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 15 |
| a gate red only on a later group's test goes on for each runner's file form | Integration | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` | 16 |
| a report path that fits two tracked files starts a fix round | Integration | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` | 16 |

### Planned tests that already exist

- TASK 15 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Step 4 compares an earlier conversion with its input on a resume` — exists at `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:6019`; update that test in place: add expectations, never remove or loosen one
- TASK 15 `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows input keeps the text a conversion read` — exists at `.bkit/core/engine/commands/workflow/workflows.test.ts:5066`; update that test in place: add expectations, never remove or loosen one
- TASK 16 `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `a gate red only on a later group's test goes on for each runner's file form` — exists at `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts:470`; update that test in place: add expectations, never remove or loosen one
- TASK 16 `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `a report path that fits two tracked files starts a fix round` — exists at `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts:483`; update that test in place: add expectations, never remove or loosen one
