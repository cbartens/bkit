Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 verified, 2 in the plan.

## Integration Gaps

0. What was checked between the groups:

- **One ref:** Task 3 takes the month from `devRef`, the helper that Task 1 added. The design, the linked files and the month all come from `origin/dev`, else `dev`.
- **One lookup:** `fids design` and a plan `workflows start` both call `resolvePlanInputs`, so the new order of Task 3 reaches both.
- **Advisory line:** the line of Task 2 depends on `inputs.parent` being null. Task 3 changes which design wins, not when there is none, so the line still shows only without a design.
- **Fetch first:** `workflows start` fetches `origin/dev` before it reads the month and the design, unless `--no-fetch` is passed.
- **Lock and month:** the lock goes into the month folder found on the ref. A later call therefore finds that folder on disk, and `resolveMonth` returns the same month.
- **Output contract:** `month`, `parentFid`, `parentMonth`, `parentPath`, `parentPromoted` and `advisories` keep the names that Step 1 of `bkit-plan.md` reads.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (attempt 1): `PASS`, 0 gaps. It covered group 1 only, because the manager added group 2 later.
- `build-plan-verify-1-1.md` and `build-plan-verify-2-1.md`: `PASS`, 0 gaps each.

## Notes

- **What was judged:** only the changes of #1009. The diff file is cut from `c8c819a52`, so it holds nothing else. Everything between `origin/dev` and `c8c819a52` belongs to #1004 and was not reviewed.
- **TASK 1:** satisfied. `devRef` picks the ref and `loggedOnDev` uses it. Disk and ref share one pick rule (`pickDesign`, `highestName`). `resolvePlanInputs` exits `7` only when the disk and the ref both miss.
- **TASK 2:** satisfied. `startFromPrompt` advises the planned line only when `inputs.parent` is null. Its `DONE WHEN` says that `.bkit/core/.bkit/workflows.md` needs no change; Task 3 later plans the one change that file has.
- **TASK 3:** satisfied. `designDoc` looks for a finished design on disk, then on the ref, then for a draft on disk, then on the ref. `startFromPrompt` takes the newest month folder on the ref only when the disk has none.
- **Derived Test Matrix:** each of the 7 rows has its test in a task, and each test exists and passes.
- **Tests run here:** `fids.test.ts` (218), `plan-versions.test.ts` (3) and `cli-doc.test.ts` (7) passed. `workflows.test.ts` passed (500).
- **Checks run here:** `cli.ts check` exited 0 with `0 write(s) would occur`. `bkit:text:ceiling check` passed, with `bkit-text-ceiling.json` unchanged.
- **Not run here:** the whole-build gate, the full test suite and a challenge, which the manager holds until new code of #1004 is merged. Typecheck and lint were not run either.
- **Checked by reading only:** `dist/` matches the sources in the diff. It was not rebuilt, because this step does not build. The stop with exit `13` for an adopted branch older than the design was read in the code; no planned test covers it.
- **Unchanged as planned:** the workflow and prompt files, the installed `bkit-plan` copies and snapshots, and `.bkit/instructions.md`. The plan has no `Documentation Updates` table; the docs that its tasks name are updated.
- **`.husky/pre-push`:** the one-line change in `6421f58fb` is still on the branch. No task made it. `build-input-1.md` quotes the manager: it is on the branch on purpose, and the manager removes it before the code lands. It is no gap of the plan, but it must be gone before landing.
- **Test-first audits:** both groups have `Enforced: true`, 0 gaps and 0 unproven. Taken over: `workflows start for plan takes the design from origin/dev when local dev is behind`, from Task 1 by Task 3. The rewrite keeps every earlier assertion.
- **Plan approval:** `build-decision-1-1.md` holds the plan question, asked before group 2 was added. It settles no gap here.
- **Behaviour to know:** the month folder on the ref is found by its `logs/{FID}/status.jsonl`, through the function that Task 3 names. A log folder on the ref without that file gives the current month, and the next start after local `dev` catches up would then see two folders and exit `7`. The workflows commit `status.jsonl` with each step, so an ordinary design run does not leave this state. This was read in the code, not tested.

## Identified Gaps Log

None
