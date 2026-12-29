Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/952-stats-split-build-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 7 | `.bkit/core/engine/commands/lib.test.ts` "readLockStatus parses wait_ms, held_ms and slots and keeps outcome=acquired as gate" | red | passed |
| 7 | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` "run writes wait_ms, held_ms and slots to LOCAL_STACK_LOCK_STATUS_FILE across acquired, gave-up, refused and held-too-long runs" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/junit.test.ts` "appendTestSpan is a silent no-op when no IN_PROGRESS workflow run exists" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "records test-span lockWaitMs on an exit-75 give-up and testMs plus lockWaitMs on the retry" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts" | red | not passed |
| 9 | `.bkit/core/engine/install/modules/core.integration.test.ts` "replaces unedited v6.2.0 and v6.3.0 bkit-machine-lock.sh copies idempotently with dry-run parity" | red | passed |
| 9 | `.bkit/core/engine/install/modules/core.integration.test.ts` "keeps consumer-edited v6.2.0 and v6.3.0 bkit-machine-lock.sh copies lacking wait_ms= and prints the merge warning" | red | passed |

## Gaps

- Task 8 `not-green` — "records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts" failure: [bkit-tests] bkit tests red --group=1 requires an unconsumed build-plan-tests step-done row for group 1 in the active build run : expected 2 to be +0 // Object.is equality — Fixable: true — log: TASK 8: `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`

```
   ✓ bkit tests jump (3)
     ✓ tests jump moves a waiting run to the front of the tests line 3176ms
     ✓ tests jump refuses a run name no waiting run carries 1676ms
     ✓ tests jump refuses a run name two waiting runs share 566ms
   ✓ bkit tests helper progress through a symlinked checkout (1)
     ✓ helper progress credits a verified lock wait when checkout is passed through a symlink 3678ms
   ❯ test-span and test-run timing rows across workflow commands (2)
     ✓ records test-span lockWaitMs on an exit-75 give-up and testMs plus lockWaitMs on the retry 1794ms
     × records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts 1330ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts > test-span and test-run timing rows across workflow commands > records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts
AssertionError: [bkit-tests] bkit tests red --group=1 requires an unconsumed build-plan-tests step-done row for group 1 in the active build run
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:988:36
    986|       "--log=logs/red.md",
    987|     ]);
    988|     expect(red.status, red.stderr).toBe(0);
       |                                    ^
    989|     expect(spansNow().length).toBeGreaterThan(afterChangedCount);
    990|     expect(spansNow().at(-1)).toMatchObject({ type: "test-span", lockW…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 25 passed (26)
   Start at  02:32:29
   Duration  40.99s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Bry1vT/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
