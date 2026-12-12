Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1180-rules-one-decision-plan.md
Group: 2
Verify attempt: 3

**Q2 — Task 6:** Several descriptions of the build workflow still say a used-up verify, holistic or tests limit with nobody to ask goes to the Failure Path, while the steps Task 6 rewrote send every such limit to the Decision Pause. An agent that reads the description gets the old route. The lines are the Step 8, 10 and 12 rows, the Decision Pause intro and its Try again bullet in `.bkit/core/.bkit/workflows.md`, and the gate checklist lines `.bkit/core/workflows/bkit-build.md:898` and `:1220`, which must keep their word count. Rewrite them to the new route?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: a description that gives the removed route is incorrect, and the fix is a rewrite of the named lines
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 7:** Two descriptions of the debug workflow still say a used-up soak limit goes to the Failure Path, while Task 7's own step now sends it to the Loop Question, which records a Stop and hands over. The lines are the local discovery loop and the Step 3 row in `.bkit/core/.bkit/workflows.md`; the escalation table row there already gives the new route. Rewrite both to that route?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 3: the repo already answers it, since the escalation table row in the same file gives the new route
Default if unanswered: the run waits for you; taken as B when nobody can be asked
