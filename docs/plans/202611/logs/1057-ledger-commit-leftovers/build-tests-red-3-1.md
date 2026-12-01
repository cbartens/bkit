Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202611/1057-ledger-commit-leftovers-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 8 | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` "subdirectory root refuses tracked or staged file ancestors at or above root" | red | failure: expected undefined to be an instance of CommandError |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts

Found 0 warnings and 0 errors.
Finished in 351ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers

 ❯ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests | 1 failed) 4721ms
   ❯ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 504ms
     ✓ commits only a literal filename containing pathspec characters 1545ms
     ✓ all-months bookkeeping requires an explicit caller allowance 359ms
     ✓ subdirectory root checks HEAD ancestors relative to root 1207ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 265ms
     × subdirectory root refuses tracked or staged file ancestors at or above root 838ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts > ledger selection boundaries > subdirectory root refuses tracked or staged file ancestors at or above root
AssertionError: expected undefined to be an instance of CommandError
 ❯ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts:311:24
    309|           thrown = err;
    310|         }
    311|         expect(thrown).toBeInstanceOf(CommandError);
       |                        ^
    312|         expect(thrown).toMatchObject({
    313|           code: EXIT_STAGE,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
   Start at  23:06:09
   Duration  5.20s (tests 96%, import 2%, transform 2%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-8SZCwt/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
