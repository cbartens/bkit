Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/885-necessity-simplicity-across-plan.md
Group: 2
Verify attempt: 2

**Q1 — Task 10:** Task 10's planned test still fails after the fix round, so nothing proves the security challenger carries the real-path wording. Fix it now? The planned test `.bkit/core/engine/tools/instructions-coverage.test.ts` `bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause` is not green.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — the wording the test guards is in place, so a rewritten test can go green and keep guarding it; accepting would leave a red planned test in the suite.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 10 (plan shape):** Task 10 asked for a challenge-2-only clause beside the shared LOW clause, but a clause carried by one prompt fails the store's cut-off test, so the fix round merged the wording into the shared `challenge-low-no-real-path` clause that both challengers carry. Keep the merged clause and have the tests step rewrite the planned test to read it? The other way is a challenge-2-only line as plain prompt text outside the store, with the test rewritten to read the prompt.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — the plan does not choose between the merged shared clause and a prompt-only line, so the choice of shape is not an agent's to make.
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q3 — Task 9:** The plan reviewer can still re-raise, as `CRITICAL`, a smaller-change choice the plan generator already asks in `Open Questions & Assumptions`, so the owner gets asked twice. Fix it now? `.bkit/core/prompts/bkit-plan-review-1.md:77` exempts a choice "that section already settles", where it should exempt a choice that section already asks.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — a one-word rewording of the line and its store entry closes the double ask the task exists to remove.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

Owner (2026-12-11):
> Q2 = B (Fix now: keep the merged clause, task 11 rewrites the test). Tick task 9 with "gaps carried by task 12".
