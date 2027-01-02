Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 verified, 4 in the plan.

## Integration Gaps

0. What was checked between the groups:

- **Fetch before the lookups:** Task 5 retries the `fetchDev` call of Task 4 once. Both tries run before the FID lookup, the month lookup of Task 3 and the design lookup of Tasks 1 and 3, so all three read the refreshed `origin/dev`.
- **Failed fetch and the advisory line:** the `could not be fetched` line of Task 5 sits inside the `inputs.parent === null` block of Task 2. It can only follow the no-design line, and it stays away when a design is found on disk or on the old ref.
- **Empty folder and the month lookup:** Task 3 reads the month from the ref only when `monthBuckets` finds no log folder on disk. Task 6 removes the empty folder of a failed start, so the next start reaches that lookup again.
- **Failure Path after a failed start:** it does not bring the folder back. Step 1 then holds no `logDir`, so `bkit-plan.md` drops `--error-file` and `--stderr-file`, and `workflows fail` itself makes no log folder. This was read in the code and the workflow, not run.
- **Exit 80:** the call keeps its lock, if it has one, and its folder, as before. A re-run in the same session fetches again only when the earlier fetch failed.
- **One ref and one lookup:** the design, the linked files and the month on the ref all come from `devRef` (`origin/dev`, else `dev`). `fids design` and a plan `workflows start` both call `resolvePlanInputs`.
- **Output contract:** `month`, `parentFid`, `parentMonth`, `parentPath`, `parentPromoted` and `advisories` keep their names, and Step 1 of `bkit-plan.md` still emits each `advisories` line.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` to `build-plan-verify-holistic-1-4.md` (attempts 1 to 4): `PASS`, 0 gaps each. Attempt 4 covered groups 1 to 3. Group 4 was added later, from build challenge round 2.
- `build-plan-verify-1-1.md`, `build-plan-verify-2-1.md`, `build-plan-verify-3-1.md` and `build-plan-verify-4-1.md`: `PASS`, 0 gaps each.
- There is no gap remediation log, because no attempt found a gap.

## Notes

- **What was judged:** only what #1009 added after `936d9fc1b`. Everything up to that commit belongs to #1004 and was not reviewed. It was read only where the changes of #1009 meet it.
- **TASK 1:** satisfied. `devRef` picks the ref and `loggedOnDev` uses it. Disk and ref share one pick rule (`pickDesign`, `highestName`). `resolvePlanInputs` exits `7` only when the disk and the ref both miss. Each path reaches `git` as one argv entry.
- **TASK 2:** satisfied. Its `DONE WHEN` says that `.bkit/core/.bkit/workflows.md` needs no change; Task 3 later plans the one change that file has.
- **TASK 3:** satisfied. `designDoc` looks for a finished design on disk, then on the ref, then for a draft on disk, then on the ref. `startFromPrompt` takes the newest month folder on the ref only when the disk has none.
- **TASK 4:** satisfied. `startFromPrompt` fetches with `fetchDev`, whose refspec writes `origin/dev` whatever the clone's own fetch refspec covers.
- **TASK 5:** satisfied. A failed fetch is tried exactly once more with no wait, and `state.fetched` is saved only after a fetch that worked. The tests check the number of tries, the re-run in the same session, and the exact `advisories` list with `--no-fetch` and with a working fetch.
- **TASK 6:** satisfied. `removeEmptyLogDir` is called only in the `catch` of `start`, after the lock is released. It removes the feature's log folder only when that folder has no entry, and never the month folder above it.
- **Derived Test Matrix:** each of the 12 rows has its test in a task, and each test exists and passes.
- **Tests run here:** `fids.test.ts` (218), `plan-versions.test.ts` (3), `cli-doc.test.ts` (7), `workflows.test.ts` (533, the start tests of all five workflows included) and `workflows.integration.test.ts` (25) passed on the first run.
- **Checks run here:** typecheck of the source and of the tests passed. Lint on the three source files and two test files exited 0. `cli.ts check` exited 0 with `0 write(s) would occur`; it also rewrote the gitignored `.bkit/advisories.md`. `bkit:text:ceiling check` passed, with `bkit-text-ceiling.json` unchanged by #1009.
- **Not run here:** the whole-build gate and the full test suite. The last whole-build gate on record (`build-holistic-gate-1-4.md`) ran before group 4.
- **Checked by reading only:** `dist/` matches the sources in the diff. It was not rebuilt, because this step does not build. The stop with exit `13` for an adopted branch older than the design has no planned test.
- **Test-first audits:** all four groups have `Enforced: true`, 0 gaps and 0 unproven. Taken over: `workflows start for plan takes the design from origin/dev when local dev is behind`, from Task 1 by Task 3, then by Task 4. Task 3 kept every earlier assertion, and Task 4 changed only a fixture row.
- **Decision records:** `build-decision-1-1.md` Q1 is `Accept` by the manager (assumed, not the owner's acceptance), given before groups 2 to 4 were added. `build-decision-1-2.md` Q1 and Q2 are `Fix now` by the manager, and Tasks 5 and 6 carry them out. Neither record settles a gap here. The plan's `Breaking Changes confirmed` box is still unticked; it gates no task.
- **`.husky/pre-push`:** one trial line names this branch, from commit `6421f58fb`. The manager approved it, so it is no gap. Earlier reports quote the manager that it is removed before landing.
- **Small wording point, no gap:** `.bkit/core/.bkit/workflows.md` § `bkit workflows start` says that `start-state.json` keeps "the fetch" for one session. Since Task 5 that holds only for a fetch that worked. No `DONE WHEN` asks for a change there, and decision 1-2 limits the change to `workflows.ts`, its test and `dist/`.
- **Known limits, none breaks a `DONE WHEN`:**
  - When both tries fail but the later fetch of the worktree setup works, the plan still starts in the current month without the design. The new line then warns about it, as Task 5 asks.
  - A start that ends with `route: stop` and exit 0 after it took the lock (ship refusing `dev` or `main`) leaves its empty folder. Task 6 limits the removal to a start that failed. This was read in the code, not run.
  - The month folder on the ref is found by its `logs/{FID}/status.jsonl`. A log folder on the ref without that file gives the current month. This was read in the code, not run.
  - Open `LOW` rows of #1009 in `docs/deferrals.jsonl`: a design only in unpushed local `dev`, an issue-less plan that reuses a finished name, and a draft file name with shell characters.
  - Open `LOW` rows in `docs/failures.jsonl`: `challenge.ts` and `repo.ts` fetch `dev` without a refspec, and a tag named `origin/dev` hides the remote branch.

## Identified Gaps Log

None
