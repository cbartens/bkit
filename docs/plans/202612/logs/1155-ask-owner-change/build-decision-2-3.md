Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1155-ask-owner-change-plan.md
Group: 3
Verify attempt: 2

**Q2 — Task 12:** The source and mirror edits for Task 12 are complete, but its locked planned test expects the build workflow to invoke the test-writer agent only once, even though the workflow legitimately invokes it twice (Step 7 sub-step 4 for writing tests and Step 9 sub-step 2.1 for restoring loosened tests). Fix this now by adding a takeover task that updates `build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions` in `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` to check Step 7 sub-step 4's `Read:` line instead of `toHaveLength(1)`?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: the locked planned test fails on a valid second invocation in the workflow and a takeover task makes Task 12 pass without weakening any assertion
Default if unanswered: the run waits for you; taken as B when nobody can be asked
