Verdict: PASS
Failures: 0
Fixable: false
Tasks: 4, 5, 6, 7, 8, 9, 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4

## Integration Gaps

0. How the four groups work together, with `origin/dev` merged in:

- **Exit 81 and both re-runs (TASK 5, TASK 8 and TASK 10):** the **Commands** contract re-runs the workflow's own landing line, which has no `--pr`. `landPr` then leaves `[skip ci]` off the roadmap commit when the branch holds a merge of `dev` that the remote branch lacks, so the pre-push hook has no token to refuse. A `--pr` re-run pushes the same merge through `mergeDevIntoPrBranch`. Both use the one check `holdsUnpushedDevMerge`. If the push waits again, the next re-run finds the merge still unpushed and behaves the same (read in the code, not run).
- **TASK 9 and TASK 10:** a `--pr` re-run stops with exit 17 when only the remote branch holds a commit. A re-run without `--pr` has no such check. That is the older, recorded case listed under open bugs, and TASK 10 does not change it.
- **Exits 17 and 18 and the workflow routes (TASK 6, TASK 7 and TASK 9):** exit 18 comes only after the landed commit and the document were found, and takes the landed route. Each exit 17 takes **Else** and prints `To repeat the landing:`, the prefix that **Else** names.
- **Other callers of `pushToDev` (TASK 4):** `LandLockWait` keeps code `EXIT.NO`, and only `landDirect` turns it into exit 81. The other four calls are unchanged.
- **The merge of `dev` (`456b7f525`):** it changed `junit.ts`, which the landing gate runs through. A gate now loads the repo's `.envrc` first, and exits 126 when that fails. `checkLanding` reports that as a failed gate (exit 1), not as a lock wait. The lock's status file still reaches `underTestsLock`, and the lock-wait tests pass on the merged code.
- **Generated copies:** the five installed copies and the snapshot of each workflow carry the new lines. Against `origin/dev`, `dist/` differs only in `land.js` and `branches.js`, the two changed engine sources, and the TASK 10 part matches its source by reading.

## Previously Attempted

- **Holistic attempts 1, 2 and 3** (`build-plan-verify-holistic-1-1.md` to `build-plan-verify-holistic-1-3.md`): `PASS` for the one, two and three groups that existed then. Group 4 was added afterwards from challenge round 3.
- **Group reports:** group 1 ended `PASS` in attempt 2 after one wrong test was corrected. Groups 2, 3 and 4 were `PASS` in attempt 1.
- **Remediation logs:** none exist.

## Notes

- **Tests run in this check:** each file ran on its own via `pnpm bkit:test:file`, after the merge of `dev`, and all pass: `branches-sync.test.ts` 120, `land.test.ts` 52, `close-squash.integration.test.ts` 27, `workflow-shape.test.ts` 465, `instructions.test.ts` 154, `instructions-coverage.test.ts` 38, `instructions-sources.test.ts` 28, `agent-text-ceiling.test.ts` 69 and `trackers.test.ts` 110.
- **Other checks run:** `pnpm bkit:text:ceiling check` (workflows 59205, ceiling file unchanged on this branch), the instruction store's check mode, `node dist/cli.js check`, `pnpm typecheck`, and `pnpm bkit:lint:file` on `land.ts`, `branches.ts` and their two test files all exit 0.
- **Not run:** `pnpm build`, `cli.ts upgrade` and `pnpm instructions:sync`, because they write files; `pnpm bkit:check:dist`, because it compiles; and the full gate suite. The last holistic gate (attempt 3, `PASS`) ran before the merge of `dev` and before TASK 10, so it covers neither.
- **Checked by reading only:**
  - TASK 10: the planned test uses a short stand-in with the same rule for a code file as the shipped pre-push hook. The shipped hook reads the token from the HEAD commit only, and was not run against this case.
  - TASK 9: a failed fetch of the branch, and a deleted remote branch.
  - TASK 7: when the fetch after this call's own direct push fails, the check reads the pushed commit instead of `origin/dev`.
- **Matrix and documentation:** all 14 `Derived Test Matrix` rows have their test in the named task and file, and both `Documentation Updates` rows are done.
- **Must be removed before landing, no gap:** `.husky/pre-push` still holds four lines that make pushes of this branch run `bkit:gate:min`. Commit `9a7981297` added them before the build, and no task covers them. The owner's decision `1147-cloud-branches-push-with-short-checks` allows them only until landing, and asks for the full tests on the owner's computer before the code reaches `dev`. Two rows in `docs/deferrals.jsonl` record it.
- **Open bugs, recorded and no gap:**
  - `land-pr-fetch-before-push-defeats-force-with-lease` (MEDIUM, `docs/failures.jsonl`): a call without `--pr` can overwrite a commit that only the remote PR branch holds. TASK 9 excludes this place by name.
  - `981-design-stop-between-challenge-out-of-goal-bkit-core-engine-commands-workflow-branches-ts-3454-41a10980` (MEDIUM, `docs/deferrals.jsonl`): a call with `--pr` does not check that the PR carries documents only, so following the advice of TASK 9's exit 17 can bring a code file to `dev`. No `DONE WHEN` asks for that check.
  - `land-pr-failed-fetch-then-push-overwrites-remote-commit` (LOW) and `lock-wait-tests-write-into-outer-lock-status-file` (LOW) in `docs/failures.jsonl`.
  - `981-roadmap-commit-keeps-skip-token-after-failed-fetch` (LOW), `981-remote-commit-check-untested-after-same-run-merge` (LOW) and the LOW rows on the printed repeat command in `docs/deferrals.jsonl`.
- **Unproven:** TASK 5 `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `prints the command to repeat when nothing landed, and not on exit 18` is `vacuous` in attempt 2 of group 1, because the code already existed when the test was corrected. Its first version was red in attempt 1. The owner answers it at the end of the build.
- **Decision records:** none accepts a gap, and all four show `approvedSensitive: null`.
  - `build-decision-1-1.md`: the manager's `Accept` of the plan review (`assumed: true`; assumed, not the owner's acceptance).
  - `build-decision-1-2.md`: the owner's `Fix now` for TASK 7, not assumed.
  - `build-decision-1-3.md` and `build-decision-1-4.md`: the manager's `Fix now` for TASK 9 and TASK 10, not assumed. Both titles name `branches.ts`, so they authorise those changes.
  - The plan's `Sensitive-file changes` list records the owner's approval of the other protected source files that the tasks changed.

## Identified Gaps Log

None
