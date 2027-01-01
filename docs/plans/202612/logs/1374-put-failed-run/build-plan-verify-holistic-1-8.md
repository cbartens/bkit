Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18, 19
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

9 of 9 groups in the plan (tasks 1 to 19).

## Integration Gaps

0. What was checked between the groups and against the merged `dev`:

- **Group 9 and group 7:** TASK 19 changes only the two calls that TASK 17 names as its exceptions, and how `resolvesInside` counts a missing answer. The settings of every other Git call stay as TASK 17 left them.
- **Group 7 and the merged `dev`:** the Git calls that `dev` brought into `status-holes.ts` go through the shared helper, so they get the setting of TASK 17. The other calls in `launch.ts` set `safe.bareRepository=explicit` themselves.
- **Groups 1 to 6 and group 8:** `workflows.ts` has not changed since attempt 7.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`, `-1-2.md`, `-1-4.md` and `-1-5.md` (all `PASS`): the last one covers groups 1 to 5.
- `build-plan-verify-holistic-1-3.md` (`CONCERNS`, 1 gap): no packed run on the final `dist/`.
- `build-plan-verify-holistic-1-6.md` (`CONCERNS`, 3 gaps): one of them was the packed run again. All three were closed.
- `build-plan-verify-holistic-1-7.md` (`PASS`): groups 1 to 8, before the merge of `dev` and before group 9.

## Notes

- **Result:** the code, the tests and the documents meet the plan. The one gap is a missing check: the packed run has not been repeated since `dist/` changed. It is the same kind of gap as in attempts 3 and 6.
- **What changed since attempt 7, outside the logs and the plan:** the merge of `dev` (f9a062e83) and TASK 19. The merge had one conflict among the engine sources, in the imports of `lib.ts`, where both sides are kept. `launch.ts` was taken from `dev`.
- **TASK 19:** satisfied. The three sources add 3 net lines (limit 14), its four planned tests pass, the existing tests it names pass, and the diff removes no line from a test file.
- **TASK 19, one answer that differs from `dev`:** when a log folder is a Git folder without a work tree of its own, `resolvesInside` gets no answer from Git and now refuses. By reading, `dev` accepts that case. The plan asks for this ("a missing answer from Git counts as outside the checkout"), so it is no gap.
- **TASK 17:** satisfied with the two exceptions its `DONE WHEN` now names.
- **TASK 8:** its `DONE WHEN` is met and all its tests pass. One of them has no recorded red. That question is open with the owner in `build-decision-1-2.md` and is routed separately, so it is not logged here.
- **TASKS 3, 4, 5, 6 and 12:** satisfied under the rules that later tasks put in their place (TASKS 8, 12 and 15).
- **TASK 2:** its own packed run is on record. The missing repeat is counted once, under TASK 11.
- **Tests run in this step:** 17 test files in full, 2265 passed, 0 failed. They hold every planned test of the plan.
  - `workflows.test.ts`, `local-dev.test.ts`, `status.test.ts`, `repo.test.ts`, `steps.test.ts` and `time-split.test.ts`: 841 passed.
  - `branches.test.ts`, `launch.integration.test.ts`, `launch.test.ts`, `lib.test.ts`, `cloud-env.test.ts`, `status-holes.test.ts`, `completeness.test.ts`, `package-roots.test.ts`, `telemetry.test.ts`, `instructions.test.ts` and `trackers.test.ts`: 1424 passed.
- **Other checks:**
  - `tsc --noEmit` and `tsc -p tsconfig.test.json --noEmit` exit 0.
  - `node dist/cli.js check` exits 0.
  - `pnpm bkit:text:ceiling check` is ok (workflows 59120).
  - `pnpm bkit:graph:check` matches a rebuild at 2ce08d482.
  - `pnpm bkit:lint:prose` has 0 errors and 3 warnings.
- **One case run with the committed `dist/cli.js` in a throwaway repo:** `workflows start`, `fail`, `handover` twice and `input` for debug all exit 0. The status log holds one `failure-handover` row, and the input file holds the dated heading, the fixed line and the handover. This ran from the worktree, so it does not replace the packed run.
- **Not run here:** a build, a pack or an install, the whole-build gate and code lint. The `dist/` changes since attempt 7 were compared with the sources by reading. The last whole-build gate and test run on record are older than the merge and group 9.
- **Removed names and rows:** the five functions that TASK 8 deletes are named nowhere in `.bkit/core/` or `dist/`, and the three deferral rows the plan names are gone.
- **Decision record for group 9:** `build-decision-1-3.md` was answered by the manager (A, two settings), and TASK 19 does what it says.
- **Word limit:** the `workflows` ceiling is 59120, 20 above `dev`, with a changed `reason` that names the owner decisions. This is the raise accepted in `build-decision-1-1.md` (Q1), so no gap.
- **Sensitive files:** each of the five workflow sources changes only the accepted sentence, and each installed copy changes one line.
- **Known limits, no gaps:** nine findings of this build are in `docs/deferrals.jsonl`. They were read, not judged again.

## Identified Gaps Log

TASK 11: `dist/` — `DONE WHEN` wants one packed run that passes on the final `dist/`, and none is on record for the present one. The last recorded run (`build-plan-gaps-remediate-holistic-1-6-log.md`) packed ecfc8d203. The merge of `dev` (f9a062e83) and TASK 19 (7fe6c2d6f) changed four files in `dist/` since: `checks/status-holes.js`, `commands/launch.js`, `commands/lib.js` and `install/cloud-env.js`. `install` and `upgrade` use the last one, and every command uses `lib.js`. No log names a later packed run, and the newest tarball of this build in the scratch folder is the one from ecfc8d203. Needed after the last change to `dist/`: run `npm pack --ignore-scripts`, install the tarball in an empty folder outside the repo, run `bkit install`, `bkit upgrade`, `bkit check` and there a failed build with `bkit workflows handover` and `bkit workflows input`, and record the result with the commit it was packed from. No code change is expected — Fixable: true
