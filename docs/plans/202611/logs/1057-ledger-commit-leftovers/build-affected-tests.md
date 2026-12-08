
> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/lib.test.ts .bkit/core/engine/commands/ci/ci.test.ts .bkit/core/engine/commands/workflow/runs.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts (145 tests | 1 failed) 46211ms
   ❯ bkit ledgers commit --path (8)
     × refuses removed directories and staged directory replacements without changing the index 242ms
 ❯ .bkit/core/engine/commands/ci/ci.test.ts (103 tests | 1 failed) 61399ms
   ❯ bkit ci slop — interrupted (1)
     × removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 851ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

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

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > bkit ledgers commit --path > refuses removed directories and staged directory replacements without changing the index
AssertionError: expected 4 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 4

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:662:26
    660|     const beforeIndex = fs.readFileSync(index);
    661|     const removed = await run(r, args(r, "--mode=commit", `--path=${di…
    662|     expect(removed.code).toBe(7);
       |                          ^
    663|     expect(fs.readFileSync(index)).toEqual(beforeIndex);
    664|     put(r, dir, "file replacement\n");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  2 failed | 3 passed (5)
      Tests  2 failed | 690 passed (692)
   Start at  12:34:15
   Duration  108.64s (tests 97%, transform 2%, import 1%)

 ELIFECYCLE  Command failed with exit code 1.
