Verdict: PASS
Failures: 0
Fixable: false
Tasks: 32, 33, 34
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 11

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Tasks 32, 33 and 34 are satisfied. The three named tests pass, no assertion changed, and each test fails when the code it protects is broken.

- **Tests run here:** `summary.test.ts` 172 passed, 0 failed, at `19da33214`. The three named tests are among the passes. The test-first audit is `Enforced: true` with 0 gaps and 0 unproven.
- **What changed:** `git diff 576e0f30e 74c14fd13` on the test file changes three input rows, each by adding `guardFiles`. Each full test body was also compared with its recorded blob (`04af1eb0b`, `1d2184659`, `f541a6f01`): that field is the only difference. The helpers `managerRow`, `managerFix` and `readUnder` are the same as in all three blobs, and `guardRepo` and `summaryOf`, which only Task 34's test uses, are the same as in its blob.
- **What the engine would store:** the engine's own function (`answerGuardFiles`) was called with each question's text in a scratch copy. It returned exactly the value in the changed row for Task 32, for all four targets of Task 33, and for the first row of Task 34 (`.claude/hooks/block.cjs`, taken from the reason). For the row that only mentions the guard file it returned nothing, and that row has no `guardFiles`.
- **Why the field is needed:** with the old rows and the current code, all three tests fail.
- **Still able to fail:** the code was broken in a scratch copy, one way at a time. The repository's files were not touched, and the copy is removed.

<!-- prettier-ignore -->
  | Break | Task 32 | Task 33 | Task 34 |
  | --- | --- | --- | --- |
  | `guardFilesOf` returns `[]` (`summary.ts:572`) | fails | fails, all 4 targets | fails |
  | The current run's answer row is not read (`summary.ts:924`) | fails | fails, all 4 targets | passes |
  | An earlier run's row is not read (`summary.ts:603`) | passes | passes | fails |
  | Earlier runs are not checked at all | passes | passes | fails |
  | The lost case is not reported as a failure | fails | fails, all 4 targets | fails |
  | Cases in JSON files are not compared | fails | fails, 2 targets | passes |
  | Cases in guard tests are not compared | passes | fails, 2 targets | passes |
  | `shell-permissions.test.ts` is not a case file | passes | fails, 1 target | passes |
  | A base commit without cases is no problem | passes | passes | fails |
  | The reason is read when `guardFiles` is absent | passes | passes | fails |
  | Every manager answer counts as a guard fix | passes | passes | fails |

  Each pass in the table is expected: that break does not touch what the test covers. In Task 34's test, both answers that must give `FAIL` fail on their own when the earlier row is not read.
- **Small difference from a real row, no gap:** in Task 34's test, the second row (title `Task 4 [.claude/hooks/block.cjs:3]`) holds the bare path, while the engine returns `[.claude/hooks/block.cjs:3]` with brackets and line number. This group did not change that row, and `build-plan-verify-8-1.md` reports that the test also passes with the engine's value.
- **Taken over:** Task 32 from Task 4, Task 33 from Task 10, and Task 34 from Task 24. The audit lists all three as not proven failing after the rewrite, which is never a gap; the breaks above were run for this report.
- **Other changes:** the group's diff file holds one `.bkit/friction.jsonl` row. No source, doc or `dist/` file changed in this group.
- **Decision record:** `build-decision-1-1.md` was read. No gap needed it.

## Identified Gaps Log

None
