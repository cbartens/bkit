Question: UNPROVEN
From: summary
Pause step: 15
Plan: docs/plans/202612/1374-put-failed-run-plan.md

**Q1 — Task 8 — .bkit/core/engine/commands/workflow/workflows.test.ts :: the next input keeps the failed run's handover after a later stop that wrote none:** May this test count, although bkit itself never recorded it failing before the fix? The test and its fix were written together in commit 952ba3ef1, outside the normal order, so bkit has no failing run on record and found no earlier commit to replay it on. The orchestrator ran it by hand afterwards, in a scratch copy of that commit. With the fix: 1 passed. With `workflows.ts` from the commit before: 1 failed, because the handover section was missing from the input file, which is the reason the plan names. That run stopped at the first case (a build started again), so the second case (a plan started again) was run once more with the first case's check taken out of the scratch copy: again 1 failed for the same reason without the fix, and 1 passed with it. Accept it? Write reason; owner waivers write TEST EXCEPTION.
A) Accept — the plan notes the test as an exception with the reason, and the build moves on
B) Stop — the run stops and hands over; the next run resumes here
Recommended: A) Accept — step 6: the test was seen failing without the fix and passing with it, and stopping would add no protection
Default if unanswered: the run waits for you; taken as A when nobody can be asked

Owner (2026-12-31):

> Q89 A because the test fails without the fix and passes with it
