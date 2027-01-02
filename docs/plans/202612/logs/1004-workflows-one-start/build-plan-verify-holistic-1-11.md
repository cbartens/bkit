Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

7 of 7 (24 tasks).

## Integration Gaps

0 integration gaps.

- **The resolver:** `resolveWorkflowFid` has two callers. `workflows start` passes `named`. `fids resolve` does not, and it gave the same output and exit code before and after TASK 24 in 24 of 24 calls.
- **The prompt text:** the resolver still gets the unfiltered text, so its bare-number check and its minted name work as in groups 1 to 6. Only the feature search reads the filtered text.
- **Earlier groups:** the answer by letter, a mistyped or refused branch and then the right one, `stop`, an issue question followed by a branch question, another issue's checkout, branches that only `origin` has, and `102-import` with only its branch all give the same result as before TASK 24. The only changes are the results that TASK 24 orders.

## Previously Attempted

- Holistic attempts 1, 4, 8 and 10 left gaps. Attempts 2, 3, 5, 6, 7 and 9 passed.
- Attempt 10's one gap was in TASK 23. TASK 24 closes it.
- Group 7 passed its own verification at attempt 2 (`build-plan-verify-7-2.md`).

## Notes

- **Judged:** commit `936d9fc1b`. I read every change since attempt 10 and the whole path from prompt to feature id in `workflows.ts` and `fids.ts`. For code that TASK 24 did not touch, I relied on the tests, the trials and attempts 9 and 10.
- **The gap of attempt 10 is closed.** With a log folder `101`, `/bkit-ship 101 please` answered with `claude/x` starts as `x-claude-x`. `#101 101` and `#102 101` start on their issues. The commands built before TASK 24 (`eab848050`) still show the fault in the same trials.
- **Trials:** 157 prompt dialogues, each run before and after TASK 24 and each with and without the log folder, in throwaway repos with a `gh` stand-in.
  - Without the folder, TASK 24 changed no result.
  - With a tracker, the folder changes a ship result only for `branch=101` and `--branch=101`. The tests keep that on purpose: the number is a branch name there.
  - Design, plan, build, debug and ship without a tracker gave the same results as before.
  - On Linear and Jira, with hand-written issue files, `ENG-101 101` starts on ENG-101 and then resumes. Before, it ended in exit 3 with the folder.
  - After a real `/bkit-ship feat/101`, the next ships in the same repo start under their own feature.
  - A log folder that exists only in a linked worktree, and headless runs, behave as the plan says.
  - The question leaves no lock and no comment. The start after it posts one comment, and a repeat posts none.
- **Plan against code:** the success criterion on bare numbers, the new edge case and the three new matrix rows match the code. So does the sentence at `.bkit/core/.bkit/workflows.md:1820`, which attempt 10 found untrue.
- **Planned tests:** all 24 tasks are ticked. The 74 `TEST FIRST` entries name 70 tests, and each exists in its file; the test of TASK 22 has a parameterised name. The 75 matrix rows fit their tasks; TASK 4 has one more row, for an existing test that it updates.
- **Tests, all exit 0:** `workflows.test.ts` in full: 527 passed. Nine more files, among them `fids.test.ts`, both integration files and the workflow audits: 873 passed, 5 skipped.
- **Checks, all exit 0:** type check, `oxlint` and `prettier` on the changed files, `bkit:check:dist`, `tools/instructions.ts` (report only), `bkit:text:ceiling check`, `bkit check` and `workflows start --help`.
- **Size:** the three engine files have 10184 lines together, 10186 before group 6.
- **Word ceiling:** the `workflows` ceiling goes down from 59205 to 55352, with no change of `reason`.
- **Test-first audit:** the report of group 7 is enforced, with 0 gaps and 0 unproven tests. For the earlier groups, attempts 8 and 9 stand.
- **Older bug, no gap:** with a log folder `101`, `#101` ends design, plan, build and debug in exit 3. It was so before TASK 24, which orders that these four do not change. I added it to `docs/failures.jsonl` as `start-exits-3-on-issue-with-a-log-folder-of-the-same-number` (LOW).
- **Same as before, no gap:** `#101 101` answered with `feat/101` ends in exit 3, with and without the folder, because the feature id `101` does not have the form of an issue's feature id.
- **Known and decided, no gaps** (taken from the caller's brief): the four added lines in `.husky/pre-push`, the five unproven tests of group 1, the two test names that say the opposite of what they expect, the guides edited under the manager's order, and the deferral `workflow-start-exits-3-on-feature-id-of-another-issue`.
- **Diff:** partial diff coverage. I took the changes from git.
- **Read in part:** of the earlier logs and reports I read those of group 7, the last of group 6, holistic attempts 7 to 10 and the decision files. I did not read the task and remediation logs of groups 1 to 6 again, and I saw the task text of group 1 only in part.
- **Not run:** the full suite, the whole-build gate, `bkit:graph:check`, `tests plan-check` and the packed package check. The plan check of 2 January, made with group 7 in the plan, reports 0 problems.
- **Side effects:** the ledger row above is not committed. `bkit check` rewrote `.bkit/advisories.md`, which git does not show as changed. My throwaway repos are removed; my scripts and test logs stay in `tmp/verify-holistic-11/`. `status.jsonl` was already changed when I started.

## Identified Gaps Log

None
