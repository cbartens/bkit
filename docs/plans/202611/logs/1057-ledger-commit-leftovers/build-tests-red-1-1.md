Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202611/1057-ledger-commit-leftovers-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` "missing pathspec spellings leave HEAD and the index unchanged" | red | failure: the fixture needs the original spawn implementation |
| 1 | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` "commits only a literal filename containing pathspec characters" | red | failure: the fixture needs the original spawn implementation |
| 2 | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` "all-months bookkeeping requires an explicit caller allowance" | red | failure: expected [Function] to throw error matching /--month/ but got 'unexpected Git lookup before identifi…' |
| 2 | `.bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts` "gate refuses an all-months value before Git or CI lookup" | red | failure: fixture external lookup boundary |
| 2 | `.bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts` "revalidate refuses an all-months value before Git or CI lookup" | red | failure: fixture external lookup boundary |
| 3 | `.bkit/core/engine/commands/lib-boundaries.test.ts` "invalid run identifiers avoid IO while valid identifiers retain engine-call journaling" | red | failure: unexpected process access before identifier validation |
| 3 | `.bkit/core/engine/commands/lib-boundaries.test.ts` "invalid run identifiers short-circuit explicit status-file lookup" | red | failure: unexpected filesystem access before identifier validation |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers

 ❯ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (3 tests | 3 failed) 883ms
   ❯ ledger selection boundaries (3)
     × missing pathspec spellings leave HEAD and the index unchanged 433ms
     × commits only a literal filename containing pathspec characters 207ms
     × all-months bookkeeping requires an explicit caller allowance 240ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts > ledger selection boundaries > missing pathspec spellings leave HEAD and the index unchanged
Error: the fixture needs the original spawn implementation
 ❯ literalBoundary .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts:54:34
     52| function literalBoundary() {
     53|   const spawn = vi.mocked(childProcess.spawnSync).getMockImplementatio…
     54|   if (spawn === undefined) throw new Error("the fixture needs the orig…
       |                                  ^
     55|   const blocked: string[][] = [];
     56|   const selected: string[][] = [];
 ❯ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts:96:22

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts > ledger selection boundaries > commits only a literal filename containing pathspec characters
Error: the fixture needs the original spawn implementation
 ❯ literalBoundary .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts:54:34
     52| function literalBoundary() {
     53|   const spawn = vi.mocked(childProcess.spawnSync).getMockImplementatio…
     54|   if (spawn === undefined) throw new Error("the fixture needs the orig…
       |                                  ^
     55|   const blocked: string[][] = [];
     56|   const selected: string[][] = [];
 ❯ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts:117:24

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts > ledger selection boundaries > all-months bookkeeping requires an explicit caller allowance
AssertionError: expected [Function] to throw error matching /--month/ but got 'unexpected Git lookup before identifi…'

- Expected:
/--month/

+ Received:
"unexpected Git lookup before identifier validation"

 ❯ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts:148:57
    146|     });
    147|     try {
    148|       expect(() => checkOnlyBookkeeping(root, options)).toThrow(/--mon…
       |                                                         ^
    149|       expect(lookup).not.toHaveBeenCalled();
    150|     } finally {

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed (3)
   Start at  12:16:28
   Duration  2.36s (tests 49%, transform 40%, import 7%, setup 3%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-wjcINt/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers

 ❯ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests | 2 failed) 17ms
   ❯ run caller month boundaries (2)
     × gate refuses an all-months value before Git or CI lookup 13ms
     × revalidate refuses an all-months value before Git or CI lookup 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts > run caller month boundaries > gate refuses an all-months value before Git or CI lookup
Error: fixture external lookup boundary
 ❯ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts:40:13
     38|     const root = fixture();
     39|     const lookup = vi.spyOn(childProcess, "spawnSync").mockImplementat…
     40|       throw new Error("fixture external lookup boundary");
       |             ^
     41|     });
     42|     const args = [
 ❯ runGit .bkit/core/engine/commands/lib.ts:1020:15
 ❯ git .bkit/core/engine/commands/lib.ts:1038:15
 ❯ checkoutRoot .bkit/core/engine/commands/workflow/runs.ts:121:39
 ❯ Object.runGate [as run] .bkit/core/engine/commands/workflow/runs.ts:2434:16
 ❯ Module.runCommand .bkit/core/engine/commands/lib.ts:982:29
 ❯ call .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts:27:22
 ❯ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts:49:27

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts > run caller month boundaries > revalidate refuses an all-months value before Git or CI lookup
Error: fixture external lookup boundary
 ❯ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts:61:13
     59|     const root = fixture();
     60|     const lookup = vi.spyOn(childProcess, "spawnSync").mockImplementat…
     61|       throw new Error("fixture external lookup boundary");
       |             ^
     62|     });
     63|     const args = [
 ❯ runTool .bkit/core/engine/commands/lib.ts:1079:15
 ❯ resolveOwnerRepo .bkit/core/engine/commands/workflow/repo.ts:34:14
 ❯ isForeignRepo .bkit/core/engine/commands/workflow/runs.ts:1943:27
 ❯ Object.runRevalidate [as run] .bkit/core/engine/commands/workflow/runs.ts:2817:19
 ❯ Module.runCommand .bkit/core/engine/commands/lib.ts:982:29
 ❯ call .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts:27:22
 ❯ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts:73:27

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed (2)
   Start at  12:16:33
   Duration  1.65s (transform 79%, import 18%, setup 2%, tests 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-5aRCVs/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/lib-boundaries.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/lib-boundaries.test.ts

```

