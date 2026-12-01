# One Planned-Test Lock Implementation Plan

## Context & Goals

Keep the exit-11 lock as the engine's enforcement of planned-test immutability. A refused code or fix step hands the required test rewrite to the tests step through a takeover, including a test whose owner task is still open. Remove the planned-test `BLOCKED` escape, the new `CHANGED_TESTS` question and its held variable, and the workflow's pasted re-ask instructions.

The input is `logs/1002-build-one-planned/build-input-1.md`, supplemented by the dispatch brief and version 7 build rules. The owner decisions are `1002-planned-test-lock-no-escape` and `1002-takeover-also-covers-a-planned-test-whose-owner-task-is-open` in `docs/decisions.jsonl`. The verified implementation base is `c441e352b642e85f4c953729a58764994f29a0cf`. This is a held build with `publish=false`.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source and section | Coverage | Gap, alternative evidence and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | Package boundaries and File placement | The engine owns coordination, payload sources own instructions, and generated output belongs in `dist/`. | None. Extend the existing workflow modules and colocated tests. |
| Technology | `docs/technology.md` | Yes | Stack, Build & Output and Conventions | TypeScript, Node ESM, Vitest, pnpm and generated engine output. | None. Use the existing commands and test runners. |
| Security | `docs/security.md` | Yes | Trust boundaries, Input validation and Untrusted Content & Prompt Injection | Status, plans, logs and CLI arguments cross the enforcement boundary. | None. Exercise real temporary repositories with harmless synthetic content and validate writes before changing persistent state. |
| Testing | `docs/testing.md` | Yes | Tiers this project has, Where tests live, Test first and Running locally | Unit and CLI integration checks, recorded red evidence and named-file execution. | None. Update the planned-test instructions and run the required local gate. |

## Documentation Warnings

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | Search and existing evidence | Decision | File |
| --- | --- | --- | --- |
| Create and schedule takeover tasks | Text search located `addTakeoverTasks`, `pendingTakeovers`, `takeoverTask`, `withTakeoverTask`, `redEntries` and existing task fixtures. Native filesystem and Git operations already provide persistence and baseline reads. | EXTEND the existing takeover allocator, its configuration limits and status records. | `.bkit/core/engine/commands/workflow/tasks.ts` |
| Enforce immutable planned tests | Text search located the planned-test checks, `touchedTests`, `baselineDiff`, exit 11 and `contradicts`. Existing integration fixtures invoke the real CLI and Git. | EXTEND the existing finish check and refusal output. | `.bkit/core/engine/commands/workflow/steps.ts` |
| Identify recorded reds | Text search located `redEntries`, `redKey`, `tests red` standing records and the tests-step finish check. | EXTEND existing baseline and key handling. | `.bkit/core/engine/commands/workflow/tests.ts` |
| Resume a persisted owner question | Text search located `BARE_COUNT_QUESTIONS`, `unwrittenPause`, `openDecision`, `status resume` and their current fixtures. | EXTEND compatibility tests while retaining legacy pause parsing. | `.bkit/core/engine/commands/workflow/open-decision.ts` |
| Keep workflow, prompt and template contracts aligned | Text search located the build workflow, task and fix prompts, the verify finding, the plan template checklist and the workflow-shape tests. The shared clauses already own repeated wording. | EXTEND source instructions and existing audits, then regenerate provider copies. | `.bkit/core/workflows/bkit-build.md` |

## Architecture & Component Changes

Use the existing command boundary. The finish check derives a takeover from a recorded planned-test change and records its reason from the observed change and execution context. The agent's `BLOCKED` prose is no longer permission to change a planned test or a prerequisite for creating a takeover. The refused edit is restored to its recorded red before code continues. The takeover tests step performs the rewrite and records its new evidence.

Allocate each refusal's tests together, respecting configured task, test and file caps. Reuse an eligible open later task that already names the test on `TEST FIRST`. Validate the complete allocation before writing plan or status, including insufficient capacity and incompatible existing destinations. A conflict that cannot satisfy the established constraints preserves both inputs and reports the conflict to the orchestrator.

Preserve `testSpan` support for parameterized test titles, the test-name code-span parser, the stale-`dist/` cure and `EXIT_WORKFLOWS_CHANGED`. Preserve unrelated `BLOCKED` reporting and the verify checks for unplanned tests and tests weakened before their recorded red. Retain the engine's ability to read and resolve an existing `CHANGED_TESTS` pause, including answered pauses, while new summaries ask only the remaining questions.

## Contract Trace

