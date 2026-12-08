# Brief: group 3 — Challenge round 1 findings (tests)

Plan: One Planned-Test Lock Implementation Plan

## Why and what

### Context & Goals

Keep the exit-11 lock as the engine's enforcement of planned-test immutability. A refused code or fix step hands the required test rewrite to the tests step through a takeover, including a test whose owner task is still open. Remove the planned-test `BLOCKED` escape, the new `CHANGED_TESTS` question and its held variable, and the workflow's pasted re-ask instructions.

The input is `logs/1002-build-one-planned/build-input-1.md`, supplemented by the dispatch brief and version 7 build rules. The owner decisions are `1002-planned-test-lock-no-escape` and `1002-takeover-also-covers-a-planned-test-whose-owner-task-is-open` in `docs/decisions.jsonl`. The verified implementation base is `c441e352b642e85f4c953729a58764994f29a0cf`. This is a held build with `publish=false`.

## Where it fits

- Group 1: Enforce the lock and allocate takeovers — done
  - TASK 1: Allocate takeover tests within the configured caps and reuse their later owner. — done
  - TASK 2: Refuse every planned-test code edit and hand its rewrite to the tests step. — done
  - TASK 3: Identify the recorded red in tests-step and code-step refusals. — done
  - TASK 4: Preserve continuation of persisted changed-test pauses. — done
- Group 2: Align workflow contracts and published instructions — done
  - TASK 5: Use the lock and engine refusal text throughout the build workflow. — done
- Group 3: Challenge round 1 findings — this group
  - TASK 6: Reusing a regular future group's planned task as a takeover target causes Pending takeovers to rewrite the current group's test to the future group's unwritten behavior and skip `build-group-start`, deadlocking Step 8 — open
  - TASK 7: `addTakeoverTasks` writes a `DEPENDS ON` pointing to a later group when a refusal mixes an earlier-group reused owner with a missing test, corrupting the plan so `tests plan-check` fails — open
  - TASK 8: Comparing task numbers instead of plan order breaks open-owner reuse and latest-owner selection whenever a Decision Pause added a higher-numbered task to an earlier group — open
  - TASK 9: Suite-path to bare-name takeover chains fail to collapse in `steps.ts` and `tasks.ts`, allocating duplicate takeover tasks and mutating `contradicts` on exit-11 retry — open
  - TASK 10: Pending takeovers runs only once and picks the highest group first, stranding earlier unrecorded takeover groups after cap-overflow group splitting — open
