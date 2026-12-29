Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1180-rules-one-decision-plan.md
Group: 2
Verify attempt: 2

**Q2 — Task 6:** The build workflow's limits rule still tells an agent that a used-up limit with nobody to ask goes to the Failure Path, while the steps Task 6 rewrote now send that case to the Decision Pause. An agent reading the file gets two opposite routes for the same case. The rule line is `.bkit/core/workflows/bkit-build.md:117` § Limits; `.bkit/core/.bkit/workflows.md:1046` already matches the new route. Fix the rule line to the new route, without adding words (workflows sit exactly at their ceiling)?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: a rule line that contradicts the steps it governs is incorrect, and the fix is a word-neutral rewrite of one sentence
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 7:** The debug and ship workflows' limits rules still say a used-up soak or merge limit with nobody to ask goes to the Failure Path, while Task 7's own routes now stop, record the stop and hand over so the next run resumes. The rule lines are `.bkit/core/workflows/bkit-debug.md:96` and `.bkit/core/workflows/bkit-ship.md:82`. Fix both lines to the new routes, without adding words?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: both rule lines contradict the routes they govern, so the files are incorrect as they stand
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q4 — Task 8:** The plan workflow saves the related decisions one page at a time into a file, overwriting it each time, so the file ends up holding only the last page. This repo has 893 active decisions and a page holds 500, so the plan reviewer would read a partial set without anyone saying so. The step is `.bkit/core/workflows/bkit-plan.md` Step 5 sub-step 1; the knowledge save just above it and `bkit-design.md` Step 4 already re-run with `--limit` set to `total`. Use that same route here?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 3: the repo already answers it, since the knowledge save and `bkit-design.md` Step 4 use the `--limit` set to `total` route
Default if unanswered: the run waits for you; taken as B when nobody can be asked