Before source contract edits, search `CHANGED_TESTS`, `BLOCKED`, `test-loosened`, `takeover` and exit 11 across `.bkit/core/workflows/`, `.bkit/core/prompts/` and `.bkit/core/docs/templates/`, and read every matching file in full. Record the result of each path in the implementation and final handoff.

<!-- prettier-ignore -->
| Path | Required result |
| --- | --- |
| Resume | Existing open or answered `CHANGED_TESTS` decision files remain recognizable through `open-decision.ts`, `status.ts` and `workflows.ts`. An answered legacy pause resumes at the summary and completes without creating that question again. Preserve answer provenance and existing decision records. |
| No-plan conversion | The plan template's Tests unchanged checklist describes the lock and takeover. Converted plans retain the test-first fields, caps and parser shape. |
| Per-group loop | Every code refusal passes the engine's `problem` through, restores the recorded baseline and runs pending takeover tests before the next verification. Pending detection and `tests red` use the same task/file/name key across recorded groups. |
| Group and holistic remediation | A Step 9 fix of an open owner's test in the group being fixed receives a takeover. The same lock and engine problem apply to holistic fixes. Other task and gate blockers retain their current reporting. |
| Review and restore | Retain `test-loosened` where the lock has no recorded baseline, including existing-test updates before their red and unplanned tests. Remove wording only where it authorizes or reviews the removed keep-the-edit escape. |
| Other workflows and audit templates | Assess every matching file. Keep unrelated design, debug and audit blocker uses. Update a shared clause only where its current consumers need the changed planned-test contract. |

The engine cannot determine from plan prose alone which future code change invalidates an assertion. Reuse the explicit later `TEST FIRST` owner deterministically. Do not add a semantic plan-check rule for unspecified future assertion changes. Report this boundary in the final handoff.

