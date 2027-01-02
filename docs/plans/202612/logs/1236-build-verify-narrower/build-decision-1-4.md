Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1236-build-verify-narrower-plan.md
Group: 6
Verify attempt: 1

**Q1 — Task 20:** The production fix in `candidateAdditionBacked` and the new Task 20 test both pass, but the locked Group 1 test checking that validated challenge additions receive fresh coverage still uses a bare decision fixture rather than a folded `Fix now` answer block, so it cannot exercise `scope: "candidate"` without a takeover task. Should a takeover task update that locked Group 1 test fixture to provide a real folded `Fix now` answer block?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: Task 20 requires updating `validated challenge additions receive fresh coverage` in `.bkit/core/engine/commands/workflow/review.integration.test.ts` through a takeover task so it exercises `scope: "candidate"` under the tightened `candidateAdditionBacked` check
Default if unanswered: the run waits for you; taken as B when nobody can be asked
