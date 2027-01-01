Enforced: true
Verdict: CONCERNS
Gaps: 2
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1003-ship-merge-gate-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/counters.test.ts` "routeShipMergeAttempt matches ship.merge frozen limits, grants, extraAttempts, and headless ask suppression" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/runs.test.ts` "runs gate emits next, nextStep, and limitNext for merge, step-3, step-9, regenerate, ask, and failure across all exit codes" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/runs.test.ts` "runs gate prints next ask for every used-up limit with mergeAsk false when ask is off or headless" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/runs.test.ts` "exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row" | red | not passed |
| 2 | `.bkit/core/engine/commands/workflow/runs.test.ts` "runs revalidate exit 21 emits next and limitNext against ship.merge limit" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/prs.test.ts` "prs merge --ship-retry --file emits next and limitNext for merged, revalidate, integrate, ask, and failure" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/prs.test.ts` "prs merge --ship-retry counts the pending attempt and allowance-granted rows against ship.merge" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/prs.test.ts` "prs merge --ship-retry prints reconcileRequired and gate-refusal on revalidate, and next null on exit 80" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "Step 10 routes via runs gate and prs merge next output with zero counters route MERGE_ATTEMPT blocks and fewer than 34 condition lines" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "routes stale bases and refused merges through the bounded integration or validation loop" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "routes late revalidation code and gate seventeen through reconciliation before merge" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "F5: gate code 11 (poll) routes to Step 9 alongside codes 10 and 14" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "Step 10 holds /bkit-debug {FID} as NEXT_STEP on every red-run route to the Failure Path or the Merge Question, and on no other" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` "bounds the re-entry by bkit.workflows.ship.merge through the printed next route, never a local value" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` "one count covers refusals and failed merges: the workflow holds no routing block of its own" | red | not passed |
| 4 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "MERGE_ATTEMPT is granted via counters grant and routed by the engine" | red | passed |

## Gaps

- Task 2 `not-green` — "exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row" failure: Test timed out in 30000ms. If this is a long-running test, pass a timeout value as the last argument or configure it globally with "testTimeout". — Fixable: true — log: TASK 2: `.bkit/core/engine/commands/workflow/runs.test.ts` `exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row` — not-green — Fixable: true
- Task 4 `not-green` — "one count covers refusals and failed merges: the workflow holds no routing block of its own" failure: /"\{BKIT\}" runs gate\b/: expected [ …(3) ] to have a length of 2 but got 3 — Fixable: true — log: TASK 4: `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` `one count covers refusals and failed merges: the workflow holds no routing block of its own` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/workflow/runs.test.ts`

```
 FAIL  .bkit/core/engine/commands/workflow/runs.test.ts > bkit runs gate > exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row
TestTimeoutError: Test timed out in 30000ms.
If this is a long-running test, pass a timeout value as the last argument or configure it globally with "testTimeout".
 ❯ .bkit/core/engine/commands/workflow/runs.test.ts:2182:3
    2180|   );
    2181|
    2182|   it("exit 80 prints next null from runs gate and runs revalidate, and…
       |   ^
    2183|     env({ BKIT_RUNTIME: "LOCAL" });
    2184|     const file = mergeLog();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/runs.test.ts > bkit runs wait > CLI: gh not on PATH exits 80; budget exhausted exits 1
AssertionError: expected 80 to be 1 // Object.is equality

- Expected
+ Received

- 1
+ 80

 ❯ .bkit/core/engine/commands/workflow/runs.test.ts:2759:20
    2757|     fakeGhBin({ "pr-view": ROLLUP() });
    2758|     const r = await cli(tmp(), ["wait", "--pr=7", "--budget-s=2", "--i…
    2759|     expect(r.code).toBe(1);
       |                    ^
    2760|     // Two polls, one real sleep between them: the last poll is not fo…
    2761|     expect(r.json).toMatchObject({ result: "none", attempts: 2, elapse…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 235 passed (237)
   Start at  22:12:42
   Duration  159.51s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-8eOmvj/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Runner output — `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts`

```
     ✓ sets TRIGGER_PR from {PR_OPEN}, never from the Step-1 PUSH_MODE 0ms
     ✓ runs the CI-Dispatch gate on every feature-branch close 0ms
   ✓ bkit-debug.md — Step 11 on dev (7)
     ✓ debug Step 11 on dev waits for and gates the dev CI run 1ms
     ✓ debug Step 11 on dev dispatches by pushed sha 1ms
     ✓ debug Step 11 on dev pushes its own record and re-holds the dispatched head 0ms
     ✓ debug Step 11 on dev releases the lock after the CI wait 1ms
     ✓ debug Step 11 on dev records the close against the pushed sha 3ms
     ✓ debug Step 11 on dev routes a red run to the Failure Path 0ms
     ✓ debug Step 11 on dev sends a refused push or a replay conflict to the Failure Path 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts > bkit-ship.md — Step 10 gate-refusal re-entry is a bounded poll > one count covers refusals and failed merges: the workflow holds no routing block of its own
AssertionError: /"\{BKIT\}" runs gate\b/: expected [ …(3) ] to have a length of 2 but got 3

- Expected
+ Received

- 2
+ 3

 ❯ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts:293:38
    291|     ] as const) {
    292|       const calls = fences(shipMd).filter((f) => command.test(f));
    293|       expect(calls, String(command)).toHaveLength(count);
       |                                      ^
    294|       for (const call of calls) expect(call).toContain(flag);
    295|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 37 passed (38)
   Start at  22:16:08
   Duration  1.07s (setup 41%, tests 40%, transform 9%, import 7%, worker 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-xOsYdV/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