## Derived Test Matrix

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
| an existing CHANGED_TESTS pause remains readable after the summary stops creating it | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 4 |
| an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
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
| a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 16 |
| addTakeoverTasks rejects placing a new takeover task into an earlier reused group ahead of its from owner | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 17 |
| pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 18 |
| an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 19 |
| rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11 | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 19 |
| lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 20 |
| changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 21 |
| changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 22 |
| a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 23 |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Enforce the lock and allocate takeovers

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Allocate takeover tests within the configured caps and reuse their later owner.
  - **READ:** `docs/architecture.md`: package boundaries and file placement.
  - **READ:** `docs/technology.md`: runtime, test and build conventions.
  - **READ:** `docs/security.md`: plan, status and CLI input boundaries.
  - **READ:** `docs/testing.md`: unit and integration fixture patterns.
  - **UPDATE:** `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts`: allocate a whole refusal batch, validate caps before writes and reuse an open later task naming the test.
  - **UPDATE:** `pendingTakeovers` in `.bkit/core/engine/commands/workflow/tasks.ts`: compare red records globally by key.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tasks.test.ts`: extend real plan and status fixtures for allocation, red identity, replay and conflict preservation.
  - **READ:** `redEntries` in `.bkit/core/engine/commands/workflow/tests.ts`: use the same definition of an already recorded test as `tests red`.
  - **DONE WHEN:** All five matrix tests pass, existing takeover replay tests pass, every feasible batch stays in one group within configured caps, and an infeasible allocation reports its conflict with byte-identical plan and status.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `a refusal batch opens one fresh takeover group when the last group is at the task cap` fails on the allocator appending tasks to a full group.
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `a refusal batch opens one fresh takeover group when the last group is at the test cap` fails on the allocator appending tests to a full group.
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `pending takeovers recognizes a red recorded under the same key in another group` fails on pending detection repeatedly scheduling a test that tests red already skips.
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `a takeover reuses an open later task whose TEST FIRST already names the test` fails on an extra takeover task being created for the same test.
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `a conflicting takeover allocation preserves the plan and status` fails on a refusal partially writing tasks or status before discovering incompatible destinations or insufficient capacity.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Refuse every planned-test code edit and hand its rewrite to the tests step.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: remove the planned-test BLOCKED escape, derive takeover entries from changed recorded tests for open and ticked owners, and supply a reason from engine evidence.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`: add the open-owner and mixed-owner cases and update expectations that currently allow a BLOCKED edit.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** All four matrix tests pass through the real CLI, an exit-11 retry reuses the same allocation, and the code step succeeds only after the test is restored and the takeover tests step records its rewrite.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `a fix that removes lines of an open task's planned test in its own group` fails on a Step 9 group 3 one-line fix of open TASK 6 returning no takeover.
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `one refused finish hands a ticked owner's test and an open owner's test to one takeover group` fails on only the ticked owner's test receiving a takeover.
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `a BLOCKED line cannot permit an additive change to a planned test` fails on a code finish accepting a logged edit that adds lines to a planned test.
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `a takeover reason comes from the recorded test change without a BLOCKED line` fails on takeover creation requiring the log line or having no usable engine-derived reason.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Identify the recorded red in tests-step and code-step refusals.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: make each refusal name the locked test, its recorded red blob and a usable Git command to inspect that baseline.
  - **READ:** `.bkit/core/engine/commands/workflow/tests.ts`: preserve parameterized-title spans and the existing red record shape.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`: assert refusal content and inspect its referenced blob through Git when HEAD holds a different test version.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** Both matrix tests pass and the baseline inspection command shows the recorded test even when HEAD differs, while unrelated test cases in the same file remain editable.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `the tests step's refusal names the recorded red of the test it refuses` fails on refusal text giving no way to inspect the recorded red.
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `the code step's refusal identifies the recorded red to restore` fails on the agent being directed to HEAD or an unidentified baseline.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Preserve continuation of persisted changed-test pauses.
  - **READ:** `.bkit/core/engine/commands/workflow/open-decision.ts`: keep legacy CHANGED_TESTS pause recognition and its answer provenance.
  - **READ:** `.bkit/core/engine/commands/workflow/status.ts`: preserve the legacy pause's resume point.
  - **READ:** `.bkit/core/engine/commands/workflow/workflows.ts`: preserve existing run and open-decision loading.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.test.ts`: cover persisted open changed-test questions under the retained reader contract.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: cover answered legacy pauses returning to summary without another changed-test question.
  - **DEPENDS ON:** 3
  - **DONE WHEN:** Both matrix tests and existing pause-provenance tests pass for open and answered files, and legacy compatibility literals are distinguished from removed new-question generation.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an existing CHANGED_TESTS pause remains readable after the summary stops creating it` fails on removal of compatibility recognition stranding the persisted pause.
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question` fails on losing the recorded answer or returning to the removed question-generation path.

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Align workflow contracts and published instructions

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Use the lock and engine refusal text throughout the build workflow.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: remove the CHANGED_TESTS question and held variable, pass the engine problem through each exit-11 re-ask, and preserve legacy resume handling.
  - **UPDATE:** `.bkit/instructions.md`: shorten the shared planned-test clauses to describe immutability and takeover without the escape or ticked-owner dependency.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: replace the keep-the-edit escape with the engine's lock and takeover flow.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: use the same planned-test handling for group and holistic fixes.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: retain test-loosened where no recorded baseline enforces the lock and remove the removed escape's review route.
  - **READ:** `.bkit/core/prompts/bkit-build-plan-tests.md`: preserve initial update review and restore handling wherever it still applies.
  - **UPDATE:** `.bkit/core/docs/templates/bkit-plan.md`: remove the BLOCKED exception from the Tests unchanged checklist.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: describe current refusal, summary and takeover behavior.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: describe the affected agents' current contracts.
  - **UPDATE:** `docs/testing.md`: describe recorded-test immutability, takeover and retained verify coverage.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: replace audits that require the removed escape and question with the new workflow contract, and fix all affected existing expectations.
  - **DEPENDS ON:** 4
  - **DONE WHEN:** Both matrix tests pass across the supported provider renderings, every contract-trace path is recorded, both text totals are below 77649 prompt words and 57160 workflow words, the ceiling check passes, generated mirrors and dist match sources, and the full required local gate passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build exit 11 re-asks pass the engine problem without the planned-test escape` fails on duplicated workflow re-asks authorizing a BLOCKED edit.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the build summary asks about unproven tests without creating a changed-test question` fails on Step 15 holding CHANGED_TESTS or dispatching the removed question.

<!-- bkit:task 5 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Reusing a regular future group's planned task as a takeover target causes Pending takeovers to rewrite the current group's test to the future group's unwritten behavior and skip `build-group-start`, deadlocking Step 8
      **Severity:** CRITICAL · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:377` · **Round:** 1
  - **DONE WHEN:** `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts` restricts open-task reuse to pure takeover tasks/groups (tasks in a takeover group already named by a `build-takeover` row or `Take over ... from TASK N`) so regular future groups never receive `build-takeover` rows and are never scheduled early by `Pending takeovers`, while explicit planned takeovers in regular future groups still run normally when the Group Loop reaches that group; `.bkit/core/.bkit/workflows.md` (and rendered copies) matches the pure-takeover reuse rule, and conflicting pure-takeover allocations keep `planFile` and `status.jsonl` byte-identical.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification` fails on `addTakeoverTasks` reusing a regular future group's open task and writing a `build-takeover` row for that regular group so `bkit tasks takeover --pending` schedules it before Group 1's `tests green`.
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `a takeover reuses an open later task whose TEST FIRST already names the test` fails on `addTakeoverTasks` reusing regular planned `TASK 2` in Group 2 instead of opening a pure takeover task and reusing only open pure takeover tasks.
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `a conflicting takeover allocation preserves the plan and status` fails on `addTakeoverTasks` treating regular planned tasks in different groups as reused takeover destinations instead of detecting conflict across open pure takeover tasks in different groups (or cap overflow) while keeping `plan.md` and `status.jsonl` byte-identical.

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** `addTakeoverTasks` writes a `DEPENDS ON` pointing to a later group when a refusal mixes an earlier-group reused owner with a missing test, corrupting the plan so `tests plan-check` fails
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:482` · **Round:** 1
  - **DONE WHEN:** `addTakeoverTasks` validates that any `DEPENDS ON` target sits in a group `<= group` (and rejects or omits any dependency in a later group) and checks the generated plan against `checkPlanText` (no new `depends`, `cap` or `matrix` problems) before writing `planFile` or `status.jsonl`, matching `.bkit/workflows.md` § One block reader and § Taking over a recorded test. On conflict, `planFile` and `status.jsonl` stay byte-identical.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `a refusal whose changing task sits in a later group than the reused owner does not write an invalid DEPENDS ON` fails on `addTakeoverTasks` writing a new takeover task into Group 2 with `DEPENDS ON: 3` (where TASK 3 is in Group 3), which `checkPlanText` rejects with a `depends` problem.

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** Comparing task numbers instead of plan order breaks open-owner reuse and latest-owner selection whenever a Decision Pause added a higher-numbered task to an earlier group
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:380` · **Round:** 1
  - **DONE WHEN:** `addTakeoverTasks` (`tasks.ts:380`) and the code-step lock (`steps.ts:1813`) compare task ordering by plan position (`parsePlanBlocks(text).tasks` index, matching `planTakeovers` and `fromOf` in `tests.ts` and `.bkit/workflows.md` § One block reader) rather than raw numeric `t.task > e.from` / `c.task > latestOwner.task`. An open task in a later group is reused even when its task number is lower than an earlier Decision Pause task, an earlier group's higher-numbered task is never selected as a later owner, and `steps finish` attributes a takeover chain to the latest owner in plan order.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `addTakeoverTasks compares open later owners by plan order when an earlier group holds a higher-numbered task` fails on `from: 5` in Group 1 creating a duplicate Group 3 task instead of reusing open TASK 2 in Group 2, and on `from: 2` in Group 2 wrongly reusing earlier open TASK 5 in Group 1.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task` fails on `steps finish` setting `contradicts[0].from` to superseded TASK 5 (Group 1) instead of latest owner TASK 2 (Group 2).

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** Suite-path to bare-name takeover chains fail to collapse in `steps.ts` and `tasks.ts`, allocating duplicate takeover tasks and mutating `contradicts` on exit-11 retry
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1812` · **Round:** 1
  - **DONE WHEN:** Both the code-step owner collapse in `steps.ts:1810-1815` and batch deduplication in `tasks.ts:370-373` match test identity with `sameTestName` (matching `lockBaselines` in `tests.ts:524`, `tasks.ts:384`, `.bkit/workflows.md` § Literal names, and `docs/testing.md` § Test name). Editing a single test whose earlier owner used a suite path (`rows > adds a row`) and whose later owner used a bare name (`adds a row`) produces one entry in `tests` and `contradicts` from the latest owner, creates one takeover task and one `build-takeover` row, and stays identical on retry.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner` fails on `steps finish` emitting two entries in `tests` and `contradicts`, creating two takeover tasks (TASK 3 and TASK 4), and changing `contradicts` to `[3, 3]` while orphaning TASK 4 on retry.
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `addTakeoverTasks deduplicates suite-path and bare-name entries for the same test` fails on allocating two separate takeover tasks for `rows > adds a row` and `adds a row` in the same file.

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** Pending takeovers runs only once and picks the highest group first, stranding earlier unrecorded takeover groups after cap-overflow group splitting
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:687` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/workflows/bkit-build.md` § Pending takeovers (and all rendered host mirrors) loops back to `tasks takeover --pending` after recording each pending takeover group until `pending` is `null`, `pendingTakeovers` (`tasks.ts:253`) returns pending takeover groups in ascending group order (matching `.bkit/workflows.md` § One block reader and § Taking over a recorded test), and `addTakeoverTasks` (`tasks.ts:399-401`) checks whether `lastGroup` itself is a pending takeover group so it still packs into an unrecorded last group when an earlier takeover group is also pending.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Pending takeovers loops until every pending takeover group is recorded` fails on `bkit-build.md` § Pending takeovers returning to its caller after recording only one pending group instead of looping back to re-check `tasks takeover --pending`.
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group` fails on `tasks takeover --pending` returning Group 4 ahead of unrecorded Group 3 after cap overflow opened Group 4.

