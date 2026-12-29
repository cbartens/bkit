Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/952-stats-split-build-plan.md
Group: 3
Verify attempt: 2

**Q2 — Task 8:** One planned integration test for recording test timing spans failed because its test fixture omitted a required workflow step entry, omitted a required gate flag in its mock push hook, and left untracked log files that blocked the push receipt; the production emitters themselves are in place. Should we add a takeover task to rewrite that test fixture cleanly so the test verifies all five commands and passes (`tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts`)?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: accepting a failing planned test breaks completeness over shortcuts, whereas a takeover task rewrites the broken fixture and proves the five emitters end to end
Default if unanswered: the run waits for you; taken as B when nobody can be asked
