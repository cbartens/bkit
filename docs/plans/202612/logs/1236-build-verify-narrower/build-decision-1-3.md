Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1236-build-verify-narrower-plan.md
Group: 3
Verify attempt: 1

**Q1 — Task 11:** The planned test checking that a restarted full review clears an uncertain handover and survives a committed decision pause fails because its fixture runs `bkit steps finish --step=build-decision --field=route=continue` on an unanswered decision file, which the decision guard rejects. Should a takeover task fix that test fixture to supply an answered decision file while preserving all assertions?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: the production fix for Task 11 is already implemented, and a takeover task is required to fix the locked test fixture in `.bkit/core/engine/commands/workflow/review.integration.test.ts` (`restarted full review clears uncertain handover and survives build-decision commit`) without weakening production decision validation
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 14:** The planned test checking intermediate plan-revision edits and stale empty-range diffs fails because its fixture commits `src/b.ts` with the same content that the shared `candidateFixture()` helper expects to add later, leaving an empty diff in the helper. Should a takeover task isolate that test's commit so `candidateFixture()` produces a real diff while preserving all assertions?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: the production fix for Task 14 is already implemented, and a takeover task is required to isolate the locked test fixture in `.bkit/core/engine/commands/workflow/review.integration.test.ts` (`planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full`)
Default if unanswered: the run waits for you; taken as B when nobody can be asked
