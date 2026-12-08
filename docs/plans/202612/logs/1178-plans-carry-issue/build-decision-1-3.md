Question: UNPROVEN
From: summary
Pause step: 15
Plan: docs/plans/202612/1178-plans-carry-issue-plan.md

**Q1 — Task 5 `plan-out-of-scope keeps an issue item that waives a docs/security.md control out of the Exempt rows`:** This planned test was never written or run, so nothing shows it catches its bug. Task 5 was accepted rather than built (you chose to keep the rule that issue text is copied as written), so no code ever existed for this test to fail against. The open deferral `1178-plans-carry-issue-challenge-security-nongoal-exempt` still carries the security question. The test sits in `.bkit/core/engine/tools/instructions.test.ts`. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the item is recorded as accepted and the build moves on
B) Stop — the run stops and hands over; the next run resumes here
Recommended: A) Accept — Task 5 was accepted without a fix, so there is no code for this test to prove, and the security choice stays open in its deferral
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q2 — Task 5 `bkit-plan-scope-check flags an Exempt row that waives a docs/security.md control as CRITICAL`:** This planned test was never written or run either, for the same reason: Task 5 was accepted without a fix, so the scope checker was never changed to flag such a row. The test sits in `.bkit/core/engine/tools/instructions.test.ts`. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the item is recorded as accepted and the build moves on
B) Stop — the run stops and hands over; the next run resumes here
Recommended: A) Accept — Task 5 was accepted without a fix, so there is no code for this test to prove, and the security choice stays open in its deferral
Default if unanswered: the run waits for you; taken as A when nobody can be asked
