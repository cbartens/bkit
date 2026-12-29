Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1000-build-one-engine-plan.md
Group: 4
Verify attempt: 2

**Q2 — Task 16:** Close the four deferred findings now? Their regression tests already pass, but the deferral ledger still lists them as triaged. Task 16 is meant to close each one with its passing test as evidence. The keys are the four `1001-build-engine-routes-challenge-low-*` rows in `docs/deferrals.jsonl`.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: Task 16's DONE WHEN requires the four deferrals closed with passing evidence, and the evidence already exists, so one ledger append per key finishes in-scope work
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 16:** Finish the test inventory in `docs/testing.md`? The `workflows.test.ts` row does not mention the new `holisticAttempt` field. The `open-decision.test.ts` row covers neither that field nor the fourth regression test, `openDecision preserves same-attempt holistic pauses and same-second headerless pauses`. The plan's Documentation Updates section asks for both.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: docs must match the code in the same change, and the plan names both rows, so leaving them out ships known doc drift
Default if unanswered: the run waits for you; taken as B when nobody can be asked
