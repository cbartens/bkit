Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 verified, 1 in the plan.

## Integration Gaps

0. The plan has one group, so the check covered its two tasks and the code around them.

- `fids design` and a plan `workflows start` both call `resolvePlanInputs`, so they take the same design.
- `workflows start` fetches `origin/dev` before the lookup, unless `--no-fetch` is passed.
- `parentFid`, `parentPath` and `advisories` keep the names and shapes that Step 1 of `bkit-plan.md` reads.
- The plan worktree holds a design that only `origin/dev` has; the planned `workflows.test.ts` test reads the file there.
- `workflows input` exits `13` and names the file when `--design` is not in the worktree, as the plan's edge case says.

## Previously Attempted

None for the holistic scope. `build-plan-verify-1-1.md` (group 1, attempt 1) was `PASS` with 0 gaps.

## Notes

- **What was judged:** only the changes after `c8c819a52`, from `tmp/bkit-diff-1009-plan-runs-without-design.md`. Everything between `origin/dev` and `c8c819a52` belongs to #1004 and was not reviewed.
- **TASK 1:** satisfied. `devRef` is the one ref helper, and `loggedOnDev` uses it. `designDoc` reads the disk, then the ref, with one pick rule. `resolvePlanInputs` exits `7` only when the disk and the ref both miss. Each path reaches `git` as one argv entry.
- **TASK 2:** satisfied. The planned line is advised only when `inputs.parent` is null.
- **Derived Test Matrix:** all 5 rows have their test in a task, and each test exists and passes.
- **Tests run here:** `fids.test.ts`, `plan-versions.test.ts` and `cli-doc.test.ts` passed (227 tests); `workflows.test.ts` passed (500 tests).
- **Checks run here:** `cli.ts check` exited 0 with no drift line, and `bkit:text:ceiling check` passed.
- **Checked by reading only:** `dist/` matches the sources in the diff and was committed with them (`d4fed333e`). It was not rebuilt, because this step does not build. The adopted-branch stop with exit `13` was read in the code; no planned test covers it.
- **Unchanged as planned:** `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md`, the `bkit-plan` files and snapshots, and `bkit-text-ceiling.json`.
- **Plan approval:** `build-decision-1-1.md` Q1 is `Accept` by the manager with `assumed: true` (assumed, not the owner's acceptance). It settles no gap here.
- **`.husky/pre-push`:** the one-line change in `6421f58fb` is no gap. This step's context says that it is the manager's, that the owner approved it and that it is removed before the code lands. It was still in the branch at `838ce6ad8`.
- **Test-first audit:** the group 1 report has `Enforced: true`, 0 gaps and 0 unproven.
- **Behaviour to know:** an unpromoted draft on disk wins over a promoted design on `origin/dev`, because the ref is read only when the disk holds no design. This follows the plan's disk-first rule.

## Identified Gaps Log

None

