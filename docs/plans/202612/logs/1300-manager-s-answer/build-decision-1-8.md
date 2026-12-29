Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1300-manager-s-answer-plan.md

**Q1 — Task 17 C2-6 [.bkit/core/engine/ledgers/migrate.ts:189]:** The second review round found more in-goal problems than the first (3 → 4), so each one is asked here instead of fixed without asking. This is a HIGH security finding in the upgrade step that renames old answer labels: told privately. The fix adds one test. Fix it now?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: accepting this HIGH finding loosens security (told privately)
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 18 C2-1 [.bkit/core/engine/commands/workflow/decisions.ts:336]:** In the second round, in-goal problems rose from 3 to 4. When a build runs in a linked worktree, the pause prints the owner's answer command with the worktree's own copy of bkit. The guard that checks owner answers on Claude Code, Cursor, OpenCode and Antigravity accepts only the main checkout's copy, so the printed command is refused as written. The fix prints the main checkout's bkit path, and adds one test. Fix it now?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 3: the plan's Task 9 says the block prints the standard owner form the guard accepts, and in the normal worktree layout it does not
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 19 C1-5 [.bkit/core/engine/commands/workflow/decisions.ts:1692]:** In the second round, in-goal problems rose from 3 to 4. When the manager runs its answer command from the main checkout, the engine reads the main checkout's copy of the plan. The challenge tasks exist only in the build's worktree copy, so every manager `Accept` of a MEDIUM or LOW challenge finding is refused, although the pause says the manager may give it. The fix reads the plan from the decision file's own checkout, and adds one test. Fix it now?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 3: the plan's Task 5 makes these answers the manager's, and in the normal worktree layout the engine refuses every one of them
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q4 — Task 20 C2-3 [.bkit/core/engine/commands/workflow/decisions.ts:1690]:** In the second round, in-goal problems rose from 3 to 4. If the manager sends the same answer a second time after the build has already recorded the fix task or moved on from the pause, the new answer replaces the one the build acted on. The item then loses its fix task, a resume writes a second copy of that task, and the summary keeps showing the failure. The fix refuses a manager answer on a question that already carries a fix task or a pause already routed, and adds two tests. Fix it now?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 5: a repeated relay is an honest mistake that would corrupt the run's record, and the guard is two small checks
Default if unanswered: the run waits for you; taken as B when nobody can be asked
