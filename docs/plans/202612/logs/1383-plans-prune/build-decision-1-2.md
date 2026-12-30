Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1383-plans-prune-plan.md

**Q1 — Task 12 C2-1 [.bkit/core/engine/commands/workflow/plans.ts:1311]:** May `bkit plans prune` stay as it is when the terminal is closed or the SSH connection drops while it runs? The run then stops at once. Its files stay deleted and uncommitted, and nothing is printed at that moment. Git still holds every file, and the next prune names the missing files, the folder left behind and the command that brings them back. The manager decided this case before the review: "Left as LOW: a closed terminal (SIGHUP) stops the run at once; the next run names the missing files and how to get them back." (https://github.com/cbartens/bkit/issues/1383#issuecomment-8204996886). The two reviewers were not told of that decision. One rated the case MEDIUM, the other LOW.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: A) Accept — step 7: it keeps the manager's recorded decision, and the review found no fact that the decision did not already name
Default if unanswered: the run waits for you; taken as A when nobody can be asked
