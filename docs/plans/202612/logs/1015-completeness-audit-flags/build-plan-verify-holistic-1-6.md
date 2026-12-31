Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 7, 9, 10, 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

`Holistic`

## Groups Verified

5 of 5

## Integration Gaps

0.

- **Merge of `dev` into the checker:** `dev` retired the ship step `ship-switch-to-dev` in `status-holes.ts` and its test. The merge had no hand-resolved part in the engine or the two docs, and both sets of changes are there.
- **Recorded runs after the merge:** the compiled checkers of attempt 5 (`0eea419aa`), `dev` (`d86e2acd8`) and `HEAD` ran on every recorded run, against today's workflow text.
  - All 192 build runs give the same verdict object as at attempt 5, and so do all design, plan and debug runs.
  - All 35 ship runs give the same verdict object as `dev`. The 14 that differ from attempt 5 come from `dev`'s ship change.
  - `dev` names 1,146 calls without a noun in build runs; `HEAD` names none.
- **Merge and the run lookup:** since attempt 5 only the comment above `resolveActiveRun` changed in `lib.ts`. The new comment matches the code.
- **Lookup and journal together:** in throwaway repositories on the built `HEAD`, a call in a `feat/{FID}` worktree wrote one row in that run's log. The same call in the main checkout wrote none. Nine lookups over branch, lock, changed log, diverged trunks and a bad branch suffix gave the planned run or none.
- **`bkit plans prune`, new from `dev`:** it keeps `status.jsonl`, so it cannot remove the three November logs that the Task 2 test reads.
- **Build workflow text:** `dev` changed no `"{BKIT}"` call in `bkit-build.md`, so the contract of Steps 8, 9 and 10 is the same.
- **Other callers of `resolveActiveRun`:** `junit.ts`, `status.ts`, `step-base.ts` and `tests-changed.ts` pass their tests on the merged code.
- **Module boundary:** `lib-boundaries.test.ts` passes.

## Previously Attempted

- **Holistic attempts 1 to 5** (`build-plan-verify-holistic-1-1.md` to `-1-5.md`): all `PASS`. Reviews after attempts 1 to 4 added Task 5, Tasks 7 and 9, Task 10 and Task 11. This attempt follows the merge of `dev` and the comment fix.
- **Group rounds:** Group 1 `CONCERNS`, then `PASS` after one repair. Groups 2 to 5 `PASS` in their first round.

## Notes

- **What was judged:** the feature's own changes against `d86e2acd8`, at `219aab8f3`. The short push checks commit is reverted, so `.husky/pre-push` equals `dev`.
- **Planned tests:** all 25 `TEST FIRST` tests exist under their planned names, and the 25 `Derived Test Matrix` rows each name one task. The two regression guards of Task 5 exist too. None of the three test files holds a skipped test.
- **Tests run on the merged code:** 211 pass in `lib.test.ts`, `status-holes.test.ts`, `completeness.test.ts` and `lib-boundaries.test.ts`. Another 1,086 pass in the tests of the other callers, the run log modules and the workflow shape.
- **Holistic gate 5 was `FAIL`:** it named two tests of `husky-pre-push.integration.test.ts` and the `format` and `types` stages (exit 3). On the merged code that test file passes in full (156 tests), and `format:check` and `typecheck` exit 0. The cause of the earlier failures was not looked into.
- **Static checks run in a scratch clone at `HEAD`:** `bkit-check-dist --ref=HEAD`, `typecheck`, `lint`, `format:check`, `format:tables:check`, `bkit:lint:prose`, the text ceiling check and `bkit:graph:check` exit 0.
- **Not run:** the full suite, the integration suite and the holistic gate, which the workflow runs itself.
- **Task 2:** each of the three November logs gained one `workflow-failed` row at `2026-12-29T23:11:37Z`, later than the row before it.
- **Task 9:** its `DONE WHEN` names one nearest merge base, which Task 10 replaced on purpose. Its outcome holds and its test passes.
- **Existing tests:** the feature changes two existing lines in `status-holes.test.ts`, the literal count and `replay()`. The plan names the `replay()` change, and the literal count follows from the planned flag-value rule.
- **Limits of Task 11, not gaps:** a call in the main checkout can still reach another worktree's run in four cases, and a deleted but locked worktree folder can hide a run. The row `main-checkout-calls-journaled-into-a-worktree-run-when-only-or-adopted` in `docs/failures.jsonl` lists all five. `DONE WHEN` covers none of them.
- **Limits of `changedLogs`, not gaps:** three rare Git states and quoted file names have two `LOW` rows in `docs/deferrals.jsonl`. A third row holds the low points on the skipped-verify rule.
- **Recorded run 915, without its stored verdict:** `completeness check` exits 0 and reports no `build-group-gate` or `build-plan-verify` hole. It stays `HOLEY` for other steps, judged against today's workflow text.
- **This run can still close `HOLEY`:** on a copy of its log the checker names `branches sync` (Step 3), `tests plan-check` (Step 4) and `branches anchor-read` (Step 5), and nothing else. These steps ran before the new code existed. The old lookup is the likely cause, not a proven one.
- **Sensitive files:** `status-holes.ts` and `lib.ts` with their built copies are the only protected files the feature changes. The owner approved them in decision `1147-sensitive-file-list-approved` and in `build-decision-1-1.md` (`Q21 A`).
- **Left out on purpose:** the former tasks 6 and 8 are in `Out of Scope`, with rows in `docs/deferrals.jsonl`.
- **Old count in the plan:** the advisory `Test Synchronization` box says 16 new unit cases; the plan now has 25. It gates nothing.
- **Journal:** every `bkit` command ran in the scratch clone or in throwaway repositories, so none added a row to this run's `status.jsonl`. Scratch files are left in `tmp/w1015/v6-*`, which Git ignores.

## Identified Gaps Log

None