<!-- bkit:task 10 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 1 findings

<!-- bkit:task 11 start -->

- [x] **TASK 11:** Unvalidated status.jsonl baseline blob injects shell commands and prompt directives into exit-11 re-asks and takeover records
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:102` · **Round:** 1
  - **DONE WHEN:** `recordedTestBaseline` and the takeover `reason` builder in `.bkit/core/engine/commands/workflow/steps.ts` validate `test.text` against a strict Git object hash pattern (`/^[0-9a-f]{40}(?:[0-9a-f]{24})?$/`) before interpolating it into `git show` commands, `problem`, `plan.md`, or `build-takeover` rows (falling back to the no-recorded-blob message and omitting `at blob ...` for any non-SHA or missing value), and `blobText` in `.bkit/core/engine/commands/workflow/tests.ts` rejects non-SHA blobs before invoking `git cat-file`, upholding `docs/security.md` § Trust boundaries, § Shell Injection, and § Untrusted Content & Prompt Injection.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason` fails on a crafted `blob` payload (`deadbeef; touch pwned #` or `--output=pwned HEAD`) in `status.jsonl` being interpolated verbatim into `r.json.problem` (`git show ...`), `build-takeover` `reason`, and `plan.md`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show` fails on a crafted `blob` payload in `status.jsonl` being interpolated verbatim into `r.json.problem` during a `build-plan-tests` exit-11 refusal

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** A code step raising bkit.workflows.tasks in package.json bypasses EXIT_WORKFLOWS_CHANGED to persist oversized takeover groups
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1830` · **Round:** 1
  - **DONE WHEN:** `bkit steps finish` enforces `EXIT_WORKFLOWS_CHANGED` (and reads committed `HEAD` `bkit.workflows.tasks` caps when allocating takeovers) before invoking `addTakeoverTasks`, so a code step editing `bkit.workflows.tasks` in working-tree `package.json` alongside a planned-test edit exits 13 with byte-identical `plan.md` and `status.jsonl` instead of persisting an oversized takeover group and exiting 11, upholding `docs/security.md` § Trust boundaries and § Input validation.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status` fails on a code step that raises `bkit.workflows.tasks.maxTestsPerGroup` in `package.json` while editing more planned tests than HEAD allows returning exit 11 and writing the oversized takeover tasks into `plan.md` and `status.jsonl`

<!-- bkit:task 12 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** Backtracking bin-packer memoization keys on every historical filename, causing exponential state explosion and CLI hang on infeasible multi-file refusal batches
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:433` · **Round:** 1
  - **DONE WHEN:** `pack()` in `tasks.ts` sorts `byFile` with deterministic code-point order (guaranteeing contiguous runs per file regardless of locale) and keys bin memoization (`shape`) and symmetry breaking (`tried`) on `(items.length, distinctFileCount, hasCurrentFile)` instead of the full list of historical filenames, so infeasible multi-file refusal batches terminate promptly with a conflict error and no writes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `pack rejects an infeasible multi-file refusal batch without exponential backtracking` fails by timing out (> 2 seconds) on 27 infeasible tests across 15 files under `maxPerGroup: 5`, `maxTestsPerGroup: 30`, `maxTestsPerTask: 6`, `maxTestFilesPerTask: 3`.

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** Infeasible 25-test 15-file takeover refusal under default caps triggers unbounded exponential backtracking and memory exhaustion
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:409` · **Round:** 1
  - **DONE WHEN:** `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts` checks `size.tests + missing.length > caps.maxTestsPerGroup` before invoking `pack`, rejects batches whose split-file slot lower bound (`sum(ceil(count / maxTestsPerTask))`) exceeds `slots * maxTestFilesPerTask`, canonicalizes memoization state without finished filenames, and enforces a bounded search budget that fails closed with a `takeover allocation conflict` (leaving `plan.md` and `status.jsonl` byte-identical) so infeasible batches terminate cleanly in milliseconds, aligning with `docs/security.md` § Input validation and bounded-analysis practice.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking` fails on `addTakeoverTasks` with default caps and 14 single-test files plus one 11-test file (25 tests total) hanging or exhausting memory in unbounded `place` backtracking instead of throwing `takeover allocation conflict` promptly with untouched plan and status

