Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/981-design-stop-between-plan.md

**Q1 — Task 10 — .bkit/core/engine/commands/workflow/branches.ts — Sensitive files:** May the build fix a case where a landing that had to wait can never finish by being repeated? `bkit branches land` merges `dev` into the pull request branch on this computer, and the push then has to wait (exit 81). The design and plan workflows repeat the landing without `--pr`. That repeat puts its roadmap commit, marked `[skip ci]`, on top of the waiting merge. When `dev` brought code, the pre-push check that bkit ships refuses such a push while the pull request is open. The run ends in the Failure Path, and each further repeat is refused the same way. Nothing is lost, and a person can get past it by hand. The case is older than this build: Task 8 fixed only the repeat with `--pr`. The finding (C3-1) was read in the code and not reproduced. The fix changes the protected file `.bkit/core/engine/commands/workflow/branches.ts`.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — in `landPr`, the roadmap commit leaves out `[skip ci]` when the branch holds a merge of `dev` that the remote branch lacks, so the push goes through and CI checks it; the pre-push check stays as it is, and one test is written first
C) Stop — the run stops and hands over; the next run resumes here
Recommended: B) Fix now — step 4 (goal: Runs finish unattended): without it a run that only had to wait needs a repair by hand, and the owner's decision `1206-builds-may-add-fix-tasks-within-limits` allows fix tasks in files already approved for this issue
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Manager of run #1147 (2027-01-02), not an answer of the owner:

> Q1 = B, Fix now (Task 10).

Limits of Task 10:

- Change only `.bkit/core/engine/commands/workflow/branches.ts`, its test `branches-sync.test.ts`, `dist/`, and a doc sentence only where a doc states the old behaviour.
- In `landPr`, the roadmap commit leaves out `[skip ci]` only when the branch holds a merge of `dev` that the remote branch lacks. Every other landing keeps its message exactly as it is now.
- Reuse `holdsUnpushedDevMerge`. Add no second check of the same fact, no flag, no exit code and no change to the pre-push hook or its template.
- Write the planned test first and see it fail for the planned reason, because the finding was only read in the code. The `pre-push` hook of that test must refuse a `[skip ci]` HEAD whose push changes a code file, as the shipped hook does. **If** the test does not fail on today's code → the fault does not exist: change nothing, and stop with a comment.

Write no further fix task for a case that only a second, rare failure brings about. Record it as a row.
