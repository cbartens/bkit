Verdict: PASS
Failures: 0
Fixable: false
Tasks: 11, 12, 13
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Group diff (`build-diff-4-1.md`): no changes in `089a21ba0...HEAD` outside `docs/plans/**`. This matches `build-plan-tasks-4-log.md`: Tasks 11-13 needed no source change, because the `bkit-debug.md` Loop Question change landed in group 2. The tests step rewrote the three tests in `10482553c`. Neither `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` nor `.bkit/core/workflows/bkit-debug.md` has changed since that commit (`git diff 10482553c HEAD --stat` is empty).
- Test-first audit (`build-tests-green-4-1.md`): `Enforced: true`, `Gaps: 0`, `Unproven: 0`. `build-tests-red-4-1.md` lists all three as `taken-over`, with `Updated: 0`.
- Taken over, judged as new planned tests of their tasks against the matching `Derived Test Matrix` rows (Tasks 11, 12, 13):
  - Task 11, `every ask point records the choice it takes without asking > bkit-debug.md records an ask-off Loop Question choice before it narrates`, pins `bkit-debug.md:158`. It requires exactly one `"{BKIT}" decisions record` line, with `--chose="B) Try again"`, `--reason="{LOOP_TREND_LINE}"` and `"$@"`, and no unquoted `--artifact={LOOP_ARTIFACT}`. It checks the order soak `set --` (`:155`) < fix `set --` (`:156`) < quoted optional `--artifact` (`:157`) < record (`:158`) < `taken without asking` narration (`:160`) < `3. Ask the owner` (`:161`). If the record is removed, duplicated, moved after the narration, or changed to a different choice, the test fails.
  - Task 12, `... > bkit-debug.md records on the would-have-asked branch and never on a routine continue`, pins `:151`: the routine-continue line sets `LOOP_ROUTINE` = true and has no record. It also pins the step 2 guard at `:153` (`LOOP_ASK` = false **and** `LOOP_ROUTINE` is not held → record the choice), with a bash fence between that guard and the record. If the routine guard is dropped or a record is added to the routine line, the test fails.
  - Task 13, `... > bkit-debug.md records the choice when the progress read fails`, pins `:148`: the failed read with `LOOP_ASK` = false sets `LOOP_TREND_LINE` = `progress could not be read` and goes to step 2, not to the Failure Path. It also checks that the ask-on arm at `:147` still goes to the Failure Path, that there is exactly one record line, and that the failed-read arm comes before it. If the ask-off arm is routed to the Failure Path or a second record is added, the test fails.
- I checked each of these assertions against the current `bkit-debug.md` lines 138-162 and agree with the mutation results in `build-plan-tests-4-log.md`. I did not re-run the mutations, because this step may not edit files.
- I ran `pnpm -s bkit:test:file .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: 1 file passed, 20 tests passed.
- Mandatory checks for this group: `Derived Test Matrix` rows 11-13 each match the test named in their task's `DONE WHEN`. No task here changed logic, so no other tests broke and observability does not apply. The plan lists no `Documentation Updates` rows for Tasks 11-13.