## Runner output — `.bkit/core/engine/commands/lib-boundaries.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/lib-boundaries.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers

 ❯ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests | 2 failed) 58ms
   ❯ journal identifier boundaries (2)
     × invalid run identifiers avoid IO while valid identifiers retain engine-call journaling 34ms
     × invalid run identifiers short-circuit explicit status-file lookup 23ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/lib-boundaries.test.ts > journal identifier boundaries > invalid run identifiers avoid IO while valid identifiers retain engine-call journaling
Error: unexpected process access before identifier validation
 ❯ .bkit/core/engine/commands/lib-boundaries.test.ts:53:11
     51|   );
     52|   const process = vi.spyOn(childProcess, "spawnSync").mockImplementati…
     53|     throw new Error("unexpected process access before identifier valid…
       |           ^
     54|   });
     55|   return {
 ❯ runGit .bkit/core/engine/commands/lib.ts:1020:15
 ❯ git .bkit/core/engine/commands/lib.ts:1038:15
 ❯ mainCheckoutRoot .bkit/core/engine/commands/lib.ts:1149:18
 ❯ repoRoot .bkit/core/engine/commands/lib.ts:1158:16
 ❯ statusLocation .bkit/core/engine/commands/lib.ts:1228:16
 ❯ Module.resolveActiveRun .bkit/core/engine/commands/lib.ts:577:19
 ❯ .bkit/core/engine/commands/lib-boundaries.test.ts:79:16

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/lib-boundaries.test.ts > journal identifier boundaries > invalid run identifiers short-circuit explicit status-file lookup
Error: unexpected filesystem access before identifier validation
 ❯ Module.<anonymous> .bkit/core/engine/commands/lib-boundaries.test.ts:49:13
     47|   const filesystem = methods.map((name) =>
     48|     vi.spyOn(fs, name).mockImplementation(() => {
     49|       throw new Error("unexpected filesystem access before identifier …
       |             ^
     50|     }),
     51|   );
 ❯ inProgressWorkflow .bkit/core/engine/commands/lib.ts:517:11
 ❯ Module.resolveActiveRun .bkit/core/engine/commands/lib.ts:560:22
 ❯ .bkit/core/engine/commands/lib-boundaries.test.ts:139:16

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed (2)
   Start at  12:16:37
   Duration  299ms (tests 34%, transform 28%, import 22%, setup 15%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-UJlRKw/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
