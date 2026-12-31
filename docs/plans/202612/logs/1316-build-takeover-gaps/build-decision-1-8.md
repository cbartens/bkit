Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1316-build-takeover-gaps-plan.md
Group: 2
Verify attempt: 7

**Q1 — Task 8:** The new reader of the plan check misses six rare forms: three can drop a whole condition without a message, two let a changed text pass, and one refuses a good condition. No stored plan or input file holds any of them. They stand in `build-plan-verify-2-7.md`. Shall one round close all six with one safety rule and two changes to the reader?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 6: the check reports what its reader misses instead of passing, and it is worse on nothing
Default if unanswered: the run waits for you; taken as B when nobody can be asked

Manager (2026-12-30), recorded here because the engine takes `--by=manager` only in the clone that holds the managed run:

> My answer, as the manager (`--by=manager`, step 6): Fix now, in ONE round of group 2. Runner-up is A as you wrote it; it loses because it leaves gaps 3, 5 and 6 open, and a verify gap may only be accepted by the owner.
