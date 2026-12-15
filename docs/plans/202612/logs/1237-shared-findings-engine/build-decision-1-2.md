Question: VERIFY_GAPS
From: holistic
Pause step: 10
Plan: docs/plans/202612/1237-shared-findings-engine-plan.md
Holistic attempt: 4

**Q2 — Task 9:** Should we refresh the capability graph now so the drift check passes? Adding the identifier helper in Task 27 changed the symbol count and module edge count, so `pnpm bkit:graph:check` exits 1 against `docs/capabilities.md` (`n_bkit_core_engine_commands` 2568→2569, `n_bkit_core_engine_commands_workflow_review` 24→25, plus edge to `n_bkit_core_engine_commands_lib`).
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: refreshes `docs/capabilities.md` so `pnpm bkit:graph:check` passes and satisfies Task 9
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Stale Round-1 rejected check trapping Step 15 after Round 2 passes:** Should we fix the stale-evidence check so a Round-1 rejected finding does not permanently trap Step 15 after Round 2 passes without re-raising it? In `.bkit/core/engine/commands/workflow/review.ts`, `foldedStepSnapshot` folds Round-1 findings into Round 2 and `priorStale = checkStaleEvidence(unsupersededPriorRejectedChecks)` still invalidates the Round-1 `rejected` check after Round-1 fixes edit `evidence.files`, flipping it to `unsettledHigh` permanently even after Round 2 reviews the widened diff and passes without re-raising it (contradicting `summary-findings.ts`).
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: prevents an unresolvable Step 15 `UNSETTLED` trap after Round 2 passes cleanly
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q4 — Multi-round unsettled finding verdict inconsistency in run-facts.ts:** Should we align `build.challenge.verdict` in run facts with multi-round folding so it matches `review open` and `buildSummary`? In `.bkit/core/engine/commands/workflow/run-facts.ts`, `buildBlock` computes `build.challenge.verdict` only on `lastOf("build-challenge")`, reporting `PASS` when Round 1 leaves an unsettled HIGH/CRITICAL finding and Round 2 finishes `PASS` with `[]`, whereas `review.ts` and `summary.ts` evaluate findings across all active-run challenge rounds.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: restores shared-state verdict consistency across `run-facts.ts`, `review.ts`, and `summary.ts`
Default if unanswered: the run waits for you; taken as B when nobody can be asked
