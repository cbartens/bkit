Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202611/1129-tighten-design-plan-plan.md
Group: 1
Verify attempt: 1

**Q1 — Task 2:** The new shared-wording sync is complete and passes sync checks, but the new test written for it fails because of a mistake in the test itself (it checks one rule in isolation against the entire repository, which makes every other shared rule look unlisted). Code-fix steps are not allowed to rewrite a planned test directly, so the fix step stopped with a block (`BLOCKED — Gap 1`: `.bkit/instructions.md` and all 9 prompt carriers are synced and `instructions.ts` exits 0, but line 354 of `.bkit/core/engine/tools/instructions.test.ts` in `plan-runbook-tasks requires packing groups within caps` calls `checkClauses([entry], CORPUS)` with a one-clause array against the full `CORPUS`, causing `unlistedShared` to flag 855 unrelated shared sentences as `clause: "(none)"`). Should we schedule a takeover fix task so the test-writing agent rewrites that assertion properly?
A) Fix now — one more fix round runs before the build moves on (adds a takeover task so the test-writing agent fixes the assertion in `.bkit/core/engine/tools/instructions.test.ts` to check `entry.name` findings or pass the full `CLAUSES` array)
B) Accept — the item is recorded as accepted and the build moves on (leaves the failing test as-is, which will still fail when the full test suite runs in Step 12)
Recommended: A) Fix now — the production change is already complete and synced, and fixing the broken test assertion via a takeover task is the only way to get a green test suite without bypassing tests
Default if unanswered: the run waits for you; taken as A when nobody can be asked

Owner (2026-12-01):
> A
