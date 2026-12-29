Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/952-stats-split-build-plan.md
Group: 7
Verify attempt: 1

**Q1 — Task 25:** One planned unit test for ignoring non-`tests` lock status files failed because it asserted that a non-`tests` lock returns a `null` lock outcome, whereas the lock classifier returns `"gate"` for any absent or non-`tests` lock (`junit.test.ts` `underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files`). The production gating across `junit.ts`, `branches.ts`, `tests.ts`, `tests-changed.ts`, and `tests-base.ts` is already in place. Should we add a takeover task to rewrite that test assertion to expect `"gate"` so the test proves non-`tests` lock status files are ignored and passes?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: accepting a failing planned test breaks completeness over shortcuts, whereas a takeover task corrects the impossible `null` assertion to `"gate"` and proves the non-`tests` lock gating end to end
Default if unanswered: the run waits for you; taken as B when nobody can be asked
