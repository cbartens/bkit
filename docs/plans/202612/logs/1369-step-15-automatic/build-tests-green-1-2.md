Enforced: true
Verdict: CONCERNS
Gaps: 2
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1369-step-15-automatic-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/test-identity.test.ts` "extracts testBlock, computes blockHash, and classifies judgeRed/judgeGreen without importing tests.ts" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/test-identity.test.ts` "computes lineDiff and baselineDiff across edits and missing baselines" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` "parses matrix Type column and classifies e2e in testTier" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/status.test.ts` "refuses hand-written test-replay-receipt and test-proof rows with tests replay owner hints" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/time-split.test.ts` "skips test-replay-receipt and test-proof mark rows and treats load-high test-span rows as wait-only in step timing" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "captures scrubbed bounded failureMessage and failureDetail on tests red" | red | not passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/junit.test.ts` "terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "runs isolated pre-fix replay with safeRelative candidate overlay and dropLandTree cleanup" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "filters build-output directories from worktreeCopy and logs replay copy filtered" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "sweeps dead-PID bkit-replay temp directories scoped to this repo before checkout" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "records tests-replay test-span including load-high contention waitMs" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "resolves takeover chain back to originating task pre-renumbering groupStartSha" | red-not-loaded | passed |
| 4 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "classifies shared-stack and all closed ReplaySkipReason skips with [bkit-tests] diagnostics" | red-not-loaded | passed |
| 4 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "enforces mechanical floor rejecting red-not-loaded, missing, no-report, lint, and vacuous" | red-not-loaded | passed |
| 4 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "seals scrubbed bounded evidence packet with single untrusted fence and short-circuits on live proof" | red-not-loaded | passed |
| 4 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts" | red-not-loaded | passed |
| 4 | `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` "executes batched pre-fix replay and live candidate check end-to-end against a real git worktree" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match" | red-not-loaded | passed |
| 5 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "fails closed with exit 0 and repairable flag on evidenceHash mismatch, failed floor, or live hash drift" | red-not-loaded | passed |
| 5 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "preserves untouched sibling block-hashed proofs while rejecting edited proven tests and checking whole-file hashes when block is null" | red-not-loaded | passed |
| 5 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "emits [bkit-tests] diagnostics and tool-failure friction on malformed reviewer output without aborting Step 15" | red-not-loaded | passed |
| 5 | `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` "clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven" | red | not passed |

## Gaps

- Task 2 `not-green` — "captures scrubbed bounded failureMessage and failureDetail on tests red" failure: expected 2 to be +0 // Object.is equality — Fixable: true — log: TASK 2: `.bkit/core/engine/commands/workflow/tests.test.ts` `captures scrubbed bounded failureMessage and failureDetail on tests red` — not-green — Fixable: true
- Task 5 `not-green` — "clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven" failure: expected [] to include 'history only' — Fixable: true — log: TASK 5: `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` `clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```
     ✓ within one run, a change after the red is touched even when it is committed 366ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 322ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 543ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 390ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 455ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 702ms
   ❯ Step 7 red-failure capture and red-replayed folding (3)
     × captures scrubbed bounded failureMessage and failureDetail on tests red 139ms
     ✓ folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red 280ms
     ✓ invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs 222ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > Step 7 red-failure capture and red-replayed folding > captures scrubbed bounded failureMessage and failureDetail on tests red
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:7647:20
    7645|       "red",
    7646|     );
    7647|     expect(r.code).toBe(0);
       |                    ^
    7648|
    7649|     const rows = fs

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 305 passed (306)
   Start at  15:25:44
   Duration  98.00s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-zCw6K8/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Runner output — `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/test-proof.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/commands/workflow/test-proof.integration.test.ts (2 tests | 1 failed) 5637ms
   ❯ bkit tests replay integration (2)
     ✓ executes batched pre-fix replay and live candidate check end-to-end against a real git worktree 2330ms
     × clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven 3304ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/test-proof.integration.test.ts > bkit tests replay integration > clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven
AssertionError: expected [] to include 'history only'
 ❯ .bkit/core/engine/commands/workflow/test-proof.integration.test.ts:334:29
    332|       const unprovenNames = (green.json?.unproven as Array<{ name: str…
    333|       expect(unprovenNames).not.toContain("catches bug");
    334|       expect(unprovenNames).toContain("history only");
       |                             ^
    335|
    336|       // Original build-tests-red row was never rewritten.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 1 passed (2)
   Start at  15:28:11
   Duration  6.12s (tests 99%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-txku9D/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
