Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A `--pr` re-run that still holds an unpushed merge of `dev` overwrites commits that only the remote PR branch has
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:3397` · **Goal:** in · **Confidence:** likely · **Evidence:** This diff introduces the case on the `--pr` path, as the `docs/failures.jsonl` row `land-pr-fetch-before-push-defeats-force-with-lease` says. The new `holdsUnpushedDevMerge` force-updates `refs/remotes/origin/{branch}` (`branches.ts:3397`), and `pushBranch` then pushes with a bare `--force-with-lease` (`branches.ts:1169`), which compares the remote with exactly that ref. Nothing between the two checks that `origin/{branch}` is an ancestor of the local branch, and no code sets `push.useForceIfIncludes`. Before the diff, `mergeDevIntoPrBranch` never fetched the PR branch: on `origin/dev` it returns at `if (!m.merged) return;`, and its push after a new merge was still refused when the remote had moved. Trigger: the merge of `dev` is committed locally and its push stops (exit 81 or 8), someone commits to the PR branch on GitHub while the run waits, and the PR merge is refused again on the re-run. The run then replaces that commit, logs a normal push and squash-merges the PR without it. Read in the code, not reproduced.
  - **DONE WHEN:** A `branches land --pr={n}` re-run stops with the existing exit 17 and names the branch when `origin/{branch}` holds a commit that the local branch lacks, and the remote branch keeps that commit. A remote branch whose tip is an ancestor of the local branch still gets the unpushed merge of `dev`, as TASK 8 of the plan requires. The older fetch in `landPr` (`branches.ts:3477`) is not part of this task and stays under the failure row, because a local branch that bkit rebased is also not a descendant of its remote copy there.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `a --pr re-run after exit 81 keeps a commit that only the remote PR branch holds` fails on the remote `feat/{FID}` no longer containing a commit that a second clone pushed between the two runs, with the `gh` stub that refuses the merge until the remote branch contains `dev`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `.husky/pre-push` still runs only the minimum gate for code pushes of this branch, and nothing removes those lines before landing
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.husky/pre-push:521` · **Goal:** out · **Confidence:** proven · **Evidence:** Lines 521-524 still hold the `elif` that runs `bkit:gate:min` in place of the full gate for `feat/981-design-stop-between`. Round 2 changed nothing here: it only recorded the finding as an open row in `docs/deferrals.jsonl`. Owner decision `1147-cloud-branches-push-with-short-checks` allows the lines only if they are removed before landing. No check notices them, because `dogfood-templates.test.ts` exempts the whole region from `# Slop base on a dev push` to `# disk prune`. · **Prior:** C1-3
  - **DONE WHEN:** `.husky/pre-push` names no feature branch when the change lands, and the full gate has passed on the code that lands, as `1147-cloud-branches-push-with-short-checks` requires.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `the repo's pre-push hook names no feature branch` fails on the `feat/981-design-stop-between` condition

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** When the PR merged but the fetch after it failed, the printed repeat command starts a new landing instead of finishing the merged one
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:3785` · **Goal:** in · **Confidence:** likely · **Evidence:** Unchanged by round 2, and recorded as an open row in `docs/deferrals.jsonl`. The catch prints `To repeat the landing:` for every stop except exit 18, including `fetch of origin/dev after the merge failed` (`branches.ts:3570`), where the PR is already merged. `repeatLand` (`branches.ts:3620`) copies only the flags of the call, so a PR that this call opened is not named. The same gap shows when the tries run out: `branches.ts:3552` says to re-run with `--pr` and `--merged-sha`, and the printed command below it carries neither. · **Prior:** C1-4
  - **DONE WHEN:** After a merge that this call saw succeed, the printed command carries `--pr={number}` and `--merged-sha={commit}` of that merge, or no repeat command is printed. Stops without a landing print the same command as now.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `names the merged PR in the command to repeat when the fetch after the merge fails` fails on the printed command holding no `--pr` and no `--merged-sha`

<!-- bkit:task 3 end -->
