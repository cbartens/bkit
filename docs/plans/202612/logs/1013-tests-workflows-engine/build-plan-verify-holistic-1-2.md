Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2. The plan has two task groups: Tasks 1 to 4, and the fix task from challenge round 1 (Task 5).

## Integration Gaps

0.

- **Task 5 on Task 2:** Task 5 changes one branch of the `loopProgress` code from Task 2. With the same failing names and no gate, the counts now decide. The other Task 2 results stay: a fixed test reads `closing`, a cut list and an unnamed failure read `unknown`, and the gated rounds are unchanged.
- **Task 1 into Task 5:** in a scratch repository, `steps finish` copied the count of a second test round from its `test-run` row. `counters progress` then read `3 → 1` as `closing`, and `loops next --loop=tests` printed `next: fix`. Before Task 5 the challenge saw `pause` there.
- **Engine and workflows:** each of the four test-step finishes in `bkit-build.md` and `bkit-debug.md` names the step, group and attempt that its `tests run` call records.
- **Engine and readers:** `loops next`, `counters progress` and `decisions counts` read the same `loopProgress` output keys as before.
- **Docs after Task 5:** the **Loop question** text in `.bkit/core/.bkit/workflows.md`, its copy in `.bkit/workflows.md` and the `counters.test.ts` row in `docs/testing.md` state the rule the code follows.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `PASS`, for Tasks 1 to 4, before Group 2 existed.
- `build-plan-verify-1-1.md`: `CONCERNS`, one gap in Task 2, closed by `build-plan-gaps-remediate-1-1-log.md`. `build-plan-verify-1-2.md`: `PASS`.
- `build-plan-verify-2-1.md`: `PASS`, for Task 5.

## Notes

- **Result:** All five tasks are satisfied, and every `Derived Test Matrix` row has a passing test.
- **Tests named by the tasks, run here one file at a time, all exit 0 on the first run:** `steps.test.ts` 367, `review.integration.test.ts` 59, `gate-rerun.integration.test.ts` 10, `counters.test.ts` 140, `loops.test.ts` 35, `decisions.test.ts` 368, `workflow-shape.test.ts` 464, `verdict-vocabulary.test.ts` 42, `debug-ci-evidence.integration.test.ts` 12, `instructions.test.ts` 154.
- **Other related tests, all exit 0:** `trackers.test.ts` (render snapshots) 110, `status-holes.test.ts` 106, `agent-text-ceiling.test.ts` 69, `ledger-integrity.test.ts` 31, `progress.integration.test.ts` 13, `dogfood-noop.test.ts` 2, `version-hashes.test.ts` 1.
- **Checks, all exit 0:** text ceiling, instructions and `cli.md` drift, `tsc --noEmit`, table format, prose, and the graph check at `539da6a1b`. `prettier` passed on the changed TypeScript and Markdown sources, and `oxlint` on `steps.ts`, `counters.ts` and their tests.
- **`node dist/cli.js check`:** exit 0 with 0 writes, in a scratch clone whose remote default branch is `main`. A first clone exited 1 with 6 writes, and so did a checkout of `dev` made from it. Their remote default was the feature branch, and the guardrail hooks carry that branch name. That is a fault of the clone, not of the change.
- **Not run here:** `pnpm build`, `node dist/cli.js upgrade`, `pnpm bkit:gate:static`, `pnpm bkit:check:dist` and the test type check, because this run allows no build and the full gate runs next. The logs of Groups 1 and 2 list a build and an upgrade as run. Only Group 1's log lists `bkit:gate:static`, and it is older than the merge with `dev`. The `dist/` diffs of `steps.js` and `counters.js` were read and match their sources.
- **Gate evidence:** the holistic gate of attempt 1 passed with 0 failures, before Group 2. No gate has run on Group 2's code yet.
- **Fresh-consumer check, repeated with the built CLI:** `--verdict`, `--scope`, `--field=scope=...` and `--failures` were each refused with exit 2. The call without them wrote one `step-done` row (`build-run-tests`, attempt 1, `PASS`, scope `unit`, failures 0). The scratch repository had no commit, so `--parent-sha` was passed by hand.
- **Workflow length against `dev`:** `bkit-build.md` went from 1615 to 1613 lines and lost 46 words. `bkit-debug.md` stayed at 1071 lines and lost 13 words.
- **Decision rows:** the queries print `SUPERSEDED` for `912-loop-trend-compares-same-scope-rounds`, and `ACTIVE` with the exception for `912-unknown-count-is-an-unknown-trend`.
- **Sensitive files:** `build-decision-1-1.md` records the owner's `Accept`, not assumed, and decision `1206-builds-may-add-fix-tasks-within-limits` covers Task 5's edits. The ceiling change is a decrease (59205 to 59144) with no `reason` change.
- **Trial branch lines:** the four added lines in `.husky/pre-push` are not in the plan's list of sensitive files. Commit `849e399ee` says that the owner approved them (Q18 A, 29 December 2026) and that they are reverted before landing. `docs/decisions.jsonl` has no row for that approval, so this check relies on the commit message. The lines are still on the branch.
- **Test-first audits (`build-tests-green-1-2.md`, `build-tests-green-2-1.md`):** both `Enforced: true`, 0 gaps and 0 unproven, with no taken-over, updated or already-landed tests.
- **Small leftovers, not gaps:**
  - The "cut at 100 names" sentence is still wrong for a last round that names no test. It is `LOW`, and open in `docs/failures.jsonl` and `docs/deferrals.jsonl`.
  - Decision `1013-loop-progress-compares-previous-round-failed-tests` describes the count fallback for unchanged names only for gated loops. Since Task 5 it also applies without a gate.
  - Three comments in `verdict-vocabulary.test.ts` still say that build derives `TEST_VERDICT` or `GATE_VERDICT` from an exit code. The plan does not change that file.
- **Left as planned:** `bkit-debug.md` Step 3 still holds `TEST_SCOPE` and `TEST_FAILURES`, which nothing reads. The plan leaves that sub-step to `#1005`.

## Identified Gaps Log

None

