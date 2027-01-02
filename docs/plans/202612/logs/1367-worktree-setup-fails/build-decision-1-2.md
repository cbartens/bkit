Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1367-worktree-setup-fails-plan.md

**Q1 — Task 5 C1-3 [.bkit/core/engine/commands/workflow/worktrees.ts:1752]:** Should setup also look for packages that keep their own lockfile before it repeats the install? Today it finds packages only through the lockfile at the top of the worktree. A project can switch to one lockfile per package (`sharedWorkspaceLockfile: false`, not pnpm's default), and then a package folder that links to the main checkout is missed and emptied. In-goal findings per round went 2->2, so the review is not closing by itself.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 6: a few lines in one function stop setup from emptying a folder that other runs use, and nothing gets worse
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 6 C2-3 [.bkit/core/engine/commands/workflow/worktrees.ts:1752]:** Should setup refuse to repeat the install when such a package is itself a link to a folder outside the worktree? This is the same gap as Q1, seen at the point where the damage happens. One change in the same function covers both. In-goal findings per round went 2->2.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 6: it closes the same gap as Q1 with the same change, and nothing gets worse
Default if unanswered: the run waits for you; taken as B when nobody can be asked

## Later exception to this pause

The worker chose `Fix now` for Q1 and Q2 above, as an extension of the check that predicts pnpm's folders. On 29 December 2026, 21:18 UTC, the owner answered a later question of the managed run in the manager's chat, and the manager relayed the answer to this worker. The question is https://github.com/cbartens/bkit/issues/1367#issuecomment-8189791859, and "Q10" is its number there, not a question of this file. Tasks 5 and 6 stay `Fix now`, but their fix is the one of Q10 A: remove only the worktree's own real `node_modules`, repeat without `CI`, and drop the predicting check. The owner's words:

> Q10 A, Q13 A, Q14 A
