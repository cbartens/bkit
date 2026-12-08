# Brief: group 5 — Challenge round 2 findings (tests)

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
- Group 3: Challenge round 1 findings — done
  - TASK 6: Reusing a regular future group's planned task as a takeover target causes Pending takeovers to rewrite the current group's test to the future group's unwritten behavior and skip `build-group-start`, deadlocking Step 8 — done
  - TASK 7: `addTakeoverTasks` writes a `DEPENDS ON` pointing to a later group when a refusal mixes an earlier-group reused owner with a missing test, corrupting the plan so `tests plan-check` fails — done
  - TASK 8: Comparing task numbers instead of plan order breaks open-owner reuse and latest-owner selection whenever a Decision Pause added a higher-numbered task to an earlier group — done
  - TASK 9: Suite-path to bare-name takeover chains fail to collapse in `steps.ts` and `tasks.ts`, allocating duplicate takeover tasks and mutating `contradicts` on exit-11 retry — done
  - TASK 10: Pending takeovers runs only once and picks the highest group first, stranding earlier unrecorded takeover groups after cap-overflow group splitting — done
- Group 4: Challenge round 1 findings — done
  - TASK 11: Unvalidated status.jsonl baseline blob injects shell commands and prompt directives into exit-11 re-asks and takeover records — done
  - TASK 12: A code step raising bkit.workflows.tasks in package.json bypasses EXIT_WORKFLOWS_CHANGED to persist oversized takeover groups — done
  - TASK 13: Backtracking bin-packer memoization keys on every historical filename, causing exponential state explosion and CLI hang on infeasible multi-file refusal batches — done
  - TASK 14: Infeasible 25-test 15-file takeover refusal under default caps triggers unbounded exponential backtracking and memory exhaustion — done
  - TASK 15: Retained changedTests records silently override the planned-test lock baseline without verify loosening review or owner approval — done
- Group 5: Challenge round 2 findings — this group
  - TASK 16: `buildChangedTestApprovals` filters `decisionItems` to `approval.workflow`, dropping `workflow: "ship"` `--reject` rows and treating owner-rejected legacy `changedTests` as approved — open
  - TASK 17: `addTakeoverTasks` inserts new takeover tasks into an earlier reused group ahead of their `from` owner in plan order, breaking `planTakeovers`, `tests red`, and exit-11 retry idempotency — open
  - TASK 18: `pendingTakeoverGroups` does not skip ticked (`[x]`) takeover tasks, trapping `## Pending takeovers` in an infinite loop and packing new takeovers into a completed group — open
  - TASK 19: A code step self-approves an unapproved legacy `changedTests` weakening by planting an uncommitted old-layout `build-decision-*.md` or rewriting a settled decision file in the working tree, bypassing `steps finish` exit 11 and `tests green` without editing `status.jsonl` — open
  - TASK 20: `buildChangedTestApprovals` scans only the latest run's decision files while `lockBaselines` reads `changedTests` across all runs, dropping prior runs' owner approvals after a build restart — open
- Group 6: Challenge round 2 findings — next
  - TASK 21: `changedTestItemMatches` falls back to bare `title.includes(testName)` and enforces rigid `[file, name]` span order on line 1 only, approving unrelated tests on the same task and rejecting valid legacy `name`-before-`file` titles — open
  - TASK 22: Approving one legacy `CHANGED_TESTS` item with a prose or single-span title silently clears unrelated unapproved `changedTests` entries of the same task in other files via `title.includes(testName)` and missing file-path checks — open
  - TASK 23: A `changedTests` row appended to `status.jsonl` after an earlier `CHANGED_TESTS` decision is retroactively approved without owner review, overriding `lockBaselines` and bypassing `steps finish` exit 11 and `tests green` — open

## The work

<!-- bkit:task 16 start -->
- [ ] **TASK 16:** `buildChangedTestApprovals` filters `decisionItems` to `approval.workflow`, dropping `workflow: "ship"` `--reject` rows and treating owner-rejected legacy `changedTests` as approved
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:557` · **Round:** 2
  - **DONE WHEN:** `buildChangedTestApprovals` in `.bkit/core/engine/commands/workflow/tests.ts` calls `decisionItems(read, rel)` without filtering to `approval.workflow` so `workflow: "ship"` `decision-answer` rows written by `bkit decisions apply --by=owner --reject` (and `--confirm`) are folded into `item.rejected` and `item.decision`; a headless `Accept (assumed)` on a legacy `CHANGED_TESTS` pause that the owner later rejected at ship no longer approves the `changedTests` baseline, causing `bkit steps finish` to refuse with exit 11 and `bkit tests green` to report the test as unproven (`changed`), upholding `docs/testing.md` § Test first, `docs/security.md` § Trust boundaries and § Input validation, and `.bkit/core/.bkit/workflows.md` § Test-first and § Decision Pause.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline` fails on `buildChangedTestApprovals` passing `approval.workflow` (`"build"`) to `decisionItems`, which discards the `workflow: "ship"` `rejected: true` row so `bkit tests green` passes with empty `unproven` and `bkit steps finish` exits 0 instead of 11.
