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

0. What was checked between the groups, and with the code of #1004 merged up to `936d9fc1b`:

- **Merge result:** in `fids.ts` the two sets of changes touch different functions. In `workflows.ts` the merge keeps the new `month` lookup, the advisory line and the `devRef` import, and drops the `explicitRefSpans` import, which #1004 removed. `dist/commands/workflow/workflows.js` had a merge conflict, and its result matches the source.
- **Feature id:** #1004 now passes the feature id it read from the prompt (`named`) to `resolveWorkflowFid`. The month and the design are looked up after that call with the id it returns, so both use the same id.
- **Fetch first:** `workflows start` still fetches `origin/dev` before the new branch lookup of #1004, the month and the design, unless `--no-fetch` is passed.
- **One ref:** the design, the linked files and the month on the ref all come from `devRef` (`origin/dev`, else `dev`).
- **One lookup:** `fids design` and a plan `workflows start` both call `resolvePlanInputs`, so the order of Task 3 reaches both.
- **Advisory line:** the line of Task 2 still shows only when `inputs.parent` is null.
- **Output contract:** `month`, `parentFid`, `parentMonth`, `parentPath`, `parentPromoted` and `advisories` keep their names, and Step 1 of `bkit-plan.md` still emits each `advisories` line.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (attempt 1): `PASS`, 0 gaps, group 1 only.
- `build-plan-verify-holistic-1-2.md` (attempt 2): `PASS`, 0 gaps, both groups, before the merge of `936d9fc1b`.
- `build-plan-verify-1-1.md` and `build-plan-verify-2-1.md`: `PASS`, 0 gaps each.
- There is no gap remediation log, because no attempt found a gap.

## Notes

- **What was judged:** only the changes of #1009. The diff file is cut from `936d9fc1b`, so it holds nothing else. Everything up to that commit belongs to #1004 and was not reviewed. It was read only where the changes of #1009 meet it.
- **TASK 1:** satisfied. `devRef` picks the ref and `loggedOnDev` uses it. Disk and ref share one pick rule (`pickDesign`, `highestName`). `resolvePlanInputs` exits `7` only when the disk and the ref both miss. Each path reaches `git` as one argv entry.
- **TASK 2:** satisfied. Its `DONE WHEN` says that `.bkit/core/.bkit/workflows.md` needs no change; Task 3 later plans the one change that file has.
- **TASK 3:** satisfied. `designDoc` looks for a finished design on disk, then on the ref, then for a draft on disk, then on the ref. `startFromPrompt` takes the newest month folder on the ref only when the disk has none.
- **Derived Test Matrix:** each of the 7 rows has its test in a task, and each test exists and passes.
- **Fixture word:** `ba42aa0a5` changes `workflow-completed` to `workflow-done` in `workflows start for plan takes the design from origin/dev when local dev is behind`. The commit changes no assertion, so it is no gap.
- **Tests run here, on the merged code:** `fids.test.ts` (218), `plan-versions.test.ts` (3), `cli-doc.test.ts` (7) and `workflows.test.ts` (529) passed.
- **Checks run here:** typecheck passed. Lint on the three source files and two test files reported nothing. `cli.ts check` exited 0 with `0 write(s) would occur`. `bkit:text:ceiling check` passed, with `bkit-text-ceiling.json` unchanged by #1009.
- **Not run here:** the whole-build gate and the full test suite, as instructed.
- **Checked by reading only:** `dist/` matches the sources in the diff. It was not rebuilt, because this step does not build. The stop with exit `13` for an adopted branch older than the design has no planned test.
- **`.husky/pre-push`:** the branch name in one line differs from `936d9fc1b`, from commit `6421f58fb`. No task made this change. `build-input-1.md` quotes the manager: the lines are on the branch on purpose, and the manager removes them before the code lands. It is no gap of the plan, but it must be gone before landing.
- **Known limits, recorded in `docs/deferrals.jsonl` as `LOW`:** neither breaks a `DONE WHEN`.
  - A plan whose design is only in unpushed local `dev` still stops at Step 2 with exit `13`. The row says that #1009 did not cause it.
  - A plan without an issue that reuses the name of a finished plan lands in the old month folder when local `dev` is behind. This follows from the month lookup of Task 3. The merged code still has it, because `freeFid` reads the disk only.
- **Test-first audits:** both groups have `Enforced: true`, 0 gaps and 0 unproven. Taken over: the plan start test named above, from Task 1 by Task 3, as the plan asks.
- **Plan approval:** `build-decision-1-1.md` holds the plan question, asked before group 2 was added. It settles no gap here.
- **Behaviour to know:** the month folder on the ref is found by its `logs/{FID}/status.jsonl`. A log folder on the ref without that file gives the current month. This was read in the code, not tested.

## Identified Gaps Log

None
