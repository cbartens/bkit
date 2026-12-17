Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1153-may-answer-each-plan.md
Group: 3
Verify attempt: 1

**Q1 — Task 10:** Two older tests still contain looser count and substring checks that could not be edited during normal gap remediation because they are locked from an earlier group; should a takeover fix round rewrite both locked tests to assert the exact Group 4 count and exact row keys? (BLOCKED reason: both remaining loose assertions sit inside Group 1 recorded red `it(...)` blocks in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` at line 971 and lines 1035-1048, so rewriting them requires a tests-step takeover.)
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: replacing the two loose assertions via a takeover task completes Task 10 cleanly with no deferred gap or assumed acceptance
Default if unanswered: the run waits for you; taken as B when nobody can be asked
