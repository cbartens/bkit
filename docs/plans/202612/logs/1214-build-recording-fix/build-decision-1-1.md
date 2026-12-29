Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1214-build-recording-fix-plan.md

**Q1 — Task 4 [`.bkit/core/engine/commands/workflow/decisions.ts:1117`]:** The last review round found that a worker can still record a headless `Fix now` answer as the owner's: it drops `--by` from the answering command, is told only that `--answer` needs `--by=owner`, adds it back, and the engine writes an owner row over the headless answer. Fix it now by making that error also name the lone `--fix-task` form when the question already holds a recorded `Fix now`?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: accepting leaves a route that records a headless answer as the owner's, the incorrect result this issue exists to stop, and the fix is one error message with one planned test
Default if unanswered: the run waits for you; taken as B when nobody can be asked
