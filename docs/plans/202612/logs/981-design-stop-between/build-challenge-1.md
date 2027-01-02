Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** After exit 81 on the push that follows the merge of `dev`, the re-run without `--pr` puts a `[skip ci]` commit on top of that merge, and the pre-push hook bkit ships refuses the push
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:3505` · **Goal:** in · **Confidence:** likely · **Evidence:** When `gh` works, both workflows call `branches land` without `--pr`. The first call pushes the branch, opens the PR, gets the merge refused, commits the merge of `dev` and stops with exit 81 on its push (`branches.ts:3456`). The **Commands** contract then runs the same block again, still without `--pr`, so `landPr` adds a new, always made commit `docs({FID}): {workflow} roadmap update bkit [skip ci]` (`branches.ts:3505`) before it pushes (`branches.ts:3517`). The hook template blocks a push whose HEAD carries such a token while the PR is open, unless every file changed since the remote head is bookkeeping (`.bkit/templates/.husky/pre-push:201-208`). The unpushed merge brings the files `dev` gained, and code or the plan of another feature is not on that list (`bookPathspecs`, `ledgers.ts:136`). So the push fails, the run exits 8 and enters **Failure Path**, and the printed command meets the same refusal. TASK 8 of the plan fixed only the `--pr` re-run, and no test covers this one. Needs a checkout where the hook runs, and a `dev` that gained such a file. Read in the code, not reproduced: the trial in a scratch repository was stopped by the guard on `git push`.
  - **DONE WHEN:** A `branches land` re-run without `--pr` after exit 81 on the push that follows the merge of `dev` gets that merge onto the remote PR branch with the shipped pre-push hook active, and tries the PR merge again. The hook's rule stays as it is, and the first push of a landing still carries the roadmap row.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `a re-run without --pr after exit 81 pushes the merge of dev past the skip-token hook` fails on exit 8 and a remote `feat/{FID}` that still lacks `origin/dev`, with a protected `dev` that gained a code file, a `gh` stub that reuses the open PR, and a `pre-push` hook that refuses a `[skip ci]` HEAD whose push changes a code file

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `.husky/pre-push` still runs only the minimum gate for code pushes of this branch, and nothing removes those lines before landing
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.husky/pre-push:521` · **Goal:** out · **Confidence:** proven · **Evidence:** Unchanged by round 3: lines 521-524 still hold the `elif` that runs `bkit:gate:min` in place of the full gate for `feat/981-design-stop-between`, and the open row in `docs/deferrals.jsonl` only records it. Owner decision `1147-cloud-branches-push-with-short-checks` allows the lines only if they are removed before landing. No check notices them, because `dogfood-templates.test.ts:322` exempts the whole region from `# Slop base on a dev push` to `# disk prune`. · **Prior:** C1-3
  - **DONE WHEN:** `.husky/pre-push` names no feature branch when the change lands, and the full gate has passed on the code that lands, as `1147-cloud-branches-push-with-short-checks` requires.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `the repo's pre-push hook names no feature branch` fails on the `feat/981-design-stop-between` condition

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** When the PR merged but the fetch after it failed, the printed repeat command starts a new landing instead of finishing the merged one
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:3803` · **Goal:** in · **Confidence:** likely · **Evidence:** Unchanged by round 3, and recorded as an open row in `docs/deferrals.jsonl`. The catch prints `To repeat the landing:` for every stop except exit 18, including `fetch of origin/dev after the merge failed` (`branches.ts:3588`), where the PR is already merged. `repeatLand` (`branches.ts:3638`) copies only the flags of the call, so a PR that this call opened or merged is not named. The same gap shows when the tries run out: `branches.ts:3570` says to re-run with `--pr` and `--merged-sha`, and the printed command below it carries neither. · **Prior:** C1-4
  - **DONE WHEN:** After a merge that this call saw succeed, the printed command carries `--pr={number}` and `--merged-sha={commit}` of that merge, or no repeat command is printed. Stops without a landing print the same command as now.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `names the merged PR in the command to repeat when the fetch after the merge fails` fails on the printed command holding no `--pr` and no `--merged-sha`

<!-- bkit:task 3 end -->
