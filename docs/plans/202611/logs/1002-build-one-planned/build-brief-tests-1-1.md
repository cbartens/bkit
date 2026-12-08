# Brief: group 1 — Enforce the lock and allocate takeovers (tests)

Plan: One Planned-Test Lock Implementation Plan

## Why and what

### Context & Goals

Keep the exit-11 lock as the engine's enforcement of planned-test immutability. A refused code or fix step hands the required test rewrite to the tests step through a takeover, including a test whose owner task is still open. Remove the planned-test `BLOCKED` escape, the new `CHANGED_TESTS` question and its held variable, and the workflow's pasted re-ask instructions.

The input is `logs/1002-build-one-planned/build-input-1.md`, supplemented by the dispatch brief and version 7 build rules. The owner decisions are `1002-planned-test-lock-no-escape` and `1002-takeover-also-covers-a-planned-test-whose-owner-task-is-open` in `docs/decisions.jsonl`. The verified implementation base is `c441e352b642e85f4c953729a58764994f29a0cf`. This is a held build with `publish=false`.

## Where it fits

- Group 1: Enforce the lock and allocate takeovers — this group
  - TASK 1: Allocate takeover tests within the configured caps and reuse their later owner. — open
  - TASK 2: Refuse every planned-test code edit and hand its rewrite to the tests step. — open
  - TASK 3: Identify the recorded red in tests-step and code-step refusals. — open
  - TASK 4: Preserve continuation of persisted changed-test pauses. — open
- Group 2: Align workflow contracts and published instructions — next
  - TASK 5: Use the lock and engine refusal text throughout the build workflow. — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Allocate takeover tests within the configured caps and reuse their later owner.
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

- [ ] **TASK 2:** Refuse every planned-test code edit and hand its rewrite to the tests step.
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

- [ ] **TASK 3:** Identify the recorded red in tests-step and code-step refusals.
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

- [ ] **TASK 4:** Preserve continuation of persisted changed-test pauses.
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
| an existing CHANGED_TESTS pause remains readable after the summary stops creating it | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 4 |
| an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
