Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 verified, 3 in the plan.

## Integration Gaps

0. What was checked between the groups:

- **Fetch before the lookups:** Task 4 makes `workflows start` fetch with `fetchDev` (`workflows.ts` line 873), which writes `origin/dev` whatever the clone's fetch refspec covers. It runs before the month lookup of Task 3 (line 1203) and the design lookup of Tasks 1 and 3 (line 1233), so both read the refreshed ref. `--no-fetch`, the one fetch per session and the log line of a failed fetch are unchanged.
- **One ref:** the design, the linked files and the month on the ref all come from `devRef` (`origin/dev`, else `dev`), the same ref that `fetchDev` writes.
- **One lookup:** `fids design` and a plan `workflows start` both call `resolvePlanInputs`, so the order of Task 3 reaches both.
- **Advisory line:** the line of Task 2 shows only when `inputs.parent` is null. The new test of Task 4 also checks that it stays away when the design is found in a clone with a narrow refspec.
- **Month in later steps:** the lock folder is made in the month that the start chose, so a repeated start finds that month on disk. `bkit-plan.md` holds `month` as `{YYYYMM}` and passes it on.
- **Output contract:** `month`, `parentFid`, `parentMonth`, `parentPath`, `parentPromoted` and `advisories` keep their names, and Step 1 of `bkit-plan.md` still emits each `advisories` line.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (attempt 1): `PASS`, 0 gaps, group 1 only.
- `build-plan-verify-holistic-1-2.md` (attempt 2): `PASS`, 0 gaps, groups 1 and 2, before the merge of `936d9fc1b`.
- `build-plan-verify-holistic-1-3.md` (attempt 3): `PASS`, 0 gaps, groups 1 and 2, after that merge. Group 3 was added later, from a build challenge finding.
- `build-plan-verify-1-1.md`, `build-plan-verify-2-1.md` and `build-plan-verify-3-1.md`: `PASS`, 0 gaps each.
- There is no gap remediation log, because no attempt found a gap.

## Notes

- **What was judged:** only what #1009 added. The diff is cut from `936d9fc1b`. Everything up to that commit belongs to #1004 and was not reviewed. It was read only where the changes of #1009 meet it.
- **TASK 1:** satisfied. `devRef` picks the ref and `loggedOnDev` uses it. Disk and ref share one pick rule (`pickDesign`, `highestName`). `resolvePlanInputs` exits `7` only when the disk and the ref both miss. Each path reaches `git` as one argv entry.
- **TASK 2:** satisfied. Its `DONE WHEN` says that `.bkit/core/.bkit/workflows.md` needs no change; Task 3 later plans the one change that file has.
- **TASK 3:** satisfied. `designDoc` looks for a finished design on disk, then on the ref, then for a draft on disk, then on the ref. `startFromPrompt` takes the newest month folder on the ref only when the disk has none.
- **TASK 4:** satisfied. The planned test sets the narrow refspec before `advanceDev` and checks `parentFid`, `parentPath`, `month` and the missing advisory line.
- **Derived Test Matrix:** each of the 9 rows has its test in a task, and each test exists and passes.
- **Tests run here:** `fids.test.ts` (218), `plan-versions.test.ts` (3), `cli-doc.test.ts` (7) and `workflows.test.ts` (530) passed on the first run.
- **Checks run here:** typecheck passed. Lint on the three source files and two test files exited 0. `cli.ts check` exited 0 with `0 write(s) would occur`. `bkit:text:ceiling check` passed, with `bkit-text-ceiling.json` unchanged by #1009.
- **Not run here:** the whole-build gate and the full test suite. The last whole-build gate on record (`build-holistic-gate-1-3.md`) ran before group 3.
- **Checked by reading only:** `dist/` matches the sources in the diff. It was not rebuilt, because this step does not build. The stop with exit `13` for an adopted branch older than the design has no planned test.
- **`.husky/pre-push`:** one line names this branch, from commit `6421f58fb`. The manager approved it and removes it before landing, so it is no gap. It must be gone before landing.
- **Test-first audits:** all three groups have `Enforced: true`, 0 gaps and 0 unproven. Taken over: `workflows start for plan takes the design from origin/dev when local dev is behind`, from Task 1 by Task 3, then by Task 4. Task 4 changed only its fixture row (`workflow-completed` to `workflow-done`) and no assertion.
- **Known limits, recorded as open `LOW` rows:** none breaks a `DONE WHEN`.
  - `docs/deferrals.jsonl`: a plan whose design is only in unpushed local `dev` still stops at Step 2 with exit `13`.
  - `docs/deferrals.jsonl`: a plan without an issue that reuses the name of a finished plan lands in the old month folder when local `dev` is behind.
  - `docs/deferrals.jsonl`: a design draft whose file name holds shell characters is returned unchanged as `parentPath` (build challenge, security lens).
  - `docs/failures.jsonl`: `challenge.ts` (line 554) and `repo.ts` (line 204) still fetch `dev` without a refspec. Both are outside Task 4.
- **Behaviour to know:** the month folder on the ref is found by its `logs/{FID}/status.jsonl`. A log folder on the ref without that file gives the current month. This was read in the code, not tested.
- **Plan approval:** `build-decision-1-1.md` holds the plan question, asked before groups 2 and 3 were added. It settles no gap here. The plan's `Breaking Changes confirmed` box is still unticked; it gates no task.

## Identified Gaps Log

None

