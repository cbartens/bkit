Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 9, 11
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

- TASK 9: satisfied. `derivedCounter` (`.bkit/core/engine/commands/workflow/steps.ts`) now applies `Math.max(count + 1, supersededDecisionNumber(...) + 1)` for `build-decision:next` in a build run, the same floor as `counters derive` (`counters.ts:694-705`); the checkout root uses the same `git rev-parse --show-toplevel ?? cwd` as `checkoutRoot`. Every caller now passes `ctx.cwd`. The TEST FIRST test in `steps.test.ts` passes.
- TASK 10: not satisfied (1 gap, logged). The owner's direction (a) in `build-decision-1-3.md` is implemented for the committed case: the diff runs from the verify step's own commit (`rowCommit`) to `HEAD` over `SOURCE_PATHS`, which matches `branches scan-diff --code` (`NOT_CODE`, `branches.ts:1525`), and untracked and uncommitted files no longer count. `decisions counts` / `skip` / `route` (through `pauseSourceChanged`) and `continueCheck` all read `sourceChangedSinceVerify`. Both TEST FIRST tests in `open-decision.test.ts` pass. The gap is the fallback to `parentSha` when no commit holds the row, which contradicts the DONE WHEN's "reads unknown".
- TASK 11: satisfied. `decisions route` throws `EXIT.USAGE` (2) for a `From` outside `verify|holistic|challenge|tests|summary` or a `From: verify` file without a numeric `Group`. It does this before any plan read, `--rerun` answer or write. `continueCheck` refuses `route=continue` for a `From: verify` file without a numeric `Group`. The `.bkit/core/.bkit/cli.md` row, the rendered `.bkit/cli.md` and `dist/` are updated. The TEST FIRST test in `decisions.test.ts` passes for both the settled and the `--rerun` path.
- Local run (`pnpm exec vitest run` on `steps.test.ts`, `open-decision.test.ts`, `decisions.test.ts`): 523 passed, 6 failed. The 4 TEST FIRST tests of this group pass. The 6 failures are 5 earlier tasks' planned tests that assert an uncommitted working-tree edit reads as a source change. The tasks log marks them BLOCKED because they need a rewrite under the owner's direction (a). The sixth is the unplanned `decisions.test.ts` "writes Source changed and Gate into the engine file for a verify pause with no loop", whose fix edit the permission classifier refused. None of these 6 is named by a group 4 `DONE WHEN` or `TEST FIRST`, so per step 6 the group gate result routes them, and they are not counted as gaps here.
- Test-first audit (`build-tests-green-4-1.md`): `Enforced: true`, `Gaps: 0`, `Unproven: 0`. It has no Taken over, Updated tests or Already landed sections.
- Decision records: `build-decision-1-3.md` (owner, 2026-12-12, Q1=B direction (a)) directs TASK 10's measurement. `build-decision-1-1.md` and `build-decision-1-2.md` cover groups 1-2 and do not bear on this group.

## Identified Gaps Log

TASK 10: `sourceChangedSinceVerify` in `.bkit/core/engine/commands/workflow/open-decision.ts:669` falls back to the row's `parentSha` (`rowCommit(...) ?? sha`) when no commit holds the verify row, so a missing verify-step commit reads `true`/`false` instead of unknown (`null`); DONE WHEN requires "A missing or unresolvable verify-step commit still reads unknown", and `status.ts:480` recovery therefore never fires for an uncommitted verify row — return null when `rowCommit` finds no commit, and add a test for the uncommitted-row case — Fixable: true
