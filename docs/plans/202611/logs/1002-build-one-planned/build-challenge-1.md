Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `buildChangedTestApprovals` filters `decisionItems` to `approval.workflow`, dropping `workflow: "ship"` `--reject` rows and treating owner-rejected legacy `changedTests` as approved
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:557`
  - **DONE WHEN:** `buildChangedTestApprovals` in `.bkit/core/engine/commands/workflow/tests.ts` calls `decisionItems(read, rel)` without filtering to `approval.workflow` so `workflow: "ship"` `decision-answer` rows written by `bkit decisions apply --by=owner --reject` (and `--confirm`) are folded into `item.rejected` and `item.decision`; a headless `Accept (assumed)` on a legacy `CHANGED_TESTS` pause that the owner later rejected at ship no longer approves the `changedTests` baseline, causing `bkit steps finish` to refuse with exit 11 and `bkit tests green` to report the test as unproven (`changed`), upholding `docs/testing.md` § Test first, `docs/security.md` § Trust boundaries and § Input validation, and `.bkit/core/.bkit/workflows.md` § Test-first and § Decision Pause.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline` fails on `buildChangedTestApprovals` passing `approval.workflow` (`"build"`) to `decisionItems`, which discards the `workflow: "ship"` `rejected: true` row so `bkit tests green` passes with empty `unproven` and `bkit steps finish` exits 0 instead of 11.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `addTakeoverTasks` inserts new takeover tasks into an earlier reused group ahead of their `from` owner in plan order, breaking `planTakeovers`, `tests red`, and exit-11 retry idempotency
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:461`
  - **DONE WHEN:** `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts` validates before any write that every `missing` entry's `from` owner task sits in a group `<= group` (never placing a new takeover task into an earlier reused group ahead of its `from` owner in plan order); when a refusal combines an earlier reused takeover group with a test owned by a later group, `addTakeoverTasks` throws `takeover allocation conflict` and leaves `plan.md` and `status.jsonl` byte-identical, preserving plan-order takeover semantics in `.bkit/core/.bkit/workflows.md` § One block reader and § Taking over a recorded test and `docs/testing.md` § Test first.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `addTakeoverTasks rejects placing a new takeover task into an earlier reused group ahead of its from owner` fails on `addTakeoverTasks` writing TASK 4 (`from: 3`) into Group 2 ahead of Group 3's TASK 3 instead of throwing `takeover allocation conflict`, leaving `planTakeovers` inverted and causing a repeat call to create duplicate TASK 5 instead of reusing TASK 4.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `pendingTakeoverGroups` does not skip ticked (`[x]`) takeover tasks, trapping `## Pending takeovers` in an infinite loop and packing new takeovers into a completed group
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:254`
  - **DONE WHEN:** `pendingTakeoverGroups` in `.bkit/core/engine/commands/workflow/tasks.ts` excludes ticked (`t.done === true`) takeover tasks from both pending detection and the returned `tasks` list (matching `addTakeoverTasks`, `context brief --tests-only`, and `tests red`), so a ticked takeover task without a `build-tests-red` entry never loops `## Pending takeovers` indefinitely, never starves a later unrecorded takeover group, and never makes `addTakeoverTasks` treat a completed last group as pending, upholding `.bkit/core/.bkit/workflows.md` § Test-first and § Taking over a recorded test and `docs/architecture.md` § Containers.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups` fails on `bkit tasks takeover --pending` returning Group 3 whose sole takeover task is ticked `[x]` without a red row (starving Group 4) and on `addTakeoverTasks` packing a new refusal into that completed Group 3 instead of opening Group 4.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `buildChangedTestApprovals` scans only the latest run's decision files while `lockBaselines` reads `changedTests` across all runs, dropping prior runs' owner approvals after a build restart
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:535`
  - **DONE WHEN:** `buildChangedTestApprovals` and `lockBaselines` in `.bkit/core/engine/commands/workflow/tests.ts` track the run number of each `changedTests` row across `workflow-started` boundaries and read `build-decision-{r}-*.md` for `r >= rowRun && r <= currentRun`, so an owner-approved legacy `CHANGED_TESTS` decision from Run 1 continues to approve Run 1's `changedTests` baseline during Run 2 without pre-approving any newer `changedTests` row written in Run 2, upholding `docs/testing.md` § Test first, `docs/data-schema.md` § Checkout records, and `.bkit/core/.bkit/workflows.md` § Test-first.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts` fails on `buildChangedTestApprovals` matching only `build-decision-2-*.md` after a second `workflow-started` row, dropping Run 1's owner-accepted `build-decision-1-1.md` approval so `touchedTests` falsely flags the approved test as changed.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** `changedTestItemMatches` falls back to bare `title.includes(testName)` and enforces rigid `[file, name]` span order on line 1 only, approving unrelated tests on the same task and rejecting valid legacy `name`-before-`file` titles
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:508`
  - **DONE WHEN:** `changedTestItemMatches` in `.bkit/core/engine/commands/workflow/tests.ts` matches `(file, testName)` in either span order across the item's title and prose lines before its diff fence or option lines, rejects cross-file matches whenever the item names another test file, and replaces the bare `title.includes(testName)` fallback with exact normalized test-name matching (after stripping the `Task N` prefix and separator), so approving `"adds a row when empty"` in `src/a.test.ts` never silently approves `"adds a row"` in `src/b.test.ts` while an owner-approved legacy item titled ``Task 1 `adds a row` in `src/a.test.ts` `` is recognized, upholding `docs/security.md` § Input validation and `docs/testing.md` § Test first.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles` fails on a plain-text `CHANGED_TESTS` approval for `"adds a row when empty"` silently approving unapproved `"adds a row"` in another file on the same task via `title.includes(testName)`, and on rejecting an approved item titled with test name before file path.

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** `pack` splits files greedily and backtracks item-by-item before opening empty bins, exhausting `MAX_PACK_STEPS` and falsely rejecting feasible multi-file refusal batches
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:475`
  - **DONE WHEN:** `pack` in `.bkit/core/engine/commands/workflow/tasks.ts` attempts a deterministic whole-file First-Fit Decreasing pass (grouping tests by file, sorting file groups by descending count then code-point path order, and placing whole files without splitting when they fit within `maxTestsPerTask` and `maxTestFilesPerTask`) before falling back to split/backtracking search, so feasible multi-file refusal batches where every file fits whole pack within the configured caps instead of exhausting `MAX_PACK_STEPS` and throwing `takeover allocation conflict`, matching `.bkit/core/.bkit/workflows.md` § Taking over a recorded test.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `pack allocates a feasible 50-test 15-file refusal without exhausting MAX_PACK_STEPS` fails on `addTakeoverTasks` with `maxPerGroup: 5`, `maxTestsPerGroup: 50`, `maxTestsPerTask: 10`, `maxTestFilesPerTask: 3` and five 1-test, five 3-test, and five 6-test files throwing `takeover allocation conflict` after hitting `MAX_PACK_STEPS` instead of packing all 50 tests into 5 valid tasks in Group 3.

<!-- bkit:task 6 end -->
