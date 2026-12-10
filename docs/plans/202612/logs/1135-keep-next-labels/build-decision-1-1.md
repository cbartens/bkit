Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1135-keep-next-labels-plan.md
Group: 1
Verify attempt: 1

**Q1 — Task 1:** Should the test writer correct the simulated Jira read so the existing label-preservation assertion runs against the real response shape?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — the fixture supplies existing labels on the wrong tool call.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 5:** Should the build verify the affected suite again after that same fixture correction?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — the final suite depends on the same failing assertion.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

Owner (2026-12-10):
> 1135 and 1148 as per your recommendations
