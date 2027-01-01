Verdict: PASS
Failures: 0
Fixable: false
Tasks: 6
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Summary:** Task 6 is done. Both planned tests are corrected and pass, the Step 10 line opens with `next`, and every mirror carries it.
- **Tests run by file name, all passing:** `runs.test.ts` (237), `ci-dispatch-gate-alignment.test.ts` (38), `ship-invariants.test.ts` (82, including the F5 test), `render/trackers.test.ts` (110) and `tools/instructions.test.ts` (154).
- **Checks run:** `bkit check` reports `0 write(s) would occur`. `bkit:text:ceiling check` passes with `workflows` 58898.
- **Mirrors:** The new line appears once in each of the source, `.bkit/instructions.md`, the snapshot and the five host copies. The old wording is gone from all of them.
- **Rewrite 1, taken over from Task 2:** The text matches the recorded rewrite exactly. It is stricter: `revalidated: true` is set only after the PR query succeeds, so the exit 80 must come from the later probe. Every other case is unchanged, and `runs.ts` is not touched.
- **Rewrite 2, taken over from Task 4:** It matches the recorded rewrite except for the two chained `.filter` calls, which select the same fences. It checks the two Step 10 calls and the one post-merge call separately, and keeps the check that no routing block is left.
- **Rewrite 2, small blind spot, no gap:** The `outside` filter compares text, so an exact copy of a Step 10 gate block pasted into another step would not be counted. A corrected whole-file count of 3 would catch that. The approved rewrite has this limit too, no such copy exists today, and `DONE WHEN` and `TEST FIRST` do not name it.
- **Test-first audit:** `Enforced: true`, `Gaps: 0`, `Unproven: 0`. Both tests are listed as taken over, so neither was proven failing first. There are no updated or already-landed tests.
- **`.bkit/instructions.md`:** The task log says this entry was edited by hand, because `pnpm instructions:sync` could not match the reworded line. The result is in sync: the report-only run of `instructions.ts` lists nothing to change, and the test `sync has nothing left to rewrite` passes.
- **Sensitive files:** `bkit-ship.md`, its copies and `ci-dispatch-gate-alignment.test.ts` are within the owner's `Accept` in `build-decision-1-2.md`. The `workflows` ceiling was lowered from 58900 to 58898, which that approval also covers. The manager's `Fix now` answers in `build-decision-1-3.md` ordered this task; I did not count them as approval for sensitive files.
- **Not run here:** `pnpm bkit:gate:static-unit-integration`, which `DONE WHEN` leaves to Step 12. The full `bkit:generate` run is as reported by the orchestrator.
- **Refused command:** My first attempt to write this report through the shell was held by the `bkit guardrails` advisory `this command edits files through the shell`, together with the `[bkit GateGuard] First edit` notice. I used the write tool instead.

## Identified Gaps Log

None
