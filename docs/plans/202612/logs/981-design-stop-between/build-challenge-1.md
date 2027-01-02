Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A close whose document is not on `origin/dev` is finished as landed, because exit 18 also covers that case
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/workflows/bkit-design.md:701` · **Goal:** in · **Confidence:** likely · **Evidence:** `branches.ts:3703-3707` stops with exit 18 on `canonical {workflow} missing on origin/dev`, and `branches.ts:3681-3682` stops with exit 18 when the given merge commit cannot be read. Neither case proves a landing, and `close-squash.integration.test.ts:457-465` says so itself: a `--merged-sha` that is not on `origin/dev` "proves no landing" and exits 18. The new route holds `CANONICAL_REF` = `origin/dev` on every exit 18, so sub-steps 3-5 set `next:plan`, post links to a file that is not there and show the finished summary. Before this diff the same stop entered **Failure Path**. It is reached on the GitHub MCP re-entry (`--pr` with `--merged-sha`): with `gh` unavailable, `landPr` skips the merged-state check (`branches.ts:3544-3546`). `steps gate --ref=origin/dev` in Gate 12 can catch it, but only after the labels, the comment and the final message. `bkit-plan.md` Step 8 has the same route.
  - **DONE WHEN:** An exit 18 whose audit did not find the document on `origin/dev` no longer sets the next label, posts links or reports the run as landed. Every other exit 18 still finishes as landed with its warning. No agent can settle this: the signed Success Criteria send every exit 18 past **Failure Path**, and decision `1206-builds-may-add-fix-tasks-within-limits` allows no exit code change beyond the signed plan. The owner decides between a separate exit code for "document not on `origin/dev`", a check in the workflow route, and accepting the case as it is.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `does not report a landing when the merged commit's document is missing on origin/dev` fails on `branches land --pr=5 --merged-sha={a branch commit never merged}` exiting 18, the code both workflows route as landed

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** After exit 81 on the push that follows the merge of `dev`, a re-run with `--pr` never pushes that merge
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:3418` · **Goal:** in · **Confidence:** likely · **Evidence:** `mergeDevIntoPrBranch` commits the merge locally, then `pushBranch` waits on the lock and the new `pushStop` exits 81. On the re-run `docsBehindOf` counts 0 commits (`branches.ts:2040-2041`), so `mergeDev` returns `merged: false` (`branches.ts:2461`) and line 3418 returns before the push. The remote PR branch keeps the conflict, each of the `LAND_ATTEMPTS` tries is refused, and the run ends with exit 17 in **Failure Path**. A re-run without `--pr` is safe, because `landPr` pushes the branch first. The `--pr` form is the one the workflow uses after exit 80 at stage `open`, which one HTTP 403 from `gh` is enough to cause, and the printed repeat command keeps the flag. The new test uses `--pr=5` and checks the exit 81 only, not the re-run.
  - **DONE WHEN:** A `branches land --pr={n}` re-run pushes a merge of `dev` that the PR branch holds locally and the remote branch lacks, before it tries the PR merge again. A branch with nothing to push is still not pushed.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `a --pr re-run after exit 81 pushes the merge of dev that the first run committed` fails on the remote `feat/{FID}` still lacking `origin/dev`, with a `gh` stub that refuses the merge until the remote branch contains `dev`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `.husky/pre-push` still runs only the minimum gate for code pushes of this branch, and nothing removes those lines before landing
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.husky/pre-push:521` · **Goal:** out · **Confidence:** proven · **Evidence:** The diff adds an `elif` at lines 521-524 that runs `bkit:gate:min` in place of the full gate for `feat/981-design-stop-between`. Owner decision `1147-cloud-branches-push-with-short-checks` allows the lines only if they are removed before landing and the full tests run on the owner's computer first. Commit `9a7981297` says it is reverted before the branch lands, but no plan task does that. No check notices either: `dogfood-templates.test.ts:319-325` exempts the whole region from `# Slop base on a dev push` to `# disk prune`. `build-plan-verify-holistic-1-1.md` also notes the lines, without a task.
  - **DONE WHEN:** `.husky/pre-push` names no feature branch when the change lands, and the full gate has passed on the code that lands, as `1147-cloud-branches-push-with-short-checks` requires.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `the repo's pre-push hook names no feature branch` fails on the `feat/981-design-stop-between` condition

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** When the PR merged but the fetch after it failed, the printed repeat command starts a new landing instead of finishing the merged one
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:3757` · **Goal:** in · **Confidence:** likely · **Evidence:** The catch prints `To repeat the landing:` for every stop except exit 18, including `fetch of origin/dev after the merge failed` (`branches.ts:3550-3551`), where the PR is already merged. `repeatLand` copies only the flags of the call, so a PR that this call opened is not named. The repeated command finds the local branch, has its `dev` push refused again and pushes the PR branch with `--force-with-lease`. `docs/deployments.md` § Autonomous phase-close prerequisites asks for automatic deletion of head branches, so that push meets a deleted remote branch and a stale tracking ref and should be refused (exit 8). Where the branch was not deleted, `openPrFor` looks for open PRs only and opens a second one. Exit 17 itself is exempt in the plan's `Out of Scope`; the printed command is new in this diff.
  - **DONE WHEN:** After a merge that this call saw succeed, the printed command carries `--pr={number}` and `--merged-sha={commit}` of that merge, or no repeat command is printed. Stops without a landing print the same command as now.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `names the merged PR in the command to repeat when the fetch after the merge fails` fails on the printed command holding no `--pr` and no `--merged-sha`

<!-- bkit:task 4 end -->