<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->
- [ ] **TASK 17:** `addTakeoverTasks` inserts new takeover tasks into an earlier reused group ahead of their `from` owner in plan order, breaking `planTakeovers`, `tests red`, and exit-11 retry idempotency
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:461` · **Round:** 2
  - **DONE WHEN:** `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts` validates before any write that every `missing` entry's `from` owner task sits in a group `<= group` (never placing a new takeover task into an earlier reused group ahead of its `from` owner in plan order); when a refusal combines an earlier reused takeover group with a test owned by a later group, `addTakeoverTasks` throws `takeover allocation conflict` and leaves `plan.md` and `status.jsonl` byte-identical, preserving plan-order takeover semantics in `.bkit/core/.bkit/workflows.md` § One block reader and § Taking over a recorded test and `docs/testing.md` § Test first.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `addTakeoverTasks rejects placing a new takeover task into an earlier reused group ahead of its from owner` fails on `addTakeoverTasks` writing TASK 4 (`from: 3`) into Group 2 ahead of Group 3's TASK 3 instead of throwing `takeover allocation conflict`, leaving `planTakeovers` inverted and causing a repeat call to create duplicate TASK 5 instead of reusing TASK 4.
<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->
- [ ] **TASK 18:** `pendingTakeoverGroups` does not skip ticked (`[x]`) takeover tasks, trapping `## Pending takeovers` in an infinite loop and packing new takeovers into a completed group
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:254` · **Round:** 2
  - **DONE WHEN:** `pendingTakeoverGroups` in `.bkit/core/engine/commands/workflow/tasks.ts` excludes ticked (`t.done === true`) takeover tasks from both pending detection and the returned `tasks` list (matching `addTakeoverTasks`, `context brief --tests-only`, and `tests red`), so a ticked takeover task without a `build-tests-red` entry never loops `## Pending takeovers` indefinitely, never starves a later unrecorded takeover group, and never makes `addTakeoverTasks` treat a completed last group as pending, upholding `.bkit/core/.bkit/workflows.md` § Test-first and § Taking over a recorded test and `docs/architecture.md` § Containers.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups` fails on `bkit tasks takeover --pending` returning Group 3 whose sole takeover task is ticked `[x]` without a red row (starving Group 4) and on `addTakeoverTasks` packing a new refusal into that completed Group 3 instead of opening Group 4.
<!-- bkit:task 18 end -->

<!-- bkit:task 19 start -->
- [ ] **TASK 19:** A code step self-approves an unapproved legacy `changedTests` weakening by planting an uncommitted old-layout `build-decision-*.md` or rewriting a settled decision file in the working tree, bypassing `steps finish` exit 11 and `tests green` without editing `status.jsonl`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:543` · **Round:** 2
  - **DONE WHEN:** `buildChangedTestApprovals` in `.bkit/core/engine/commands/workflow/tests.ts` reads `build-decision-{run}-*.md` files only from committed `HEAD` (never from untracked or modified working-tree files, and refusing any decision file last touched by a code-step commit rather than a settled `build-decision` step or non-code-step commit, matching the commit-provenance boundary `exceptionRefusal` enforces for `TEST EXCEPTION`), so neither planting an uncommitted old-layout `Question: CHANGED_TESTS` file in a pre-`decisionLayout` run nor rewriting a committed `Question: VERIFY_GAPS` / `CHALLENGE` decision file in the working tree can override `lockBaselines` in `bkit steps finish` or `bkit tests green` (updating pre-existing unit fixtures in `tests.test.ts` that leave legacy decision files uncommitted under Tests move with code), upholding `docs/security.md` § Trust boundaries and § Input validation and `.bkit/core/.bkit/workflows.md` § Test-first.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green` fails on a code step in a pre-`decisionLayout` run creating an uncommitted `logs/build-decision-1-1.md` with `Status: DECIDED`, `Question: CHANGED_TESTS` and `Decision: Accept` and getting `steps finish` exit 0 and `tests green` PASS on an unapproved weakened `changedTests` row
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11` fails on a code step modifying a committed `Question: VERIFY_GAPS` `logs/build-decision-1-1.md` (whose Q1 was answered `Accept`) to `Question: CHANGED_TESTS` naming the weakened test and getting `steps finish` exit 0 instead of exit 11
<!-- bkit:task 19 end -->

<!-- bkit:task 20 start -->
- [ ] **TASK 20:** `buildChangedTestApprovals` scans only the latest run's decision files while `lockBaselines` reads `changedTests` across all runs, dropping prior runs' owner approvals after a build restart
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:535` · **Round:** 2
  - **DONE WHEN:** `buildChangedTestApprovals` and `lockBaselines` in `.bkit/core/engine/commands/workflow/tests.ts` track the run number of each `changedTests` row across `workflow-started` boundaries and read `build-decision-{r}-*.md` for `r >= rowRun && r <= currentRun`, so an owner-approved legacy `CHANGED_TESTS` decision from Run 1 continues to approve Run 1's `changedTests` baseline during Run 2 without pre-approving any newer `changedTests` row written in Run 2, upholding `docs/testing.md` § Test first, `docs/data-schema.md` § Checkout records, and `.bkit/core/.bkit/workflows.md` § Test-first.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts` fails on `buildChangedTestApprovals` matching only `build-decision-2-*.md` after a second `workflow-started` row, dropping Run 1's owner-accepted `build-decision-1-1.md` approval so `touchedTests` falsely flags the approved test as changed.
<!-- bkit:task 20 end -->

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
| reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 6 |
| a takeover reuses an open later task whose TEST FIRST already names the test | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 6 |
| a conflicting takeover allocation preserves the plan and status | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 6 |
| a refusal whose changing task sits in a later group than the reused owner does not write an invalid DEPENDS ON | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 7 |
| addTakeoverTasks compares open later owners by plan order when an earlier group holds a higher-numbered task | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 8 |
| addTakeoverTasks deduplicates suite-path and bare-name entries for the same test | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 9 |
| pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 10 |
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
