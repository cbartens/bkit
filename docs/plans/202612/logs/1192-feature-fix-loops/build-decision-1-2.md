Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1192-feature-fix-loops-plan.md
Group: 1
Verify attempt: 1

**Q1 — Task 4:** One planned test fails because it contradicts itself on the exit code for a valid resumed check: should we add a takeover fix task to correct that test assertion? The test in `.bkit/core/engine/commands/workflow/decisions.test.ts` (`decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop`, line 5802) asserts `resumed.code` is `EXIT_BAD_DECISION` (6) while line 5803 asserts `resumed.json.show` equals `initial.json.show`; `decisions check` exits `0` with `pauseDisplay(file).show` when valid and `6` with `show: []` when invalid.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: a self-contradictory test leaves Task 4 failing and must be corrected via a takeover task so the resume parity test actually verifies exit 0 and matching show output
Default if unanswered: the run waits for you; taken as B when nobody can be asked
