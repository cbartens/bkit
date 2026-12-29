Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: none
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

- Group diff: `699fe0820..d8b7c82a2` (group-start row `parentSha` `699fe0820`). The code half of Task 15 (`loops.ts`, the `bkit-build.md` Limits line and Step 4, and the 28 reconciled audit assertions) landed before this group, in the Q78 manual repair (`2d8d7c81f`, `83fa182a8`, `02a919ab0`) and is recorded in `manual-finish-2.md`. This group added two Task 15 tests and the Step 9 row in `.bkit/core/.bkit/workflows.md` and the `loops.test.ts` row in `docs/testing.md`, which are the Task 16 docs.
- Task 15 checks that pass. All six affected files pass in this run (`loops`, `workflow-shape`, `local-gate-audit`, `counter-prose-audit`, `sensitive-files`, `status-holes`): `Test Files 6 passed (6)`, `Tests 696 passed | 3 skipped (699)`. The Task 17 twelve-outcome test is green. Limits names `bkit decisions route` (`bkit-build.md:112`). Step 4 clears `PAUSE_LOOP` (`:635`). Condition lines are 17, 7 and 6 for Steps 8, 9 and 10, under the 26, 19 and 27 budget. `bkit-build.md` has no strategy reads. `loops.ts:159-160` makes a newer check win over an older repair, because a repair counts only when it is the last step row and sits after the latest check. Task 15 stays unticked because of its one coverage gap.
- Not gaps, but worth knowing. `sensitive-files.test.ts` lowered its read count from `>= 3` to `>= 2`, because Step 9 now has one shared gaps-remediate read, and it added checks that the `For verify:` and `For holistic:` lines exist. The owner-approval glob sits on the shared Read line, so both branches get it. The `status-holes.test.ts` untaken-arm example moved from Step 12 to Step 8's gate `tests run`, because Step 12 has no arm any more.
- Test-first audit (`build-tests-green-4-1.md`): `Enforced: true`, 0 gaps, 0 unproven. The TEST EXCEPTION for Task 15 was honoured. Under `Already landed` are all nine Task 15 tests. They passed at the group's red and the tests step accepted them: seven were already green after the Q78 repair (`manual-finish-2.md` records their failing output before the fix), and `gate metadata reaches remediation only for failed gates and Step 14 returns to fresh tests` and `holistic Step 9 replay accounts for both remediation branches` were already satisfied by existing Step 9 and Step 14 text. There are no `Taken over`, `Unproven` or `Updated tests` sections.
- `scripts/gate/bkit-text-ceiling.json` is not in the group diff. The earlier raise to 57432 (`46185b06d`) changed `reason`, so it is the owner's raise. `pnpm bkit:text:ceiling check` prints `ok — rules 5751, prompts 86042, workflows 57432`.
- The plan-currency report (`build-plan-current.md`, `CONCERNS`, `Affected: 2`) flags Reword changes for Tasks 1 and 4. Both are ticked tasks from Group 1, outside this group, so they are not logged here.
- Decision records `build-decision-2-1` to `2-5` answer nothing that touches these two gaps.
- Every `Derived Test Matrix` row for Task 15 is in Task 15's `TEST FIRST`. `docs/observability.md` does not apply: no new error logging.
- I did not run the full gate (`pnpm bkit:gate:static-unit-integration`) or the integration files Task 16 names. The verify step does not name them.

## Identified Gaps Log

TASK 15: `.bkit/core/engine/commands/workflow/loops.test.ts` `latest matching repair supersedes a gate rerun in both build loops` covers a rerun decided for a foreign group (`Group: 2`) but no foreign attempt, so the TEST FIRST clause "or a foreign group or attempt deciding this round" is unexercised (manual-finish-2.md part 1 records "Not covered: a foreign attempt"); add a separate case in the same file where a rerun decision from an earlier verify or holistic attempt must not decide the current round, leaving the locked case unchanged — Fixable: true
TASK 16: DONE WHEN "Task 5’s named checks, full required gate, generated outputs and zero-drift checks pass" is unmet: build-plan-tasks-4-log.md logs BLOCKED, `bkit tests changed` exited FAIL in its named stage with the failure unattributed, the named integration files timed out at about 63 to 75s (dev push, close commit tree, roadmap mirror cases), and `pnpm bkit:gate:static-unit-integration` was never run; re-run the full gate and the named integration files when the tests lock and machine load allow, and record the result and any unattributed failures — Fixable: true
