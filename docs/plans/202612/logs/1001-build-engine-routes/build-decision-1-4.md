Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1001-build-engine-routes-plan.md
Group: 4
Verify attempt: 1

**Q1 — Task 10:** When no commit holds the verify row, the engine must report "unknown" instead of guessing from the commit before the verify step. The verifier found that the code still guessed. The source fix is in: commit 98094b211 makes `sourceChangedSinceVerify` (`.bkit/core/engine/commands/workflow/open-decision.ts`) return null when no commit holds the verify row, and adds a test for that case. The fix round logged it blocked only because 11 planned tests from tasks 1, 2 and 7 still assume the old rule and fail. Those 11 rewrites are TASK 12 and TASK 13, now in group 4 (see the plan-change comments on #1001). Should one more round run for group 4, so its tests step rewrites and records those 11 tests and the group is verified again?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — only a fix round goes back to group 4's tests step, which rewrites the 11 tests; Accept re-runs the verify with those tests still red, because source changed after the verification
Default if unanswered: the run waits for you; taken as B when nobody can be asked
