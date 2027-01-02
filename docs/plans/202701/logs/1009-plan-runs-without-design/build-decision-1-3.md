Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202701/1009-plan-runs-without-design-plan.md

**Q1 — Task 7 C3-1 [.bkit/core/engine/commands/workflow/workflows.ts:853]:** Should this build also limit which empty log folder a failed start removes? Since the last fix round, a failed start removes the feature's empty log folder without checking who made it. When runs work in separate worktrees, an empty folder in the main checkout can be the only record of the month in which an earlier, unlanded run began. If a start in a later month fails, that record is lost, and the next start opens a second month folder instead of resuming the earlier run. With both folders in the main checkout, a start then stops with exit 7. The review reproduced this with the built command (severity `MEDIUM`; in-goal findings: 1 in round 1, 2 in round 2, 1 in round 3). The fix removes the folder only when this start made it, or an earlier call of the same session did. It is shared by the start of every workflow. It changes only `workflows.ts`, its test file and the rebuilt `dist/`, and adds no flag and no exit code. This was the last review round, so the fix gets its own group check, the whole-plan check, the whole-build gate and Step 12, but no further review round.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 4 (goal: Runs finish unattended): the fault came in with Task 6 of this build, and without the fix a short network failure can split one run over two month folders, which someone must repair by hand
Default if unanswered: the run waits for you; taken as B when nobody can be asked
