
> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers

 ❯ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (3 tests | 3 failed) 1109ms
   ❯ ledger selection boundaries (3)
     × missing pathspec spellings leave HEAD and the index unchanged 302ms
     × commits only a literal filename containing pathspec characters 341ms
     × all-months bookkeeping requires an explicit caller allowance 463ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts > ledger selection boundaries > missing pathspec spellings leave HEAD and the index unchanged
AssertionError: expected error to be instance of CommandError

- Expected:
[Function CommandError]

+ Received:
Error {
  "message": "the fixture refused a nonliteral Git selection",
}

 ❯ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts:100:46
     98|     try {
     99|       for (const name of ["*", ":(top)", "docs/*.md", "docs"]) {
    100|         expect(() => commitPath(root, name)).toThrow(CommandError);
       |                                              ^
    101|         expect(boundary.blocked).toEqual([]);
    102|         expect(git(root, "rev-parse", "HEAD")).toBe(beforeHead);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts > ledger selection boundaries > commits only a literal filename containing pathspec characters
Error: the fixture refused a nonliteral Git selection
 ❯ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts:68:15
     66|       if (!literal) {
     67|         blocked.push(argv);
     68|         throw new Error("the fixture refused a nonliteral Git selectio…
       |               ^
     69|       }
     70|     }
 ❯ gitRaw .bkit/core/engine/commands/workflow/ledgers.ts:182:15
 ❯ commitOnePath .bkit/core/engine/commands/workflow/ledgers.ts:1219:15
 ❯ Module.commitBookkeeping .bkit/core/engine/commands/workflow/ledgers.ts:1269:12
 ❯ commitPath .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts:77:3
 ❯ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts:120:16

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts > ledger selection boundaries > all-months bookkeeping requires an explicit caller allowance
AssertionError: expected [Function] to throw error matching /--month/ but got 'unexpected Git lookup before identifi…'

- Expected:
/--month/

+ Received:
"unexpected Git lookup before identifier validation"

 ❯ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts:149:57
    147|     });
    148|     try {
    149|       expect(() => checkOnlyBookkeeping(root, options)).toThrow(/--mon…
       |                                                         ^
    150|       expect(lookup).not.toHaveBeenCalled();
    151|     } finally {

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed (3)
   Start at  12:17:42
   Duration  2.27s (tests 55%, transform 30%, setup 8%, import 7%)

 ELIFECYCLE  Command failed with exit code 1.
