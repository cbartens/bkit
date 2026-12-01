Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202611/1057-ledger-commit-leftovers-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` "subdirectory root checks HEAD ancestors relative to root" | red | failure: expected function to throw an error, but it didn't |
| 7 | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` "non-directory and symlink-loop path ancestors fail with EXIT_STAGE" | red | failure: ENOTDIR: not a directory, lstat '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-literal-boundary-Av6XfX/tracked.md/child.md' |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts

Found 0 warnings and 0 errors.
Finished in 152ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers

 ❯ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (5 tests | 2 failed) 855ms
   ❯ ledger selection boundaries (5)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 120ms
     ✓ commits only a literal filename containing pathspec characters 443ms
     ✓ all-months bookkeeping requires an explicit caller allowance 110ms
     × subdirectory root checks HEAD ancestors relative to root 118ms
     × non-directory and symlink-loop path ancestors fail with EXIT_STAGE 64ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts > ledger selection boundaries > subdirectory root checks HEAD ancestors relative to root
AssertionError: expected function to throw an error, but it didn't
 ❯ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts:178:51
    176|     const beforeIndex = fs.readFileSync(index);
    177|     for (const name of ["parent/child.md", "parent/deeper/child.md"]) {
    178|       expect(() => commitPath(replacedSub, name)).toThrow(CommandError…
       |                                                   ^
    179|       expect(() => commitPath(replacedSub, name)).toThrow(/ancestor/);
    180|       expect(git(replacedRoot, "rev-parse", "HEAD")).toBe(beforeHead);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts > ledger selection boundaries > non-directory and symlink-loop path ancestors fail with EXIT_STAGE
Error: ENOTDIR: not a directory, lstat '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-literal-boundary-Av6XfX/tracked.md/child.md'
 ❯ commitOnePath .bkit/core/engine/commands/workflow/ledgers.ts:1222:19
    1220|   const tracked = gitRaw(root, ["--literal-pathspecs", "ls-files", "-z…
    1221|   const headEntry = gitRaw(root, ["--literal-pathspecs", "ls-tree", "-…
    1222|   const stat = fs.lstatSync(abs, { throwIfNoEntry: false });
       |                   ^
    1223|   if (
    1224|     tracked.status !== 0 ||
 ❯ commitBookkeeping .bkit/core/engine/commands/workflow/ledgers.ts:1304:12
 ❯ commit .bkit/core/engine/commands/workflow/ledgers.ts:1504:8
 ❯ Object.run .bkit/core/engine/commands/workflow/ledgers.ts:947:21
 ❯ runCommand .bkit/core/engine/commands/lib.ts:988:29
 ❯ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts:227:26

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 3 passed (5)
   Start at  20:30:18
   Duration  981ms (tests 93%, import 3%, transform 3%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-zXiDGr/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
