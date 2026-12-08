Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1151-rules-say-workflow-plan.md

**Q1 — Task 12 [`.bkit/core/workflows/bkit-build.md:776`]:** When you answer `Fix now` on a `— {rule} forbids it` item, the opt-out is only added by the next Step 7 pass. If the run fails first, or a later pause writes a newer decision file in the same run, that Step 7 pass does not see your answer: its two spawns read only the highest-numbered decision file of the current run, while the verify and holistic steps read every decision file. The fix step then refuses your approved opt-out again and you are asked the same question twice. The plan chose the run-scoped file deliberately, so the choice is yours.
A) Accept — the item is recorded as accepted and the build moves on; a `Fix now` can be lost when a run fails or a newer pause is written, and you answer again
B) Fix now — one more fix round runs before the build moves on; tell me the direction: let the Step 7 and fix-step reads cover every decision file so an earlier answer survives (this widens what those prompts read), or make verify and holistic stop counting an earlier run's answer as live
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — this trades keeping your approved answers alive across a failed run against reading older decision files in more prompts, and only you can say which matters more.
Default if unanswered: the run stops when nobody can be asked

Owner (2026-12-04):
> A) Accept
