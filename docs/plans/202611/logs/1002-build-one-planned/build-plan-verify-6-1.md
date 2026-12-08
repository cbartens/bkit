Verdict: PASS
Failures: 0
Fixable: false
Tasks: 21, 22, 23
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 6

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Verified Tasks 21, 22, and 23 against `build-diff-6-1.md`, `build-brief-6-1.md`, `build-brief-tests-6-1.md`, `build-plan-tests-6-log.md`, `build-plan-tasks-6-log.md`, `build-tests-green-6-1.md`, and `build-decision-1-1.md`:

- **Task 21:** Satisfied. `changedTestItemMatches` in `.bkit/core/engine/commands/workflow/tests.ts` scans the item's title and prose lines up to `ITEM_BODY_STOP` (before diff fences, options, and metadata lines), matches `(file, testName)` in either span order across title and body prose, rejects cross-file matches whenever another `TEST_FILE_SPAN` is named, and replaces bare `title.includes(testName)` with `strippedTaskTitle` + `sameTestName` exact matching. `buildChangedTestApprovals` now passes full `item.text`. `TEST FIRST` test proven `red` → `passed` in `build-tests-green-6-1.md`.
- **Task 22:** Satisfied. `changedTestItemMatches` removes both `title.includes(testName)` and the `otherSpans.length === 0` cross-file wildcard, requiring an exact normalized test-file path match alongside `sameTestName` in every branch; both `changedTestItemMatches` and `lockBaselines` reject empty `test`/`testName`. `TEST FIRST` test proven `red` → `passed` in `build-tests-green-6-1.md`.
- **Task 23:** Satisfied. `decisionApprovalRowIndex` binds each `CHANGED_TESTS` approval to its `status.jsonl` row index (`step-done` `${workflow}-decision`, else `decision-counts`, else `decision-answer`), and `lockBaselines` / `buildChangedTestApprovals` only accept a `changedTests` row when `it.rowIndex > changedRowIndex` (or an honoured human-committed `TEST EXCEPTION` covers the test). `TEST FIRST` test proven `red` → `passed` in `build-tests-green-6-1.md`.
- **Artifacts & Audit:** `dist/commands/workflow/tests.js`, `DETAILS.md`, and `docs/capabilities.md` are updated in `build-diff-6-1.md`. `build-tests-green-6-1.md` reports `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. `build-decision-1-1.md` records owner `Fix now` directions for earlier Tasks 6 and 15 (no accepted gaps in Group 6).

## Identified Gaps Log

None
