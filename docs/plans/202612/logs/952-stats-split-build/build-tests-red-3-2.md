Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 1

<!-- verdict:end -->

# Tests Red — group 3, attempt 2

Plan: `docs/plans/202612/952-stats-split-build-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 8 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts" | vacuous | "records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts" passes at its red, so it proves nothing |
| 11 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts" | taken-over | taken over from TASK 8 and passing after its rewrite: changed hands, not proven failing |

## Gaps

- TASK 8 `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts" `vacuous` — "records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts" passes at its red, so it proves nothing

## Lint output — `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 179ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

 ✓ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts (26 tests) 32885ms
   ✓ tests lock through a consumer's wrapped gate (15)
     ✓ a wrapped gate that runs another wrapped gate runs the inner one unlocked, never waiting on itself 1746ms
     ✓ tests run --file appends no test-run row when it exits 81 on a held tests lock 846ms
     ✓ tests changed exits 81 naming the holder when its wrapped gate gives up on the tests lock 899ms
     ✓ tests changed with an unwritable lock dir exits 4 naming the path 845ms
     ✓ tests run waits for a held tests lock and runs the gate once the holder finishes 1303ms
     ✓ a real lock wait through bkit tests run exits 81 and names the holder 1753ms
     ✓ tests run holds the tests lock for the whole gate, so a second tests run waits 1859ms
     ✓ tests red runs its test file without waiting for a held tests lock 1385ms
     ✓ tests run under CI=true never waits on a held tests lock 1521ms
     ✓ tests run under CI=1 never waits on a held tests lock 933ms
     ✓ tests run with an unwritable lock dir exits 4 naming the path 673ms
     ✓ tests run exits 4 naming the queue folder when a regular file blocks it 549ms
     ✓ tests run with --lock-wait-s=0 exits 81 at once against a held lock 608ms
     ✓ a gate that itself exits 75 is a FAIL verdict, not a lock wait 577ms
     ✓ the gate runs with BKIT_TEST_WORKERS and LOCAL_STACK_LOCK_OWNER_tests set, and a nested run --lock tests inside it does not wait 697ms
   ✓ bkit tests helper progress (2)
     ✓ helper progress observes its exact live waiter and then running work 2283ms
     ✓ helper progress preserves duplicate-name uncertainty and unrelated lock owners 2390ms
   ✓ helper progress state protection (3)
     ✓ preserves unrelated files and expires damaged owned snapshots 644ms
     ✓ observes a unique helper identity through the real changed-files gate 1343ms
     ✓ charges an unavailable queue observation before a later verified wait 1540ms
   ✓ bkit tests jump (3)
     ✓ tests jump moves a waiting run to the front of the tests line 1856ms
     ✓ tests jump refuses a run name no waiting run carries 983ms
   ✓ bkit tests helper progress through a symlinked checkout (1)
     ✓ helper progress credits a verified lock wait when checkout is passed through a symlink 2041ms
   ✓ test-span and test-run timing rows across workflow commands (2)
     ✓ records test-span lockWaitMs on an exit-75 give-up and testMs plus lockWaitMs on the retry 849ms
     ✓ records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts 2459ms

 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  03:10:13
   Duration  33.07s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-JIeIRB/junit.xml
```