<!-- bkit:task 14 end -->
<!-- bkit:task 15 start -->

- [x] **TASK 15:** Retained changedTests records silently override the planned-test lock baseline without verify loosening review or owner approval
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:536` · **Round:** 1
  - **DONE WHEN:** `lockBaselines` in `.bkit/core/engine/commands/workflow/tests.ts` stops overriding the recorded planned-test baseline from `changedTests` entries on `step-done` rows in `status.jsonl` unless an answered `CHANGED_TESTS` decision (`Accept` or `Accept (assumed)`) in `build-decision-*.md` or a human-committed `TEST EXCEPTION` in the plan approves that test; unapproved `changedTests` rows no longer allow a modified planned test to bypass exit 11 in `bkit steps finish` or pass `bkit tests green` unreviewed, while approved legacy `CHANGED_TESTS` decisions continue to work and existing pre-run `legacyChange` tests are updated under Tests move with code.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `an unapproved legacy changedTests row cannot silently clear a weakened planned test through green` fails on an unapproved `build-plan-tasks` `changedTests` row in `status.jsonl` overriding `lockBaselines` so `bkit steps finish` exits 0 and `bkit tests green` passes without an answered `CHANGED_TESTS` decision or human-committed `TEST EXCEPTION`, whereas an approved legacy `CHANGED_TESTS` decision still allows the run to proceed.

<!-- bkit:task 15 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 2 findings

<!-- bkit:task 16 start -->

- [x] **TASK 16:** `buildChangedTestApprovals` filters `decisionItems` to `approval.workflow`, dropping `workflow: "ship"` `--reject` rows and treating owner-rejected legacy `changedTests` as approved
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:557` · **Round:** 2
  - **DONE WHEN:** `buildChangedTestApprovals` in `.bkit/core/engine/commands/workflow/tests.ts` calls `decisionItems(read, rel)` without filtering to `approval.workflow` so `workflow: "ship"` `decision-answer` rows written by `bkit decisions apply --by=owner --reject` (and `--confirm`) are folded into `item.rejected` and `item.decision`; a headless `Accept (assumed)` on a legacy `CHANGED_TESTS` pause that the owner later rejected at ship no longer approves the `changedTests` baseline, causing `bkit steps finish` to refuse with exit 11 and `bkit tests green` to report the test as unproven (`changed`), upholding `docs/testing.md` § Test first, `docs/security.md` § Trust boundaries and § Input validation, and `.bkit/core/.bkit/workflows.md` § Test-first and § Decision Pause.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline` fails on `buildChangedTestApprovals` passing `approval.workflow` (`"build"`) to `decisionItems`, which discards the `workflow: "ship"` `rejected: true` row so `bkit tests green` passes with empty `unproven` and `bkit steps finish` exits 0 instead of 11.

<!-- bkit:task 16 end -->
<!-- bkit:task 17 start -->

- [x] **TASK 17:** `addTakeoverTasks` inserts new takeover tasks into an earlier reused group ahead of their `from` owner in plan order, breaking `planTakeovers`, `tests red`, and exit-11 retry idempotency
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:461` · **Round:** 2
  - **DONE WHEN:** `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts` validates before any write that every `missing` entry's `from` owner task sits in a group `<= group` (never placing a new takeover task into an earlier reused group ahead of its `from` owner in plan order); when a refusal combines an earlier reused takeover group with a test owned by a later group, `addTakeoverTasks` throws `takeover allocation conflict` and leaves `plan.md` and `status.jsonl` byte-identical, preserving plan-order takeover semantics in `.bkit/core/.bkit/workflows.md` § One block reader and § Taking over a recorded test and `docs/testing.md` § Test first.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `addTakeoverTasks rejects placing a new takeover task into an earlier reused group ahead of its from owner` fails on `addTakeoverTasks` writing TASK 4 (`from: 3`) into Group 2 ahead of Group 3's TASK 3 instead of throwing `takeover allocation conflict`, leaving `planTakeovers` inverted and causing a repeat call to create duplicate TASK 5 instead of reusing TASK 4.

