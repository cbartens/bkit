Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1137-orchestrators-settle-open-plan.md
Group: 1
Verify attempt: 1

**Q1 — Task 4:** A recorded test for the prompt-index update failed because the test picks the last matching table row instead of the two-column scope row, while the prompt and index edits themselves already match the specification. Should we rewrite that test in a takeover task so it checks the right table row and proves the behaviour? (Task 4: `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it` — blocked in remediation because recorded red tests cannot be edited outside the tests step; lines 1462–1465 use `.at(-1)` which hits the model-fallback rows at lines 638/644 of `.bkit/core/.bkit/prompts.md` instead of the scope rows at lines 345/357.)
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: rewriting the test selector as a planned-test takeover verifies the real prompt-index requirement instead of leaving a failing planned test unverified
Default if unanswered: the run waits for you; taken as B when nobody can be asked
