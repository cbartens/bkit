# Brief: group 1 — Fix-loop progress and plan path containment (tests)

Plan: Count a plan-only fix that cuts failures; contain paths Implementation Plan

## Why and what

### Context

Issue #1314 closes two gaps left by #1216: substantive fixes to the current plan do not count as loop progress, and verification inputs can escape the checkout. Two tasks in one group; caps are 5 tasks / 25 tests per group and 10 tests / 3 test files per task.

### Narrative

A build correcting its own plan continues when the next comparable verification reports fewer failures. A mistaken path into another checkout is refused before the command reads that input or changes files, status or commits.

### Success Criteria

- A verify or holistic fix round that edits only the run's plan file and lowers the next verification's failure count makes `bkit counters progress` and `bkit decisions counts --loop=verify|holistic` report `trend: "closing"`.
- `SOURCE_PATHS` stays as it is for `build.tests` and `decisions skip`: a `tasks tick` or Decision Pause plan edit still does not count as a source change.
- `steps finish --workflow=build --step=build-plan-verify` and `build-plan-verify-holistic` exit `EXIT.USAGE` (2) before reading an escaped input or causing effects when `--plan`, `--green` or `--decision` escapes the checkout. Outside files, the index, status rows and commit history stay unchanged.
- Unchanged or higher failure counts retain `stuck` / `worse`; tick-only edits and edits to another plan do not qualify. Existing source-based progress and unknown/comparability rules remain intact.
- Absolute file paths within the active checkout remain accepted.

### Out of Scope

Keep `SOURCE_PATHS`, the tests loop and `decisions skip` unchanged.

No new sandbox, repository-wide scan or race-proof filesystem layer.

Normal review, test and retry limits apply. Stop before any additional protected change.

### Sensitive-file changes

**Sensitive-file changes:** None

## Where it fits

- Group 1: Fix-loop progress and plan path containment — this group
  - TASK 1: Count a non-tick plan edit as a change for verify and holistic loops — no tests to write (code step still open)
  - TASK 2: Refuse plan, green and decision paths outside the checkout — no tests to write (code step still open)
  - TASK 3: Commit the group verification rows in the temporary Git repository before checking source changes. — open
  - TASK 4: Commit whole-build verification rows in the same fixture before checking source changes. — open
  - TASK 5: Use supported plan and green paths for both successful finish calls. Keep the unsupported decision flag rejection and verify decision containment through task preparation. — open

## The work

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Commit the group verification rows in the temporary Git repository before checking source changes.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: in the tests step only. Retain every original criterion and assertion on supported behavior.
  - **DONE WHEN:** The full matrix runs through both commands and retains the false source-change assertion.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress reports trend closing when a plan-only fix reduces verify failures` fails on a substantive plan-only fix remaining stuck after failures drop, or missing verification history yielding null instead of false.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Commit whole-build verification rows in the same fixture before checking source changes.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: in the tests step only. Retain every original criterion and assertion on supported behavior.
  - **DONE WHEN:** The full matrix runs through both commands and retains the false source-change assertion.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress counts only substantive current-plan fixes for holistic progress` fails on a substantive plan-only fix remaining stuck after failures drop, or missing verification history yielding null instead of false.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Use supported plan and green paths for both successful finish calls. Keep the unsupported decision flag rejection and verify decision containment through task preparation.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: in the tests step only. Retain every original criterion and assertion on supported behavior.
  - **DONE WHEN:** Both verification modes pass all escape and absolute path controls without adding a flag.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd` fails on escaped plan or green input being used before refusal, or an unsupported decision flag in a success case.

<!-- bkit:task 5 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `loopProgress reports trend closing when a plan-only fix reduces verify failures` — real Git fixture with only `docs/plans/202610/1-x-plan.md` changed, failures 5 to 2; assert direct result, counters progress and decisions counts; include unchanged/higher counts, tick-only/other-plan and tests-loop controls | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 1 |
| `loopProgress counts only substantive current-plan fixes for holistic progress` — real Git fixture through both commands, checkbox controls, latest-unchanged round, unknown SHA and comparability controls; decisions skip remains source-only | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 1 |
| `steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd` — both verification steps and all three flags, real filesystem/Git, traversal/outside absolute/file symlink/parent symlink; no outside content read, generation, tick, index/status/commit effect; inside absolute positive controls | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 2 |
| loopProgress reports trend closing when a plan-only fix reduces verify failures | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| loopProgress counts only substantive current-plan fixes for holistic progress | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 4 |
| steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |

### Planned tests taken over from earlier tasks

- TASK 3 `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress reports trend closing when a plan-only fix reduces verify failures` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
- TASK 4 `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress counts only substantive current-plan fixes for holistic progress` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
- TASK 5 `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists

## Deviations

publish=false
