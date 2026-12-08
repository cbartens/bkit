Verdict: PASS
Failures: 0
Fixable: false
Tasks: 26, 27
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 9

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Inputs read: `build-brief-9-1.md` (the Group 9 brief for Tasks 26-27; no `Deviations` section), `build-brief-tests-9-2.md` (Tasks 26-27), `build-diff-9-1.md` (one line: no change in `76704d876...HEAD` outside `docs/plans/**`), `build-plan-tasks-9-log.md`, `build-tests-green-9-1.md`, `build-plan-current.md` (`Verdict: PASS`, `Affected: 0`), `.agents/rules.md` from `bkit:end` on, `.agents/docs.md`. No earlier `build-plan-verify-9-*.md` exists.
- The tests-step lines for Tasks 26-27 are in `build-plan-tests-8-log.md:9-12` (commit `fbc5a1657`). `build-brief-tests-9-1.md`, `build-plan-tests-9-log.md` and `build-tests-red-9-1.md` describe TASK 28 under an older group numbering (commits `9d904f4ef`, `31ae9d2b7`). TASK 28 is now in Group 10, so I did not judge it here.
- The diff is empty, so I judged the tasks against the committed tests and code. `git status --porcelain` shows neither test file changed in the working tree. Their last change is `fbc5a1657`, which only renamed each `it()` title to carry the literal `›` form. Every assertion is the same as at the recorded blobs `a3378eb09` and `39667ec4c`.
- Decision records via `bkit decisions answers`: `build-decision-1-1.md` to `1-5.md` hold only `Verify` "Try again" answers and unanswered task rows for Tasks 1-3, 5, 6, 14 and 17. `build-decision-1-6.md` (owner, `assumed: false`) answers Tasks 19-22 and creates fix tasks 29-31. No record names Tasks 26-27, and none was needed.
- Test-first audit `build-tests-green-9-1.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. It has no `Updated tests` or `Already landed` sections, so no test was loosened. Its `Taken over` section lists both tests, and I judged each one as a new planned test of its task:
  - TASK 26 `.bkit/core/engine/shared/settings.test.ts:436` `readBkitConfig › reads bkit.guard and reports a malformed value`, taken over from TASK 12. It calls the real `readBkitConfig` on a temp `package.json`. It checks the empty default, a valid `production` / `refuseOnce` pair read through, and four non-object values (`"x"`, `3`, `null`, `[1]`) plus a string `production` each falling back to empty lists. It also checks the exact key lists `invalidGuardConfig` returns: `[]`, `["production"]`, `["production", "refuseOnce"]` and `["guard"]`. That matches `Derived Test Matrix` row 275 and the TASK 12 row. It would fail against code that drops either key, accepts a non-list, or names the wrong key.
  - TASK 27 `.bkit/core/engine/checks/before/repo.test.ts:212` `detectInvalidGuardConfig › reports bkit-guard-invalid with its fix`, taken over from TASK 12. It calls the real `detectInvalidGuardConfig` on a temp `package.json`. It checks `null` for no file, an empty `bkit` and a valid guard. For a malformed `production` it checks `{ id: "bkit-guard-invalid", severity: "advisory" }`, that `detect` names `` `bkit.guard.production` `` and not `refuseOnce`, and that `action` names the key. That matches row 276. The finding is wired into `bkit check` at `.bkit/core/engine/checks/before/index.ts:145-146`.
- Neither file uses `vi.mock` or `vi.spyOn`. A `git grep` found nothing. An `rg` for `vi\.` and the vitest import found only the import lines (`settings.test.ts:5`, `repo.test.ts:6`), so nothing replaces the unit under test.
- Checks run this attempt:
  - `pnpm -s exec vitest run .bkit/core/engine/shared/settings.test.ts --reporter=verbose` reported `Test Files 1 passed (1)`, `Tests 40 passed (40)`, including `readBkitConfig > readBkitConfig › reads bkit.guard and reports a malformed value 2ms`.
  - `pnpm -s exec vitest run .bkit/core/engine/checks/before/repo.test.ts --reporter=verbose` reported `Test Files 1 passed (1)`, `Tests 30 passed (30)`, including `detectInvalidGuardConfig > detectInvalidGuardConfig › reports bkit-guard-invalid with its fix 1ms`.
- One cosmetic point, outside this group's scope and not a gap: the rename repeats the `describe` name inside the `it()` title, so the runner shows `readBkitConfig > readBkitConfig › ...`. No assertion changed.
- Mandatory checks: `Derived Test Matrix` rows 275-276 name Tasks 26-27, and each test is in its task's `DONE WHEN`. No task broke a test. No `Documentation Updates` row names Tasks 26-27. `docs/observability.md` does not apply, because the group changes no code.
- I wrote no `docs/failures.jsonl` rows, because I found no bug or flaky test. No host refused any call.

## Identified Gaps Log

None
