
> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/ci/ci.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers

 ❯ .bkit/core/engine/commands/ci/ci.test.ts (103 tests | 1 failed) 44447ms
   ❯ bkit ci slop — interrupted (1)
     × removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 349ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/ci/ci.test.ts > bkit ci slop — interrupted > removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/commands/ci/ci.test.ts:596:34
    594|       });
    595|       expect(res.stdout).not.toContain("returned");
    596|       expect(diedOfSigterm(res)).toBe(true);
       |                                  ^
    597|       expectCleaned(cwd);
    598|     },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 380 passed (381)
   Start at  12:37:13
   Duration  45.14s (tests 97%, transform 1%, import 1%)

 ELIFECYCLE  Command failed with exit code 1.
