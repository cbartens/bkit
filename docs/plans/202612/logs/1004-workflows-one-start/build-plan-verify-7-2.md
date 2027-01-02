Verdict: PASS
Failures: 0
Fixable: false
Tasks: 24
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 7

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

Attempt 1 (`build-plan-verify-7-1.md`, `CONCERNS`) found two gaps. Commit `e01bef9ee` closes both.

## Notes

- **How I checked:** about 190 prompt dialogues through the built commands of `eab848050` (before) and `e01bef9ee` (after), each with and without the log folder, in throwaway repos with a `gh` stand-in. A separate compile of the source gives exactly the files in `dist/`.
- **Gap 1 is closed:** each punctuation form that attempt 1 listed (`101,102`, `#101,102`, `101;102`, `101|102`, `101+102`, `please ship 101,thanks`, `issue=101`), answered with `claude/x`, now goes on as it does without the folder. So do `101 please`, `#101 101`, `#102 101` and more than 20 other spellings. The filter ends its words where the bare words of `namedFid` end.
- **Gap 2 is closed:** the prompts of attempt 1, answered with a branch `101` or `2026/12`, get the issue question again on GitHub, Linear and Jira, with and without the folder. On GitHub, `#101` then starts `101-export-csv-report`.
- **The resolver:** `resolveWorkflowFid` reads `prompt` in three places: the feature search, the bare-number check and the minted name. The last two run only when no feature was found, and then `prompt` is the same text as at the base.
  - Without `named` the function searches as before. `fids resolve` gave the same output and exit code as the base in 300 of 300 calls.
  - One result changed: `/bkit-ship 102-import-` with a branch `feat/102-import-` now ships that branch. Before, it shipped `feat/102-import`, which does not exist.
- **Unchanged from the base:**
  - `branch=101`, `--branch=101`, `feat/101`, paths under `docs/plans/`, the answer `feat/101`, `102-import` and `eng-101-slug`.
  - Prompts without a tracker, and design, plan, build and debug.
- **Better than the base:** `GitHub issue: 101`, `#101`, `<id>101</id>` and `<github_issue>101</github_issue>` with a log folder `101` start on the issue. Before, they ended in exit 3.
- **`branch=101` and the folder:** the prompt ships the branch `101` as feature `101`, as the base does, and the tests keep it. `#101 branch=101` therefore still ends in exit 3 with the folder. The number is a branch name there, not a bare number, so this is no gap.
- **Separate bug, no gap:** after the answer `claude/x`, `--branch=101 please`, `BRANCH=101 please`, `(branch=101) please` and `sub-branch=101 please` still take the feature `101` from the folder. With an issue beside it, the start ends in exit 3. The base does the same, and it also happens with a word (`--branch=fix-login please`), so bare numbers are not the cause. I added it to `docs/failures.jsonl` as `ship-answer-keeps-feature-of-wrapped-branch-option` (LOW).
- **Rest of `DONE WHEN`:** one shared `isBareNumber` serves all three places. The three engine files have 10184 lines together. No workflow, prompt or protected file changed. Each listed guard has its test.
- **Tests:** `workflows.test.ts` and `fids.test.ts` in full: 740 passed, 1 failed. The failed test, `workflows start releases the lock before the run opens and keeps it with its token after`, makes a file read-only, which does not stop `root`. I had started vitest without the repo's `bkit-test-powers.mjs`. Through that script the test passes.
- **Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven. The fix commit only added lines to `workflows.test.ts`.
- **Known and decided, no gap:** the deferral `workflow-start-exits-3-on-feature-id-of-another-issue` and the four trial lines in `.husky/pre-push`.
- **Not run:** the group gate and lint. Linear and Jira starts that read an issue end at exit 80 here, so I could not follow them further.

## Identified Gaps Log

None

