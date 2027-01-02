Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202701/1303-show-owner-answer-plan.md

The third and last review round found two more problems in the list of waiting plans, as many as the round before it (2, then 2). Both have one cause: when two checkouts hold reviews of the same plan, the list compares the protected files and does not look at which review is newer. One rule can fix both: an accepted review only hides a waiting one that is the same age or older. No review round follows this fix; its tests, the verifiers, the gate and the full test run do.

**Q1 — Task 8 C3-1 [.bkit/core/engine/commands/workflow/plans.ts:718]:** Should the list show a newer waiting review when another checkout accepted only an older one? Today a second build of a feature can wait for approval while the list shows nothing, and the posted comment sends the owner to that list. The list was empty in this case before this build too, but the comment then held the command itself.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 4 (goal: Runs finish unattended): a build must not wait for an approval that the list hides
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 9 C2-1 [.bkit/core/engine/commands/workflow/plans.ts:715]:** Should the list leave out an older waiting review when the owner accepted a newer one of the same plan in another checkout? Today the older review can come back from another feature's worktree. Its command is then refused, or it records the answer in that other worktree. The code on `dev` does not do this, so this build brought it in. None of the 48 plan reviews recorded in this repo shows the case yet.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 4 (goal: Runs finish unattended): the owner must not be asked again about a plan already accepted
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 8 — .bkit/core/engine/commands/workflow/plans.ts — Sensitive files:** May this protected file change so that `plans unreviewed` keeps a waiting review on the list when every other checkout accepted only older ones?
A) Accept — the file stays as it is, and the gap is recorded as accepted for later
B) Fix now — this change is approved, and one more fix round builds it
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q4 — Task 8 — dist/commands/workflow/plans.js — Sensitive files:** May the built copy of `plans.ts` change with it? `pnpm build` writes it, and it holds nothing of its own.
A) Accept — the file stays as it is, and the gap is recorded as accepted for later
B) Fix now — this change is approved, and one more fix round builds it
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q5 — Task 9 — .bkit/core/engine/commands/workflow/plans.ts — Sensitive files:** May this protected file change so that `plans unreviewed` leaves out a waiting review when another checkout holds a newer one and counts its own plan as reviewed?
A) Accept — the file stays as it is, and the gap is recorded as accepted for later
B) Fix now — this change is approved, and one more fix round builds it
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q6 — Task 9 — dist/commands/workflow/plans.js — Sensitive files:** May the built copy of `plans.ts` change with it? `pnpm build` writes it, and it holds nothing of its own.
A) Accept — the file stays as it is, and the gap is recorded as accepted for later
B) Fix now — this change is approved, and one more fix round builds it
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked
