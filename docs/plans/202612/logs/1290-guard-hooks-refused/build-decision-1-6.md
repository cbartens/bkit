Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1290-guard-hooks-refused-plan.md
Group: 8
Verify attempt: 1

**Q1 — Task 24:** The source fix for the quadratic glob scan is already in place and verified, but its locked unit test fails because the test helper loads the wrong part list and omits the shell edit-target analyzer, so the redirect check returns null even on a simple command. The remediator could not edit the locked test directly (BLOCKED). Should we add a planned-test takeover task to switch the test from the incomplete part list to the full shell part list and run one more fix round? (`.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`, `advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny`, `TIER_PARTS` -> `FETCH_PARTS`)
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: fixing the test's part list via a takeover task proves the live-file-write hard-deny regression guard works end to end without weakening any test
Default if unanswered: the run waits for you; taken as B when nobody can be asked
