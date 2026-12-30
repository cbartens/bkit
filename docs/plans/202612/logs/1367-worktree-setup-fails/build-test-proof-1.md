Verdict: CONCERNS

<!-- verdict:end -->

# Test Proof Review

## Proofs

### Task 7 — `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` :: `an install does not repeat when a package's node_modules is a link to a folder outside the worktree`

- **Proof:** OWNER_REQUIRED
- **evidenceHash:** feb3aaed7fbf9b7c3bce040e32ebf8f4448ade7c4e607f615a7e4ab1f323eab0
- **failingAssertion:** none
- **rationale:** The packet shows `replayStatus: skipped` (no-safe-base), `candidatePassed: false` and `originalRedState: missing`, and the live test file holds no test with this name, so nothing proves the `fails on` clause (a second call when `packages/app/node_modules` links outside the worktree). `install` in `worktrees.ts` checks only the worktree's root `node_modules`, so it still repeats in this case; the owner accepted that behaviour on 2026-12-29 (Q25 A in `build-decision-1-3.md`), an answer that does not mention this planned test.
