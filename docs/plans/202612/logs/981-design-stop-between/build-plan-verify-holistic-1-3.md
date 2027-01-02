Verdict: PASS
Failures: 0
Fixable: false
Tasks: 4, 5, 6, 7, 8, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3

## Integration Gaps

0. How the three groups work together:

- **Exit 17 and the workflow routes (TASK 6, TASK 7 and TASK 9):** the new stops with exit 17 match no landed route, so both workflows take **Else** and **Failure Path**. Each stop prints its reason and then `To repeat the landing:`, the prefix that **Else** names.
- **Failure Path after the exit 17 of TASK 9:** the handover push does not overwrite the other person's commit. `pushBranch` in mode `abort` refuses to push while the PR is open, and TASK 9 stops with the PR open. Checked by reading.
- **Exit 81 and its re-run (TASK 5, TASK 8 and TASK 9):** a `--pr` re-run pushes the merge of `dev` that the first run left local, when the remote branch is an ancestor of the local one. Otherwise it stops with exit 17 and the remote commit stays. One test covers each case.
- **Exit 18 and the landed route (TASK 6 and TASK 7):** `landVerb` returns 18 only after it found the landed commit and the document. The workflows and `.bkit/workflows.md` describe exit 18 the same way.
- **Other callers of `pushToDev` (TASK 4):** `LandLockWait` keeps code `EXIT.NO`, and only `landDirect` turns it into exit 81. The other four calls are unchanged.
- **Generated copies:** the five installed copies and the snapshot of each workflow carry the new lines. The `dist/` diff matches the source diff by reading, group 3 included.

## Previously Attempted

- **Holistic attempt 1** (`build-plan-verify-holistic-1-1.md`): `PASS` for group 1 only.
- **Holistic attempt 2** (`build-plan-verify-holistic-1-2.md`): `PASS` for groups 1 and 2. Group 3 was added afterwards from challenge round 2.
- **Group reports:** group 1 ended `PASS` in attempt 2 after one wrong test was corrected. Groups 2 and 3 were `PASS` in attempt 1.
- **Remediation logs:** none exist.

## Notes

- **Tests run in this check:** each file ran on its own via `pnpm bkit:test:file`, and all pass: `land.test.ts` 52, `branches-sync.test.ts` 119, `close-squash.integration.test.ts` 27, `workflow-shape.test.ts` 465, `instructions.test.ts` 154, `instructions-coverage.test.ts` 38, `instructions-sources.test.ts` 28, `agent-text-ceiling.test.ts` 69 and `trackers.test.ts` 110.
- **Other checks run:** `pnpm bkit:text:ceiling check` passes (workflows 59205, ceiling file unchanged on this branch). The instruction store's check mode and `node dist/cli.js check` exit 0. `pnpm typecheck`, and `pnpm bkit:lint:file` on `land.ts`, `branches.ts` and their two test files, exit 0.
- **Not run:** `pnpm build`, `cli.ts upgrade` and `pnpm instructions:sync`, because they write files; `pnpm bkit:check:dist`, because it compiles; and the full gate suite. The last holistic gate ran before group 3 was built, so it does not cover TASK 9.
- **Checked by reading only:**
  - TASK 9: a failed fetch of the branch, and a deleted remote branch. The execution log records trials from before and after the change with the same results; this check did not repeat them.
  - TASK 7: when the fetch after this call's own direct push fails, the check reads the pushed commit instead of `origin/dev`. This keeps exit 0 for that case, as TASK 5 requires.
- **Matrix and documentation:** all 13 `Derived Test Matrix` rows have their test in the named task, and both `Documentation Updates` rows are done.
- **Allowed additions, no gap:** the manager of the run allowed the exit 17 sentence in `.bkit/core/.bkit/workflows.md` with its generated copies, and the extra test `a --pr run with nothing to push does not push the PR branch`. The sentence matches the code, and the test passes.
- **Must be removed before landing, no gap:** `.husky/pre-push` holds four lines that make pushes of this branch run `bkit:gate:min`. The owner's decision `1147-cloud-branches-push-with-short-checks` allows them until landing, and the manager removes them. Two rows in `docs/deferrals.jsonl` record it.
- **Open bugs in `docs/failures.jsonl`, no gap:**
  - `land-pr-fetch-before-push-defeats-force-with-lease` (MEDIUM): a call without `--pr` can still overwrite a commit that only the remote PR branch holds. TASK 9 excludes this place by name. After the exit 17 of TASK 9 the printed command keeps `--pr`, but running the workflow's own landing line, which has no `--pr`, takes the unprotected path.
  - `land-pr-failed-fetch-then-push-overwrites-remote-commit` (LOW): the same loss when the branch fetch fails and the push succeeds.
  - `lock-wait-tests-write-into-outer-lock-status-file` (LOW): affects recorded test times, not pass or fail.
- **Recorded, no gap:** the LOW findings on the printed repeat command, among them the lock token that the failure scrub misses, are open in `docs/deferrals.jsonl`.
- **Unproven:** TASK 5 `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `prints the command to repeat when nothing landed, and not on exit 18` is `vacuous` in attempt 2 of group 1, because the code already existed when the test was corrected. The owner answers it at the end of the build.
- **Decision records:** none accepts a gap, and all three show `approvedSensitive: null`.
  - `build-decision-1-1.md`: the manager's `Accept` of the plan review (`assumed: true`; assumed, not the owner's acceptance).
  - `build-decision-1-2.md`: the owner's `Fix now` for TASK 7, not assumed.
  - `build-decision-1-3.md`: the manager's `Fix now` for TASK 9, not assumed. Its title names `branches.ts`, so it authorises that change.
  - The plan's `Sensitive-file changes` list records the owner's approval of the other protected source files that the tasks changed.

## Identified Gaps Log

None