<!-- bkit:task 17 end -->
<!-- bkit:task 18 start -->

- [x] **TASK 18:** `pendingTakeoverGroups` does not skip ticked (`[x]`) takeover tasks, trapping `## Pending takeovers` in an infinite loop and packing new takeovers into a completed group
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:254` · **Round:** 2
  - **DONE WHEN:** `pendingTakeoverGroups` in `.bkit/core/engine/commands/workflow/tasks.ts` excludes ticked (`t.done === true`) takeover tasks from both pending detection and the returned `tasks` list (matching `addTakeoverTasks`, `context brief --tests-only`, and `tests red`), so a ticked takeover task without a `build-tests-red` entry never loops `## Pending takeovers` indefinitely, never starves a later unrecorded takeover group, and never makes `addTakeoverTasks` treat a completed last group as pending, upholding `.bkit/core/.bkit/workflows.md` § Test-first and § Taking over a recorded test and `docs/architecture.md` § Containers.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups` fails on `bkit tasks takeover --pending` returning Group 3 whose sole takeover task is ticked `[x]` without a red row (starving Group 4) and on `addTakeoverTasks` packing a new refusal into that completed Group 3 instead of opening Group 4.

<!-- bkit:task 18 end -->
<!-- bkit:task 19 start -->

- [x] **TASK 19:** A code step self-approves an unapproved legacy `changedTests` weakening by planting an uncommitted old-layout `build-decision-*.md` or rewriting a settled decision file in the working tree, bypassing `steps finish` exit 11 and `tests green` without editing `status.jsonl`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:543` · **Round:** 2
  - **DONE WHEN:** `buildChangedTestApprovals` in `.bkit/core/engine/commands/workflow/tests.ts` reads `build-decision-{run}-*.md` files only from committed `HEAD` (never from untracked or modified working-tree files, and refusing any decision file last touched by a code-step commit rather than a settled `build-decision` step or non-code-step commit, matching the commit-provenance boundary `exceptionRefusal` enforces for `TEST EXCEPTION`), so neither planting an uncommitted old-layout `Question: CHANGED_TESTS` file in a pre-`decisionLayout` run nor rewriting a committed `Question: VERIFY_GAPS` / `CHALLENGE` decision file in the working tree can override `lockBaselines` in `bkit steps finish` or `bkit tests green` (updating pre-existing unit fixtures in `tests.test.ts` that leave legacy decision files uncommitted under Tests move with code), upholding `docs/security.md` § Trust boundaries and § Input validation and `.bkit/core/.bkit/workflows.md` § Test-first.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green` fails on a code step in a pre-`decisionLayout` run creating an uncommitted `logs/build-decision-1-1.md` with `Status: DECIDED`, `Question: CHANGED_TESTS` and `Decision: Accept` and getting `steps finish` exit 0 and `tests green` PASS on an unapproved weakened `changedTests` row
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11` fails on a code step modifying a committed `Question: VERIFY_GAPS` `logs/build-decision-1-1.md` (whose Q1 was answered `Accept`) to `Question: CHANGED_TESTS` naming the weakened test and getting `steps finish` exit 0 instead of exit 11

<!-- bkit:task 19 end -->
<!-- bkit:task 20 start -->

- [x] **TASK 20:** `buildChangedTestApprovals` scans only the latest run's decision files while `lockBaselines` reads `changedTests` across all runs, dropping prior runs' owner approvals after a build restart
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:535` · **Round:** 2
  - **DONE WHEN:** `buildChangedTestApprovals` and `lockBaselines` in `.bkit/core/engine/commands/workflow/tests.ts` track the run number of each `changedTests` row across `workflow-started` boundaries and read `build-decision-{r}-*.md` for `r >= rowRun && r <= currentRun`, so an owner-approved legacy `CHANGED_TESTS` decision from Run 1 continues to approve Run 1's `changedTests` baseline during Run 2 without pre-approving any newer `changedTests` row written in Run 2, upholding `docs/testing.md` § Test first, `docs/data-schema.md` § Checkout records, and `.bkit/core/.bkit/workflows.md` § Test-first.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts` fails on `buildChangedTestApprovals` matching only `build-decision-2-*.md` after a second `workflow-started` row, dropping Run 1's owner-accepted `build-decision-1-1.md` approval so `touchedTests` falsely flags the approved test as changed.

