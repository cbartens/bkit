Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/981-design-stop-between-plan.md

**Q1 — Task 9 — .bkit/core/engine/commands/workflow/branches.ts — Sensitive files:** May the build fix a case where repeating a landing can delete someone's commit from the pull request branch? `bkit branches land` merges `dev` into the pull request branch on this computer, but the push has to stop. While the run waits, someone else adds a commit to that branch on GitHub. The landing is repeated with `--pr`, and the command pushes its own copy over the other commit. This build introduced the case with Task 8, because its fetch just before the push switches off the protection in `--force-with-lease`. The fix (finding C2-1) changes the protected file `.bkit/core/engine/commands/workflow/branches.ts`.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — the repeated landing stops with the existing exit 17, names the branch, and the other commit stays; one test is written first
C) Stop — the run stops and hands over; the next run resumes here
Recommended: B) Fix now — step 7: this build caused it, it can lose a person's work, and the owner's decision `1206-builds-may-add-fix-tasks-within-limits` allows fix tasks in files already approved for this issue
Default if unanswered: the run waits for you; the run stops when nobody can be asked

The options had other letters in the issue comment (https://github.com/cbartens/bkit/issues/981#issuecomment-8304137795): there `Fix now` was A and `Accept` was B.

Manager of run #1147 (2027-01-02), not an answer of the owner:

> Q1 = A, Fix now.

Limits the manager set: `.bkit/core/engine/commands/workflow/branches.ts`, one new test in `branches-sync.test.ts`, the rebuilt `dist/`, the plan, the ledgers and the docs that state exit 17. Nothing else.

For the fix:

1. After the fetch in `holdsUnpushedDevMerge`, stop with exit 17 when `origin/{branch}` is not an ancestor of the local branch. Check, with a test or a trial, that these still work: a remote branch that is an ancestor still gets the unpushed merge of `dev` (Task 8); a fetch that failed, or a deleted remote branch, ends as it does now; a branch with nothing to push is still not pushed.
2. The message names the branch and says what to do: bring the remote commits into the checkout, then repeat the command.
3. The older fetch in `landPr` stays as it is, under its failure row. That row is corrected, so that it names only the older place.
