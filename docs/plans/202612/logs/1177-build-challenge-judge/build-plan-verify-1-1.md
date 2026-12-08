Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 2, 3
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

None

## Notes

- Judged against `build-diff-1-1.md` (the group diff since group 1 started) and the current worktree at `858ac996e`.
- Tests run in this step: `challenge.test.ts`, `challenge.integration.test.ts` and `telemetry.test.ts` (3 files, 372 tests passed, exit 0); `ledgers.test.ts` and `steps.test.ts` (2 files, 451 tests passed, exit 0). Every `TEST FIRST` title of tasks 1-3 exists verbatim. The kept tests `LOW finding becomes a deferral row` and `deferred counts the rows written` still pass. The old title `routes more findings than one round may add to pause and writes nothing` is gone.
- Task 1: `DEFERRAL_REASONS` and `DeferralReason` hold `out-of-goal`. `triageDeferrals` (`ledgers.ts:2987-2991`) keeps a `build-challenge` `out-of-goal` row `Exempt` and judges any other step's row by the four tests. The `jsonl.md` and template rows exist. One Documentation Updates wording gap is logged below, so task 1 stays off the `Tasks` line.
- Task 2: `GoalMark`, `Finding.goal`, `META` with `Goal`, the `parseFindings` refusal "has a **Goal:** other than in|out|unnamed-attacker", the exported `findingGoal(f: Pick<Finding, "severity" | "goal">): "in" | "out"` and the `mergeFindings` goal strength order (`in`/absent > `unnamed-attacker` > `out`) all match the task.
- Task 3: `lowDeferrals` is gone from the engine and `dist/` (`git grep` and `rg` agree; the known hit in `docs/decisions.jsonl` was found). `challengeDeferrals`, `outOfGoalDeferralKey`, the `outOfGoal`, `unmarked` and `overflowLocations` outputs, deferral rows written before the overflow check, and the reopened-task path are present. `cli-doc.ts` check mode (no `--write`) exits 0, so `pnpm cli:sync` leaves no diff. The integration test uses the real `runCommand` with `COMMANDS` in a temporary git checkout, with no mocks.
- Test-first audit (`build-tests-green-1-1.md`): `Enforced: true`, `Unproven: 0`, with no `Taken over`, `Updated tests` or `Already landed` section. Its one gap, Task 3 `delete-still-referenced` for `lowDeferrals`, was decided as no gap. The hits are records of past state, not live references: `docs/decisions.jsonl:951` and `:953` are this plan's own `1177-out-of-goal-deferral-reason` decision rows, which cite `lowDeferrals` as the precedent the design followed. The other hits are archived run logs from 202611. No code, prompt, workflow or current doc names the symbol. A fix would mean rewriting append-only ledger rows or archived logs.
- Documentation Updates rows for group 1: `jsonl.md` done. `cli.md` done. `docs/testing.md` done (new `challenge.integration.test.ts` row; overflow case reworded; goal cases added). `bkit-audit-deferrals.md` done except the Step 6 wording, which is logged as a gap.
- Derived Test Matrix: every task 1-3 row maps to a `TEST FIRST` test in its task.
- `docs/observability.md`: no new error log path in this group; the new refusal goes through the existing `CommandError` exit.
- Not verified here: the static gate. `build-plan-tasks-1-log.md` says the host refused `bkit tests changed --fallback=bkit:gate:static`. This step ran `oxlint` on `challenge.ts`, `ledgers.ts`, `telemetry.ts` and `challenge.integration.test.ts`: exit 0, no output.
- No decision records and no earlier verify or remediation logs exist for group 1.

## Identified Gaps Log

TASK 1: `.bkit/core/docs/templates/bkit-audit-deferrals.md` Step 6 reason table — the `out-of-goal` row asks "Is it from `build-challenge`? The four tests never make such a row `unjustified`", but the plan's Documentation Updates row requires "Is the finding still outside the plan's goal? The four tests never make it `unjustified`"; no Deviations note covers it. Fix: ask the plan's question while keeping the `build-challenge` limit from Q2 A, then re-render `docs/templates/bkit-audit-deferrals.md` — Fixable: true
