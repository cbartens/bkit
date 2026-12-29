Verdict: PASS

<!-- verdict:end -->

# Test Proof Review

## Proofs

### Task 2 — `.bkit/core/engine/commands/workflow/decisions.test.ts` :: `apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)`

- **Proof:** REPLAY_PROVEN
- **evidenceHash:** e3069521d990b923b3f716edfb2e14e005d92989881be7ea23f448583201c122
- **failingAssertion:** AssertionError: expected +0 to be 4 // Object.is equality at .bkit/core/engine/commands/workflow/decisions.test.ts:8584:39 (expect(refused.code, refused.err).toBe(EXIT_HARD_BLOCKERS))
- **rationale:** Pre-fix replay at 6bda54459db1217d5df5fdfe682deaddb1d01d78 passed setup (decisions counts exited 0) and failed at line 8584 when attended decisions apply --by=worker --point=build.verify returned exit 0 instead of EXIT_HARD_BLOCKERS (4) for an undecided UNPROVEN pause, directly exercising Task 2's fails on clause. The live test on disk matches testDiff verbatim and candidatePassed is true, proving the full attended-refusal, settled-noop, PLAN_REVIEW under build.plan.ask: false, and headless Accept (assumed) contract.
