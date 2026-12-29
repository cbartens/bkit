Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/907-fix-loops-drop-plan.md
Group: 1
Verify attempt: 2

**Q2 — Task 1:** Should we add a takeover task to rewrite the locked planned test fixture that uses invalid decision-file syntax (`Gate: verify`, `## Q2`, `- **A)`) before `pauseDisplay` runs in `.bkit/core/engine/commands/workflow/decisions.test.ts` (`decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly`)?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: Completeness over shortcuts requires fixing the defective planned test fixture via a takeover task so `decisions counts` and `pauseDisplay` are verified cleanly.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 2:** Should we add a takeover task to widen the fixed 1500-character slice window in the locked planned test so it reaches Step 9 sub-step 3 Context (`Repeat tests`) in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` (`workflows pass Repeat tests without Strategy, --strategy, or --require=strategy`)?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: Completeness over shortcuts requires widening the slice window via a takeover task so workflow `Repeat tests` routing is verified cleanly.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q4 — Task 4:** Should we add a takeover task to narrow the possibly-undefined array access (`TS18048`) in the locked planned test in `.bkit/core/engine/commands/workflow/run-facts.test.ts` (`buildBlock omits strategy from gapsRemediate entries`) so `pnpm bkit:typecheck:tests` passes?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: Completeness over shortcuts requires fixing the TypeScript strict-null error via a takeover task so test typechecking passes.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q5 — Task 5:** Should we re-verify the static gate (`pnpm bkit:gate:static`) once the `run-facts.test.ts` takeover clears `pnpm bkit:typecheck:tests`?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: Completeness over shortcuts requires confirming `pnpm bkit:gate:static` passes after the test typecheck fix lands.
Default if unanswered: the run waits for you; taken as B when nobody can be asked
