Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4. The plan has four task groups: Tasks 1 to 4, and the fix tasks from challenge round 1 (Task 5), round 2 (Tasks 6 and 7) and round 3 (Task 8).

## Integration Gaps

0.

- **Task 8 on Tasks 2, 5, 6 and 7:** Task 8 changes only how `loopProgress` counts fixed and new names. The branches after that are unchanged. Rounds were replayed through the built CLI in a scratch clone, with static names made by the gate's own report code. `steps finish` wrote the rows of the `tests` loop:

<!-- prettier-ignore -->
| Rounds | Loop | Source changed | `trend` | `recommend` | `tier` |
| --- | --- | --- | --- | --- | --- |
| Static check, only its scope label changed (1 → 1) | all four | yes | `stuck` | `stop` | `raised` |
| Static check, one rule added (1 → 1) | all four | yes | `stuck` | `stop` | `raised` |
| Static check, one of two rules gone (1 → 1) | all four | yes | `closing` | `try-again` | `normal` |
| Static check, one of two rules gone (1 → 1) | `tests` | no | `stuck` | `stop` | `raised` |
| Same static check beside a new failing test (1 → 2) | `tests` | yes | `worse` | `stop` | `raised` |
| Same static check, fewer verify gaps (4 → 2) | `verify` | yes | `closing` | `try-again` | `normal` |
| Passing gate, then a static failure (3 → 2) | `verify` | yes | `worse` | `stop` | `raised` |
| Static check, then a failure with no names (1 → ?) | `tests` | yes | `unknown` | null | `normal` |
| No names, then a static check (? → 1) | `tests` | yes | `closing` | `try-again` | `normal` |
| A fixed, B and C exposed (1 → 2) | `tests` | yes | `closing` | `try-again` | `normal` |
| A, then A (3 → 1) | `tests` | yes | `closing` | `try-again` | `raised` |
| A, then A and B (1 → 2) | `tests` | yes | `worse` | `stop` | `raised` |