<!-- bkit:task 20 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Challenge round 2 findings

<!-- bkit:task 21 start -->

- [x] **TASK 21:** `changedTestItemMatches` falls back to bare `title.includes(testName)` and enforces rigid `[file, name]` span order on line 1 only, approving unrelated tests on the same task and rejecting valid legacy `name`-before-`file` titles
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:508` · **Round:** 2
  - **DONE WHEN:** `changedTestItemMatches` in `.bkit/core/engine/commands/workflow/tests.ts` matches `(file, testName)` in either span order across the item's title and prose lines before its diff fence or option lines, rejects cross-file matches whenever the item names another test file, and replaces the bare `title.includes(testName)` fallback with exact normalized test-name matching (after stripping the `Task N` prefix and separator), so approving `"adds a row when empty"` in `src/a.test.ts` never silently approves `"adds a row"` in `src/b.test.ts` while an owner-approved legacy item titled ``Task 1 `adds a row` in `src/a.test.ts` `` is recognized, upholding `docs/security.md` § Input validation and `docs/testing.md` § Test first.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles` fails on a plain-text `CHANGED_TESTS` approval for `"adds a row when empty"` silently approving unapproved `"adds a row"` in another file on the same task via `title.includes(testName)`, and on rejecting an approved item titled with test name before file path.

