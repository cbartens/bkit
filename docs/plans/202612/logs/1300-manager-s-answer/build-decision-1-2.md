Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1300-manager-s-answer-plan.md
Group: 1
Verify attempt: 2

**Q2 — Task 1:** The upgrade's status-log rename still walks into every other live worktree: `migrateDecisionAnswerBy` in `.bkit/core/engine/install/modules/core.ts` (lines 563-566) loops over `activeRoots`, and `activeRoots` in `.bkit/core/engine/commands/workflow/plans.ts` is still exported. The revised Task 1 says the rename touches only the checkout the upgrade runs in. Fix it now, so the next upgrade cannot rewrite another build's run log?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: leaving the walk in place rewrites the run logs of builds still running the old engine, which is the harm the owner's Q128 answer removes
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 1:** The `docs/migrations.md` row `Old decision-answer by values renamed` (line 38) still says the rename covers every other live worktree. The revised Task 1 says it covers the checkout the upgrade runs in only, with another worktree migrated by its own upgrade. Fix the row now?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 3: `.agents/rules.md` § Documentation **Keep current** requires the doc to change with the code it describes
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q4 — Task 1:** The planned test `migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged` does not exist, and `.bkit/core/engine/install/modules/core.integration.test.ts` (line 2418) still holds the old test `migrateDecisionAnswerBy rewrites the status logs of a linked worktree`, which checks the opposite behaviour. Write the new test now, failing first against the current code, in place of the old one?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: without the test, nothing fails if the walk comes back
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q5 — Task 3:** Task 3's finish search for retired `by` values still prints one line: the planned test `route --rerun records Try again by owner with why rerun` in `.bkit/core/engine/commands/workflow/decisions.test.ts` (line 5036) holds the literal `"by":"rerun"` in a negative check. Only the tests step may rewrite a planned test. Reword that assertion now so the search prints nothing?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 5: one reworded assertion makes Task 3's own finish check pass, at almost no cost
Default if unanswered: the run waits for you; taken as B when nobody can be asked
