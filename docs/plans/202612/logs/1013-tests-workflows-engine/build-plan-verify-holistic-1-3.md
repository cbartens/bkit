Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3. The plan has three task groups: Tasks 1 to 4, the fix task from challenge round 1 (Task 5), and the two fix tasks from challenge round 2 (Tasks 6 and 7).

## Integration Gaps

0.

- **Tasks 6 and 7 on Tasks 2 and 5:** they change two branches of `loopProgress`. The other results stay: a fixed test reads `closing`, unchanged names are judged by the counts, and a cut list or a last round that names no test reads `unknown`.
- **Task 1 into Tasks 2, 5, 6 and 7:** in a scratch clone with the built CLI, `steps finish` copied each round's result from its `test-run` row. `counters progress` and `loops next --loop=tests` then gave:

<!-- prettier-ignore -->
| Rounds | Source changed | `trend` | `recommend` | `next` |
| --- | --- | --- | --- | --- |
| A fixed, B and C exposed (1 → 2) | yes | `closing` | `try-again` | `fix` |
| A, then A (3 → 1) | yes | `closing` | `try-again` | `fix` |
| A, then A and B (3 → 2) | yes | `closing` | `try-again` | `fix` |
| A, then A and B (1 → 2) | yes | `worse` | `stop` | `pause` |
| A, then A and B (3 → 2) | no | `worse` | `stop` | `pause` |
| The same cut list (300 → 150) | yes | `unknown` | null | `fix` |
| No names, then three names (? → 3) | no | `unknown` | null | `fix` |
| No names, then `PASS` (? → 0) | no | `unknown` | null | `continue` |
| No names, then three names (? → 3) | yes | `closing` | `try-again` | `fix` |
| A and B, then B (2 → 1) | no | `stuck` | `stop` | `pause` |
| A, then no names (1 → ?) | yes | `unknown` | null | `fix` |

- **Engine and workflows:** each of the four test-step finishes in `bkit-build.md` and `bkit-debug.md` names the step, group and attempt that its `tests run` call records.
- **Engine and readers:** `loops next`, `counters progress` and `decisions counts` read the same `loopProgress` output keys as before.
- **Docs after Task 6:** the **Loop question** text in `.bkit/core/.bkit/workflows.md`, its copy in `.bkit/workflows.md` and the `counters.test.ts` row in `docs/testing.md` state the rule the code follows. The corrected plan text does too.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `PASS`, for Tasks 1 to 4.
- `build-plan-verify-holistic-1-2.md`: `PASS`, for Tasks 1 to 5.
- `build-plan-verify-1-1.md`: `CONCERNS`, one gap in Task 2, closed by `build-plan-gaps-remediate-1-1-log.md`. `build-plan-verify-1-2.md`: `PASS`.
- `build-plan-verify-2-1.md` (Task 5) and `build-plan-verify-3-1.md` (Tasks 6 and 7): `PASS`.

## Notes

- **Result:** All seven tasks are satisfied, and every `Derived Test Matrix` row has a passing test.
- **For the manager, two decision rows were removed:** commit `f87c98183` (group 3 verify) deleted two lines from `docs/decisions.jsonl`. They were updates 3 and 4 of `1013-loop-progress-compares-previous-round-failed-tests`, added by `2098a1d01` and `5e094fc97`.
  - **Effect:** the ledger again shows the older text, which gives the count fallback only for gated loops and does not state the rules of Tasks 5, 6 and 7. `status.jsonl` still holds two `decision-ledger-append` rows that point to the removed lines.
  - **Likely reason, not recorded as such:** the same commit added the failure row `ledgers-append-stamps-orchestrator-decisions-as-owner`. It says that the engine marks such a row as decided by the owner, and advises leaving it to the decisions agent.
  - **Why it is no gap:** no `DONE WHEN` names this row, the `Documentation Updates` row does not ask for the later rules, and nothing that is on `dev` was deleted. `.bkit/jsonl.md` does say never to delete a prior line, so the removal needs a deliberate yes, and the row still needs an update.
- **Tests named by the tasks, run here in one call, exit 0 on the first run:** `steps.test.ts` 367, `review.integration.test.ts` 59, `gate-rerun.integration.test.ts` 10, `counters.test.ts` 142, `loops.test.ts` 35, `decisions.test.ts` 368, `workflow-shape.test.ts` 464, `verdict-vocabulary.test.ts` 42, `debug-ci-evidence.integration.test.ts` 12, `instructions.test.ts` 154.
- **Other related tests, all passing:** `trackers.test.ts` (render snapshots) 110, `status-holes.test.ts` 106, `ledger-integrity.test.ts` 31 and `progress.integration.test.ts` 13. Nine more files passed with 305 tests together: `agent-text-ceiling`, `dogfood-noop`, `version-hashes`, `counter-prose-audit`, `question-option-format`, `completeness`, `loop-defs`, `instructions-coverage` and `instructions-sources`.
- **Checks, all exit 0:** text ceiling, instructions and `cli.md` drift, graph at `6de5bed6c`, `node dist/cli.js check` (0 writes), `tsc --noEmit`, the test type check, prose, and `oxlint` and `prettier` on the changed sources.
- **Not run here:** `pnpm build`, `node dist/cli.js upgrade`, `pnpm bkit:gate:static` and `pnpm bkit:check:dist`, because this run allows no build and no gate. The logs of Groups 1 and 2 list a build and an upgrade. Group 3's log lists `pnpm bkit:generate` but neither of those. The `dist/` diffs of `steps.js` and `counters.js` were read and match their sources.
- **Gate evidence:** the holistic gate passed on attempts 1 and 2, before Group 3. `status.jsonl` holds no gate result for Group 3's code.
- **Override refusals:** `--verdict`, `--scope`, `--field=scope=...`, `--failures`, a missing `--group` and a missing `test-run` row were each refused with exit 2.
- **Supplied diff:** every file in `tmp/bkit-diff-1013-tests-workflows-engine.md` matches `6de5bed6c`. The branch is 0 commits behind `dev`.
- **Workflow length against `dev`:** `bkit-build.md` went from 1615 to 1613 lines and lost 46 words. `bkit-debug.md` stayed at 1071 lines and lost 13 words.
- **Decision rows for Task 2:** the queries print `SUPERSEDED` for `912-loop-trend-compares-same-scope-rounds`, and `ACTIVE` with the exception for `912-unknown-count-is-an-unknown-trend`.
- **Decision records:** `build-decision-1-1.md` holds the owner's `Accept` with the listed edits, and `build-decision-1-2.md` the manager's `Fix now` for Tasks 6 and 7. Neither is assumed. The ceiling change is a decrease (59205 to 59144) with no `reason` change.
- **Trial branch lines:** the four added lines in `.husky/pre-push` are still on the branch and are not in the plan's list of sensitive files. Commit `849e399ee` says that the owner approved them (Q18 A, 29 December 2026) and that they are reverted before landing. This check relies on that message.
- **Test-first audits (`build-tests-green-1-2.md`, `build-tests-green-2-1.md`, `build-tests-green-3-1.md`):** each `Enforced: true`, 0 gaps and 0 unproven, with no taken-over, updated or already-landed tests.
- **Small leftovers, not gaps:**
  - Two `trendLine` sentences are wrong around a cut list: one blames the cut when the last round names no test, the other counts old failures as new ones. Both are `LOW` and open in `docs/deferrals.jsonl`.
  - `latestTestRun` in `steps.ts` and `testRunOf` in `counters.ts` are nearly the same lookup. It is `LOW` and open in `docs/deferrals.jsonl`.
- **Left as planned:** `bkit-debug.md` Step 3 still holds `TEST_SCOPE` and `TEST_FAILURES`, which nothing reads. The plan leaves that sub-step to `#1005`.
- **Side effect of this check:** the read-only `bkit` calls appended 15 `engine-call` rows to this run's `status.jsonl`, and `check` rewrote the gitignored `.bkit/advisories.md`.

## Identified Gaps Log

None
