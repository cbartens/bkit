Enforced: true
Verdict: CONCERNS
Gaps: 3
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
| 3 | `.bkit/core/engine/commands/workflow/junit.test.ts` "terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly" | red | not passed |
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
- Task 3 `not-green` — "terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly" failure: expected [Function] to throw an error — Fixable: true — log: TASK 3: `.bkit/core/engine/commands/workflow/junit.test.ts` `terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly` — not-green — Fixable: true
- Task 5 `not-green` — "clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven" failure: expected 2 to be +0 // Object.is equality — Fixable: true — log: TASK 5: `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` `clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```
+   "build: commits a thing",
+ ]

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:4767:68
    4765|           ];
    4766|         });
    4767|         expect(touched(otherEdit(`${EACH}\n${OTHER.join("\n")}`))).toE…
       |                                                                    ^
    4768|         expect(touched(`${EACH.replace("toBe(1)", "toBe(2)")}\n${OTHER…
    4769|           name,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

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

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  1 failed (1)
      Tests  6 failed | 300 passed (306)
   Start at  15:08:46
   Duration  106.84s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-tdjn4i/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Runner output — `.bkit/core/engine/commands/workflow/junit.test.ts`

```
   ✓ JUnit report symlink containment (3)
     ✓ inventoryJunitReports and readFailureReports skip symlinked xml files and symlinked subdirectories 14ms
     ✓ checkoutRelPath resolves symlinked directories before checking checkout containment 7ms
     ✓ reportFailures skips live and dangling symlinked xml files while preserving recursive order 14ms
   ✓ bkit-gate-changed static lint JUnit integration (1)
     ✓ parses warning-only lint XML from the gate template into non-null failures with file, rule, and scope labels 36ms
   ✓ waitForRoom (7)
     ✓ waitForRoom starts at once while the 1-minute load is below the limit 18ms
     ✓ waitForRoom polls until the load falls below the limit and reports the seconds waited 14ms
     ✓ waitForRoom gives up at the deadline naming the reading, the limit and the seconds waited 18ms
     ✓ waitForRoom writes the waiting note at the first high reading and then once per minute, not on every poll 19ms
     ✓ waitForRoom is skipped under CI=true through the real classify, at maxLoadPerCore 0 and under BKIT_LOAD_CHECKED 35ms
     ✓ resolveLoadBudgetS falls back to 60 on NaN, Infinity or overflowing env digit strings 0ms
     ✓ waitForRoom never passes NaN or Infinity to sleep on a non-finite budget 40ms
   ❯ runTestFile (2)
     ✓ runTestFile honours an explicit budgetS and returns waitedS 23ms
     × terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 431ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/junit.test.ts > runTestFile > terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly
AssertionError: expected [Function] to throw an error
 ❯ .bkit/core/engine/commands/workflow/junit.test.ts:1081:45
    1079|     const childPid = Number(fs.readFileSync(childPidFile, "utf-8").tri…
    1080|     expect(Number.isFinite(childPid)).toBe(true);
    1081|     expect(() => process.kill(childPid, 0)).toThrow();
       |                                             ^
    1082|
    1083|     // High-load wait populates waitMs on lockStatus and lockWaitMs on…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 31 passed (32)
   Start at  15:10:35
   Duration  2.64s (tests 92%, transform 4%, setup 2%, import 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Zws2ww/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Runner output — `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts`

```
> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/test-proof.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/commands/workflow/test-proof.integration.test.ts (2 tests | 1 failed) 10297ms
   ❯ bkit tests replay integration (2)
     ✓ executes batched pre-fix replay and live candidate check end-to-end against a real git worktree 3438ms
     × clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven 6853ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/test-proof.integration.test.ts > bkit tests replay integration > clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/test-proof.integration.test.ts:342:28
    340|       // Zero pending decisions for /bkit-ship.
    341|       const pending = runCli(["decisions", "pending", `--file=${status…
    342|       expect(pending.code).toBe(0);
       |                            ^
    343|       expect(pending.json?.pending).toEqual([]);
    344|     },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 1 passed (2)
   Start at  15:11:28
   Duration  10.95s (tests 99%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-s1YYeV/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