<!-- bkit:task 21 end -->
<!-- bkit:task 22 start -->

- [x] **TASK 22:** Approving one legacy `CHANGED_TESTS` item with a prose or single-span title silently clears unrelated unapproved `changedTests` entries of the same task in other files via `title.includes(testName)` and missing file-path checks
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:525` · **Round:** 2
  - **DONE WHEN:** `changedTestItemMatches` in `.bkit/core/engine/commands/workflow/tests.ts` removes the `title.includes(testName)` substring fallback and the `otherSpans.length === 0` cross-file wildcard, requiring an exact normalized test-file path match alongside an exact `sameTestName` match (and `lockBaselines` rejects empty `c.testName`), so approving one legacy `CHANGED_TESTS` item for Task N never clears an unapproved `changedTests` entry in another file or a different test whose name is a substring of the title, upholding `docs/security.md` § Input validation and § Trust boundaries.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item` fails on an approved legacy `CHANGED_TESTS` item with a prose title naming `src/auth.test.ts` in one span or a single-span title with no file span approving an unapproved Task 1 `changedTests` entry in a different file (`src/admin.test.ts` substring name or `src/other.test.ts` same name)

<!-- bkit:task 22 end -->
<!-- bkit:task 23 start -->

- [x] **TASK 23:** A `changedTests` row appended to `status.jsonl` after an earlier `CHANGED_TESTS` decision is retroactively approved without owner review, overriding `lockBaselines` and bypassing `steps finish` exit 11 and `tests green`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:664` · **Round:** 2
  - **DONE WHEN:** `lockBaselines` and `buildChangedTestApprovals` in `.bkit/core/engine/commands/workflow/tests.ts` bind each `CHANGED_TESTS` decision approval to its `status.jsonl` row index (the approving decision's `decision-counts` / `decision-answer` or `build-decision` row) and accept a `changedTests` row only when an approving `CHANGED_TESTS` decision follows it in `status.jsonl` (or an honoured human-committed `TEST EXCEPTION` covers the test), so a later unreviewed `changedTests` row recorded after the decision cannot override `lockBaselines`, upholding `docs/security.md` § Trust boundaries and § Input validation.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision` fails on a second `changedTests` row appended after `build-decision-1-1.md`'s `decision-counts` and `decision-answer` rows overriding `lockBaselines` so `touchedTests` returns `[]` instead of flagging the post-decision weakening

<!-- bkit:task 23 end -->
<!-- bkit:group 6 end -->

## Verification Plan

Run the named unit and integration files affected by each task and the workflow's gates. Keep source changes and their broken existing tests together. Preserve recorded planned tests after their tests step. Use harmless synthetic Git fixtures for the parked case and leave the parked worktree for the manager's later resume.

Before instruction edits, run `pnpm instructions:show --file {basename}`. After a shared-clause edit, inspect `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` before `pnpm instructions:sync`. Regenerate installed provider copies through upgrade once the sources are complete. Build `dist/` with engine changes. Run `pnpm bkit:text:ceiling check`, lower the record when both totals shrink, and include the record with the change.

Complete the required `pnpm bkit:gate:static-unit-integration` using the shared test slot. Dogfood the built CLI on a fresh scratch consumer and inspect its plan, status, refusal output and baseline blob. The final handoff names every new test, affected file count, changed existing test and reason, retained test-loosened coverage, exact refusal text, takeover trigger and reason source, contract trace, and before/after word totals. Hold the candidate for outside review and the manager's coordinated landing.
