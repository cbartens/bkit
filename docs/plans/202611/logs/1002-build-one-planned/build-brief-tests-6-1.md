# Brief: group 6 — Challenge round 2 findings (tests)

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
- Group 5: Challenge round 2 findings — done
  - TASK 16: `buildChangedTestApprovals` filters `decisionItems` to `approval.workflow`, dropping `workflow: "ship"` `--reject` rows and treating owner-rejected legacy `changedTests` as approved — done
  - TASK 17: `addTakeoverTasks` inserts new takeover tasks into an earlier reused group ahead of their `from` owner in plan order, breaking `planTakeovers`, `tests red`, and exit-11 retry idempotency — done
  - TASK 18: `pendingTakeoverGroups` does not skip ticked (`[x]`) takeover tasks, trapping `## Pending takeovers` in an infinite loop and packing new takeovers into a completed group — done
  - TASK 19: A code step self-approves an unapproved legacy `changedTests` weakening by planting an uncommitted old-layout `build-decision-*.md` or rewriting a settled decision file in the working tree, bypassing `steps finish` exit 11 and `tests green` without editing `status.jsonl` — done
  - TASK 20: `buildChangedTestApprovals` scans only the latest run's decision files while `lockBaselines` reads `changedTests` across all runs, dropping prior runs' owner approvals after a build restart — done
- Group 6: Challenge round 2 findings — this group
  - TASK 21: `changedTestItemMatches` falls back to bare `title.includes(testName)` and enforces rigid `[file, name]` span order on line 1 only, approving unrelated tests on the same task and rejecting valid legacy `name`-before-`file` titles — open
  - TASK 22: Approving one legacy `CHANGED_TESTS` item with a prose or single-span title silently clears unrelated unapproved `changedTests` entries of the same task in other files via `title.includes(testName)` and missing file-path checks — open
  - TASK 23: A `changedTests` row appended to `status.jsonl` after an earlier `CHANGED_TESTS` decision is retroactively approved without owner review, overriding `lockBaselines` and bypassing `steps finish` exit 11 and `tests green` — open

## The work

<!-- bkit:task 21 start -->

- [ ] **TASK 21:** `changedTestItemMatches` falls back to bare `title.includes(testName)` and enforces rigid `[file, name]` span order on line 1 only, approving unrelated tests on the same task and rejecting valid legacy `name`-before-`file` titles
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:508` · **Round:** 2
  - **DONE WHEN:** `changedTestItemMatches` in `.bkit/core/engine/commands/workflow/tests.ts` matches `(file, testName)` in either span order across the item's title and prose lines before its diff fence or option lines, rejects cross-file matches whenever the item names another test file, and replaces the bare `title.includes(testName)` fallback with exact normalized test-name matching (after stripping the `Task N` prefix and separator), so approving `"adds a row when empty"` in `src/a.test.ts` never silently approves `"adds a row"` in `src/b.test.ts` while an owner-approved legacy item titled ``Task 1 `adds a row` in `src/a.test.ts` `` is recognized, upholding `docs/security.md` § Input validation and `docs/testing.md` § Test first.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles` fails on a plain-text `CHANGED_TESTS` approval for `"adds a row when empty"` silently approving unapproved `"adds a row"` in another file on the same task via `title.includes(testName)`, and on rejecting an approved item titled with test name before file path.

<!-- bkit:task 21 end -->

<!-- bkit:task 22 start -->

- [ ] **TASK 22:** Approving one legacy `CHANGED_TESTS` item with a prose or single-span title silently clears unrelated unapproved `changedTests` entries of the same task in other files via `title.includes(testName)` and missing file-path checks
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:525` · **Round:** 2
  - **DONE WHEN:** `changedTestItemMatches` in `.bkit/core/engine/commands/workflow/tests.ts` removes the `title.includes(testName)` substring fallback and the `otherSpans.length === 0` cross-file wildcard, requiring an exact normalized test-file path match alongside an exact `sameTestName` match (and `lockBaselines` rejects empty `c.testName`), so approving one legacy `CHANGED_TESTS` item for Task N never clears an unapproved `changedTests` entry in another file or a different test whose name is a substring of the title, upholding `docs/security.md` § Input validation and § Trust boundaries.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item` fails on an approved legacy `CHANGED_TESTS` item with a prose title naming `src/auth.test.ts` in one span or a single-span title with no file span approving an unapproved Task 1 `changedTests` entry in a different file (`src/admin.test.ts` substring name or `src/other.test.ts` same name)

<!-- bkit:task 22 end -->

<!-- bkit:task 23 start -->

- [ ] **TASK 23:** A `changedTests` row appended to `status.jsonl` after an earlier `CHANGED_TESTS` decision is retroactively approved without owner review, overriding `lockBaselines` and bypassing `steps finish` exit 11 and `tests green`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:664` · **Round:** 2
  - **DONE WHEN:** `lockBaselines` and `buildChangedTestApprovals` in `.bkit/core/engine/commands/workflow/tests.ts` bind each `CHANGED_TESTS` decision approval to its `status.jsonl` row index (the approving decision's `decision-counts` / `decision-answer` or `build-decision` row) and accept a `changedTests` row only when an approving `CHANGED_TESTS` decision follows it in `status.jsonl` (or an honoured human-committed `TEST EXCEPTION` covers the test), so a later unreviewed `changedTests` row recorded after the decision cannot override `lockBaselines`, upholding `docs/security.md` § Trust boundaries and § Input validation.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision` fails on a second `changedTests` row appended after `build-decision-1-1.md`'s `decision-counts` and `decision-answer` rows overriding `lockBaselines` so `touchedTests` returns `[]` instead of flagging the post-decision weakening

<!-- bkit:task 23 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 20 |
| changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 21 |
| changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 22 |
| a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 23 |
