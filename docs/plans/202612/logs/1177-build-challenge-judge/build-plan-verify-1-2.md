Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-1-1.md`: `CONCERNS`, one gap (TASK 1, the `out-of-goal` row wording in Step 6 of `bkit-audit-deferrals.md`), `Fixable: true`; tasks 2 and 3 satisfied.
- `build-plan-gaps-remediate-1-1-log.md`: fixed the source template (`.bkit/core/docs/templates/bkit-audit-deferrals.md:165`) and logged the rendered copy as `BLOCKED`. Commit `1ebe93b6e` carries the rendered copy too (see Notes).

## Notes

- Judged against `build-diff-1-2.md` (the group diff since group 1 started) and the worktree at `1ebe93b6e`.
- Attempt 1 gap closed: `.bkit/core/docs/templates/bkit-audit-deferrals.md:165` and its rendered copy `docs/templates/bkit-audit-deferrals.md:165` both read "Is the finding still outside the plan's goal, and does the row come from `build-challenge`? The four tests never make it `unjustified`". That asks the plan's Documentation Updates question (plan line 542) and keeps the `build-challenge` limit from Q2 A. The rendered copy's SHA-256 (`b8c89e38...`) matches its `.bkit/version` entry, so the remediation log's `BLOCKED` line about the rendered copy is out of date: the commit `1ebe93b6e` changed both files.
- Tests run in this step (20:11:27-20:13:32, load 8.76 at start, raw Vitest filtered to five named files, so no tests lock): `challenge.test.ts`, `challenge.integration.test.ts`, `telemetry.test.ts`, `ledgers.test.ts`, `steps.test.ts`: 5 files, 823 tests passed, exit 0. Output: `/private/tmp/claude-501/s/878575011575/scratchpad/verify-1-2-tests.log`.
- Task 1: `DEFERRAL_REASONS` and `DeferralReason` hold `out-of-goal`. `triageDeferrals` (`ledgers.ts:2987-2991`) keeps a `build-challenge` `out-of-goal` row `Exempt` and judges a row from any other step with the four tests. The `jsonl.md` rows and both template rows exist. Both `TEST FIRST` tests pass. Satisfied.
- Task 2: `GoalMark`, `Finding.goal`, `META` with `Goal`, the `parseFindings` refusal, `findingGoal(f: Pick<Finding, "severity" | "goal">): "in" | "out"` and the `mergeFindings` strength order (`in`/absent > `unnamed-attacker` > `out`) are unchanged since attempt 1. All seven tests pass. Satisfied.
- Task 3: `challengeDeferrals`, `outOfGoalDeferralKey`, the `outOfGoal`, `unmarked` and `overflowLocations` outputs, and the reopened-task path are unchanged since attempt 1. All ten tests pass. Attempt 1's `cli-doc.ts` check-mode result still holds, because the remediation changed no engine file. Satisfied.
- Test-first audit (`build-tests-green-1-2.md`): `Enforced: true`, `Unproven: 0`. It has no `Taken over`, `Updated tests` or `Already landed` section. Its one gap, Task 3 `delete-still-referenced` for `lowDeferrals`, is decided as no gap again. `git grep -l lowDeferrals` finds only records of past state: `docs/decisions.jsonl` (this plan's decision rows, which cite it as the precedent), three archived 202611 run logs, the plan's own `DELETE` field, and `floorplan/graph.json` / `floorplan/index.html`. Those two files are a generated code-map snapshot last committed in `2685a3ee8` (5 November 2026), and neither this plan nor any repo script refreshes them. No engine source, `dist/` file, prompt, workflow or current doc names the symbol. The known-hit check (`lowDeferralKey` in `.bkit/core/engine` and `dist`) returned 4 files.
- Derived Test Matrix: every row for tasks 1-3 maps to a `TEST FIRST` test in its task.
- Documentation Updates rows for group 1: `jsonl.md`, `cli.md`, `docs/testing.md` and `bkit-audit-deferrals.md` (source and rendered copy) are done.
- `docs/observability.md`: no new error log path in this group. The new refusal uses the existing `CommandError` exit.
- No decision records and no `Deviations` sections exist for group 1. `build-plan-current.md` is absent.
- Not run here: the static gate. `build-plan-tasks-1-log.md` records the host refusal of `bkit tests changed --fallback=bkit:gate:static`. The group gate covers static checks.

## Identified Gaps Log

None
