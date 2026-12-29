Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1137-orchestrators-settle-open-plan.md
Group: 3
Verify attempt: 1

**Q1 — Task 10:** Switching the settled-question recorder to read from a file instead of double-quoted shell flags broke two earlier workflow-shape tests that still check for the old inline flags. Should we update those two tests in a takeover task so they check for the new file flag instead? (Task 10: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary` and `plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary` — blocked in remediation because recorded planned tests from Group 2 cannot be edited outside a takeover tests step.)
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: updating the two superseded Group 2 tests via a takeover task aligns them with the security fix instead of leaving failing workflow-shape tests
Default if unanswered: the run waits for you; taken as B when nobody can be asked
