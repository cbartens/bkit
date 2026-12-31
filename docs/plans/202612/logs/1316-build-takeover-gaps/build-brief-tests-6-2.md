# Brief: group 6 — Challenge round 3 findings (tests)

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
- Group 5: Challenge round 2 findings — done
  - TASK 15: A converted plan that `tests plan-check --input` refused for a lost criterion passes the next time the build starts, because Step 4 then takes it for a plan that needed no conversion — done
  - TASK 16: A group gate that is red only on a later group's `node --test`, bats or workspace-package test still starts fix rounds that cannot clear it, because `loops next` compares the report's file text with the planned path as it stands — done
- Group 6: Challenge round 3 findings — this group
  - TASK 17: A regression in `other suite > gate assertion` of a `node --test` file goes on without a fix round, because the gate's row holds that runner's failing tests without their suite, and `loops next` takes the one name for the later group's test — done
  - TASK 18: A line in a comment or in the plan that looks like bkit's own plan heading is taken for the earlier plan section, so a deleted comment comes back as the plan, and a plan that quotes the heading loses its text above that line — done
  - TASK 19: A quoted plan heading marked with a leading `\` is no heading any more, so `tests plan-check --input` takes that line and the lines below it for accepted conditions and refuses a converted plan that lost nothing — open

### Skills to read

None.

## The work

<!-- bkit:task 19 start -->

- [ ] **TASK 19:** A quoted plan heading marked with a leading `\` is no heading any more, so `tests plan-check --input` takes that line and the lines below it for accepted conditions and refuses a converted plan that lost nothing
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3910`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: in `inputVerb`, a line of a section's text that starts with `## Plan — ` gets a second space after `##`. This mark replaces the leading `\` of TASK 18. The comment above it says what the mark does. `.bkit/core/engine/commands/workflow/tests.ts` stays as it is.
  - **DONE WHEN:** a quoted `## Plan — ` line stays a heading in the build input, so it still ends the Success Criteria section above it, and only bkit's own heading matches the search for the plan section. `tests plan-check --input` reports no lost condition for a plan that quotes the heading below its criteria, for an issue text with a `## Plan — ` heading below its criteria, and for the heading quoted in a closed code block, when the plan kept every condition. A condition that is really lost is still reported. Building the input again marks the line once. Everything in the `DONE WHEN` of TASK 18 still holds. The manager approved the fix (`build-decision-1-14.md` Q1).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a plan that quotes its own input heading keeps its whole section` fails on the leading `\` where the quoted heading must have two spaces after `##`

<!-- bkit:task 19 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| workflows input keeps the text a conversion read | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 15 |
| a deleted comment that quotes the plan heading does not come back as the plan section | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 18 |
| a plan that quotes its own input heading keeps its whole section | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 18 |
| a plan that quotes its own input heading keeps its whole section | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 19 |

### Planned tests taken over from earlier tasks

- TASK 19 `.bkit/core/engine/commands/workflow/workflows.test.ts` `a plan that quotes its own input heading keeps its whole section` — taken over from TASK 18; rewrite that test case so it fails until this task's code exists