- **Engine and workflows:** each of the four test-step finishes in `bkit-build.md` and `bkit-debug.md` names the step, group and attempt that its `tests run` call records. On the `tests` loop, `loops next` printed `pause` for `stuck` and `worse`, and `fix` for the other red rounds.
- **Engine and readers:** `loops next`, `counters progress` and `decisions counts` read the same `loopProgress` output keys as before.
- **Docs after Task 8:** the **Loop question** text in `.bkit/core/.bkit/workflows.md`, its copy in `.bkit/workflows.md` and the `counters.test.ts` row in `docs/testing.md` state the rule the code follows.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`, `-1-2.md` and `-1-3.md`: `PASS`, for Tasks 1 to 4, 1 to 5 and 1 to 7.
- `build-plan-verify-1-1.md`: `CONCERNS`, one gap in Task 2, closed by `build-plan-gaps-remediate-1-1-log.md`. `build-plan-verify-1-2.md`: `PASS`.
- `build-plan-verify-2-1.md` (Task 5), `build-plan-verify-3-1.md` (Tasks 6 and 7) and `build-plan-verify-4-1.md` (Task 8): `PASS`.

## Notes

- **Result:** All eight tasks are satisfied, and every `Derived Test Matrix` row has a passing test.
- **New finding for the manager, LOW, not recorded in a ledger:** a static check that still fails under a changed scope label does not count as a repeated failure.
  - **Cause:** `repeatTests` in `.bkit/core/engine/ledgers/status.ts` still compares whole names, and Task 8 pairs the names only inside `loopProgress`.
  - **Effect:** when test A is fixed, test B is new and the static check stays (2 → 2), the round reads `closing`. The fixer is `raised` with an unchanged label and `normal` with a changed one. The build on `dev` reads `stuck` and `raised` for both.
  - **Why it is no gap:** Task 8's `DONE WHEN` covers `loopProgress` and the replayed rounds, which do raise the fixer. The plan leaves `loopTier` unchanged. The round limit still ends the loop.
- **Known and recorded:** `loop-progress-reads-a-stage-wide-static-failure-as-fixed-files` (`LOW`) reproduced as described: a file failure followed by a stage-wide one reads `closing`.
- **Tests named by the tasks, one call, exit 0 on the first run, 1656 passed:** `steps.test.ts` 367, `review.integration.test.ts` 59, `gate-rerun.integration.test.ts` 10, `counters.test.ts` 145, `loops.test.ts` 35, `decisions.test.ts` 368, `workflow-shape.test.ts` 464, `verdict-vocabulary.test.ts` 42, `debug-ci-evidence.integration.test.ts` 12, `instructions.test.ts` 154.
- **Other related tests, exit 0, 565 passed in 13 files:** `trackers` (render snapshots), `status-holes`, `ledger-integrity`, `progress.integration`, `agent-text-ceiling`, `dogfood-noop`, `version-hashes`, `counter-prose-audit`, `question-option-format`, `completeness`, `loop-defs`, `instructions-coverage` and `instructions-sources`.
- **Checks, all exit 0:** text ceiling, instructions drift, graph, `node dist/cli.js check`, `tsc --noEmit`, prose, and `prettier` and lint on the main changed sources. A scratch compile gave the same `counters.js` and `steps.js` as `dist/`.
- **Not run here:** `pnpm build`, `node dist/cli.js upgrade`, `pnpm cli:sync`, `pnpm bkit:gate:static`, `pnpm bkit:check:dist` and the test type check. This run allows no build and no gate. Group 4's log lists a build and an upgrade.
- **Gate evidence:** the holistic gate passed on attempts 1 to 3, the last one on Group 3's code. `status.jsonl` holds no gate result for Group 4's code yet.
- **Task 1 refusals:** `--verdict`, an empty `--verdict`, `--scope`, `--field=scope=...` and `--failures` each exited 2 and wrote no completion row. A missing `--group` and a missing `test-run` row were refused too. The plain call wrote one `step-done` row with `PASS`, scope `unit` and failures 0.
- **Supplied diff:** it lists the same files as the branch, and its `counters.ts` part matches `HEAD`. The branch is 0 commits behind `origin/dev`, as last fetched.
- **Workflow length against `dev`:** `bkit-build.md` went from 1615 to 1613 lines and lost 46 words. `bkit-debug.md` stayed at 1071 lines and lost 13 words.
- **Decision rows for Task 2:** the queries print `SUPERSEDED` for `912-loop-trend-compares-same-scope-rounds`, and `ACTIVE` with the exception for `912-unknown-count-is-an-unknown-trend`.
- **Decision records:** `build-decision-1-1.md` holds the owner's `Accept` with the listed edits. `build-decision-1-2.md` and `build-decision-1-3.md` hold the manager's `Fix now` for Tasks 6, 7 and 8. The answer for Task 8 is not assumed. The ceiling change is a decrease (59205 to 59144) with no `reason` change.
- **Short push checks:** the four added lines in `.husky/pre-push` are covered by decision `1147-cloud-branches-push-with-short-checks`. They name only this branch and must be removed before landing.
- **Test-first audits (`build-tests-green-1-2.md`, `-2-1.md`, `-3-1.md`, `-4-1.md`):** each `Enforced: true`, 0 gaps and 0 unproven, with no taken-over, updated or already-landed tests.
- **Small leftovers, not gaps:**
  - Only the three scope labels that the gate writes are paired. `build-plan-verify-4-1.md` explains why a custom label is no gap, and this check agrees.
  - The plan's `counters.ts` design text names Tasks 5, 6 and 7 but not Task 8. Its task block and matrix rows do state the rule.
  - Decision `1013-loop-progress-compares-previous-round-failed-tests` still describes the count fallback only for gated loops, and names none of the rules of Tasks 5 to 8.
  - The other `LOW` findings on `trendLine`, on verify gaps and on the duplicate `test-run` lookup stay open in `docs/deferrals.jsonl`.
- **Correction to earlier reports:** they say that nothing reads `TEST_SCOPE` in `bkit-debug.md`. The close step reads it at line 905 to see whether live tests ran. Only `TEST_FAILURES` has no reader, and the plan leaves that line to `#1005`.
- **Side effect of this check:** the `bkit` calls appended `engine-call` rows to this run's `status.jsonl`, and `check` rewrote the gitignored `.bkit/advisories.md`.

## Identified Gaps Log

None
