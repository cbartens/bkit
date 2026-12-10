Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1135-keep-next-labels-plan.md
Group: 4
Verify attempt: 2

**Q1 — Task 11:** Should one more fix round split the `/bkit-auto` Linear fallback back into two calls, labels first and then state? Today it writes labels and state in one call, and Linear rejects the whole call when the team lacks the review state, so `bkit:failed` never lands on such a team. Every other workflow already writes the two separately.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — the fix is mechanical and the combined call loses the failure label on some Linear teams.
Default if unanswered: the run waits for you; taken as B when nobody can be asked