- Group 4: Challenge round 1 findings — next
  - TASK 11: Unvalidated status.jsonl baseline blob injects shell commands and prompt directives into exit-11 re-asks and takeover records — open
  - TASK 12: A code step raising bkit.workflows.tasks in package.json bypasses EXIT_WORKFLOWS_CHANGED to persist oversized takeover groups — open
  - TASK 13: Backtracking bin-packer memoization keys on every historical filename, causing exponential state explosion and CLI hang on infeasible multi-file refusal batches — open
  - TASK 14: Infeasible 25-test 15-file takeover refusal under default caps triggers unbounded exponential backtracking and memory exhaustion — open
  - TASK 15: Retained changedTests records silently override the planned-test lock baseline without verify loosening review or owner approval — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Reusing a regular future group's planned task as a takeover target causes Pending takeovers to rewrite the current group's test to the future group's unwritten behavior and skip `build-group-start`, deadlocking Step 8
      **Severity:** CRITICAL · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:377` · **Round:** 1
  - **DONE WHEN:** `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts` restricts open-task reuse to pure takeover tasks/groups (tasks in a takeover group already named by a `build-takeover` row or `Take over ... from TASK N`) so regular future groups never receive `build-takeover` rows and are never scheduled early by `Pending takeovers`, while explicit planned takeovers in regular future groups still run normally when the Group Loop reaches that group; `.bkit/core/.bkit/workflows.md` (and rendered copies) matches the pure-takeover reuse rule, and conflicting pure-takeover allocations keep `planFile` and `status.jsonl` byte-identical.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification` fails on `addTakeoverTasks` reusing a regular future group's open task and writing a `build-takeover` row for that regular group so `bkit tasks takeover --pending` schedules it before Group 1's `tests green`.
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `a takeover reuses an open later task whose TEST FIRST already names the test` fails on `addTakeoverTasks` reusing regular planned `TASK 2` in Group 2 instead of opening a pure takeover task and reusing only open pure takeover tasks.
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `a conflicting takeover allocation preserves the plan and status` fails on `addTakeoverTasks` treating regular planned tasks in different groups as reused takeover destinations instead of detecting conflict across open pure takeover tasks in different groups (or cap overflow) while keeping `plan.md` and `status.jsonl` byte-identical.

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** `addTakeoverTasks` writes a `DEPENDS ON` pointing to a later group when a refusal mixes an earlier-group reused owner with a missing test, corrupting the plan so `tests plan-check` fails
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:482` · **Round:** 1
  - **DONE WHEN:** `addTakeoverTasks` validates that any `DEPENDS ON` target sits in a group `<= group` (and rejects or omits any dependency in a later group) and checks the generated plan against `checkPlanText` (no new `depends`, `cap` or `matrix` problems) before writing `planFile` or `status.jsonl`, matching `.bkit/workflows.md` § One block reader and § Taking over a recorded test. On conflict, `planFile` and `status.jsonl` stay byte-identical.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `a refusal whose changing task sits in a later group than the reused owner does not write an invalid DEPENDS ON` fails on `addTakeoverTasks` writing a new takeover task into Group 2 with `DEPENDS ON: 3` (where TASK 3 is in Group 3), which `checkPlanText` rejects with a `depends` problem.

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Comparing task numbers instead of plan order breaks open-owner reuse and latest-owner selection whenever a Decision Pause added a higher-numbered task to an earlier group
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:380` · **Round:** 1
  - **DONE WHEN:** `addTakeoverTasks` (`tasks.ts:380`) and the code-step lock (`steps.ts:1813`) compare task ordering by plan position (`parsePlanBlocks(text).tasks` index, matching `planTakeovers` and `fromOf` in `tests.ts` and `.bkit/workflows.md` § One block reader) rather than raw numeric `t.task > e.from` / `c.task > latestOwner.task`. An open task in a later group is reused even when its task number is lower than an earlier Decision Pause task, an earlier group's higher-numbered task is never selected as a later owner, and `steps finish` attributes a takeover chain to the latest owner in plan order.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `addTakeoverTasks compares open later owners by plan order when an earlier group holds a higher-numbered task` fails on `from: 5` in Group 1 creating a duplicate Group 3 task instead of reusing open TASK 2 in Group 2, and on `from: 2` in Group 2 wrongly reusing earlier open TASK 5 in Group 1.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task` fails on `steps finish` setting `contradicts[0].from` to superseded TASK 5 (Group 1) instead of latest owner TASK 2 (Group 2).

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Suite-path to bare-name takeover chains fail to collapse in `steps.ts` and `tasks.ts`, allocating duplicate takeover tasks and mutating `contradicts` on exit-11 retry
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1812` · **Round:** 1
  - **DONE WHEN:** Both the code-step owner collapse in `steps.ts:1810-1815` and batch deduplication in `tasks.ts:370-373` match test identity with `sameTestName` (matching `lockBaselines` in `tests.ts:524`, `tasks.ts:384`, `.bkit/workflows.md` § Literal names, and `docs/testing.md` § Test name). Editing a single test whose earlier owner used a suite path (`rows > adds a row`) and whose later owner used a bare name (`adds a row`) produces one entry in `tests` and `contradicts` from the latest owner, creates one takeover task and one `build-takeover` row, and stays identical on retry.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner` fails on `steps finish` emitting two entries in `tests` and `contradicts`, creating two takeover tasks (TASK 3 and TASK 4), and changing `contradicts` to `[3, 3]` while orphaning TASK 4 on retry.
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `addTakeoverTasks deduplicates suite-path and bare-name entries for the same test` fails on allocating two separate takeover tasks for `rows > adds a row` and `adds a row` in the same file.

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Pending takeovers runs only once and picks the highest group first, stranding earlier unrecorded takeover groups after cap-overflow group splitting
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:687` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/workflows/bkit-build.md` § Pending takeovers (and all rendered host mirrors) loops back to `tasks takeover --pending` after recording each pending takeover group until `pending` is `null`, `pendingTakeovers` (`tasks.ts:253`) returns pending takeover groups in ascending group order (matching `.bkit/workflows.md` § One block reader and § Taking over a recorded test), and `addTakeoverTasks` (`tasks.ts:399-401`) checks whether `lastGroup` itself is a pending takeover group so it still packs into an unrecorded last group when an earlier takeover group is also pending.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Pending takeovers loops until every pending takeover group is recorded` fails on `bkit-build.md` § Pending takeovers returning to its caller after recording only one pending group instead of looping back to re-check `tasks takeover --pending`.
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group` fails on `tasks takeover --pending` returning Group 4 ahead of unrecorded Group 3 after cap overflow opened Group 4.

<!-- bkit:task 10 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| a refusal batch opens one fresh takeover group when the last group is at the task cap | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 1 |
| a refusal batch opens one fresh takeover group when the last group is at the test cap | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 1 |
| pending takeovers recognizes a red recorded under the same key in another group | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 1 |
| a takeover reuses an open later task whose TEST FIRST already names the test | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 1 |
| a conflicting takeover allocation preserves the plan and status | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 1 |
| a fix that removes lines of an open task's planned test in its own group | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 2 |
| one refused finish hands a ticked owner's test and an open owner's test to one takeover group | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 2 |
| a BLOCKED line cannot permit an additive change to a planned test | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 2 |
| a takeover reason comes from the recorded test change without a BLOCKED line | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 2 |
| the tests step's refusal names the recorded red of the test it refuses | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 3 |
| the code step's refusal identifies the recorded red to restore | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 3 |
| build exit 11 re-asks pass the engine problem without the planned-test escape | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| the build summary asks about unproven tests without creating a changed-test question | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 6 |
| a takeover reuses an open later task whose TEST FIRST already names the test | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 6 |
| a conflicting takeover allocation preserves the plan and status | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 6 |
| a refusal whose changing task sits in a later group than the reused owner does not write an invalid DEPENDS ON | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 7 |
| addTakeoverTasks compares open later owners by plan order when an earlier group holds a higher-numbered task | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 8 |
| latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 8 |
| a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 9 |
| addTakeoverTasks deduplicates suite-path and bare-name entries for the same test | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 9 |
| Pending takeovers loops until every pending takeover group is recorded | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 10 |
| pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 10 |
| code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 11 |
| tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 11 |
| refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 12 |
| pack rejects an infeasible multi-file refusal batch without exponential backtracking | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 13 |
| rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 14 |
| an unapproved legacy changedTests row cannot silently clear a weakened planned test through green | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 15 |

### Planned tests taken over from earlier tasks

- TASK 6 `.bkit/core/engine/commands/workflow/tasks.test.ts` `a takeover reuses an open later task whose TEST FIRST already names the test` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
- TASK 6 `.bkit/core/engine/commands/workflow/tasks.test.ts` `a conflicting takeover allocation preserves the plan and status` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
