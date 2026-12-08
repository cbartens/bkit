
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers/tmp/1057-final-red-SdpfMP

 ❯ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests | 2 failed) 64ms
   ❯ journal identifier boundaries (2)
     × invalid run identifiers avoid IO while valid identifiers retain engine-call journaling 33ms
     × invalid run identifiers short-circuit explicit status-file lookup 29ms
 ❯ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (3 tests | 3 failed) 958ms
   ❯ ledger selection boundaries (3)
     × missing pathspec spellings leave HEAD and the index unchanged 318ms
     × commits only a literal filename containing pathspec characters 241ms
     × all-months bookkeeping requires an explicit caller allowance 395ms
 ❯ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests | 2 failed) 15ms
   ❯ run caller month boundaries (2)
     × gate refuses an all-months value before Git or CI lookup 10ms
     × revalidate refuses an all-months value before Git or CI lookup 2ms

 Test Files  3 failed (3)
      Tests  7 failed (7)
   Start at  12:41:04
   Duration  2.26s (transform 59%, tests 27%, import 12%, setup 2%)



⎯⎯⎯⎯⎯⎯⎯ Failed Tests 7 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/lib-boundaries.test.ts > journal identifier boundaries > invalid run identifiers avoid IO while valid identifiers retain engine-call journaling
Error: unexpected process access before identifier validation
 ❯ .bkit/core/engine/commands/lib-boundaries.test.ts:53:11
     51|   );
     52|   const process = vi.spyOn(childProcess, "spawnSync").mockImplementati…
     53|     throw new Error("unexpected process access before identifier valid…
       |           ^
     54|   });
     55|   for (const spy of filesystem) spy.mockClear();
 ❯ runGit .bkit/core/engine/commands/lib.ts:1020:15
 ❯ git .bkit/core/engine/commands/lib.ts:1038:15
 ❯ mainCheckoutRoot .bkit/core/engine/commands/lib.ts:1149:18
 ❯ repoRoot .bkit/core/engine/commands/lib.ts:1158:16
 ❯ statusLocation .bkit/core/engine/commands/lib.ts:1228:16
 ❯ Module.resolveActiveRun .bkit/core/engine/commands/lib.ts:577:19
 ❯ .bkit/core/engine/commands/lib-boundaries.test.ts:81:16

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/7]⎯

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
 ❯ .bkit/core/engine/commands/lib-boundaries.test.ts:141:16

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts > ledger selection boundaries > missing pathspec spellings leave HEAD and the index unchanged
AssertionError: expected error to be instance of CommandError

- Expected:
[Function CommandError]

+ Received:
Error {
  "message": "the fixture refused a nonliteral Git selection",
}

 ❯ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts:101:46
     99|     try {
    100|       for (const name of ["*", ":(top)", "docs/*.md", "docs"]) {
    101|         expect(() => commitPath(root, name)).toThrow(CommandError);
       |                                              ^
    102|         expect(boundary.blocked).toEqual([]);
    103|         expect(git(root, "rev-parse", "HEAD")).toBe(beforeHead);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts > ledger selection boundaries > commits only a literal filename containing pathspec characters
Error: the fixture refused a nonliteral Git selection
 ❯ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts:69:15
     67|       if (!literal) {
     68|         blocked.push(argv);
     69|         throw new Error("the fixture refused a nonliteral Git selectio…
       |               ^
     70|       }
     71|     }
 ❯ gitRaw .bkit/core/engine/commands/workflow/ledgers.ts:182:15
 ❯ commitOnePath .bkit/core/engine/commands/workflow/ledgers.ts:1219:15
 ❯ Module.commitBookkeeping .bkit/core/engine/commands/workflow/ledgers.ts:1269:12
 ❯ commitPath .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts:78:3
 ❯ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts:121:16

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts > ledger selection boundaries > all-months bookkeeping requires an explicit caller allowance
AssertionError: expected [Function] to throw error matching /--month/ but got 'unexpected Git lookup before identifi…'

- Expected:
/--month/

+ Received:
"unexpected Git lookup before identifier validation"

 ❯ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts:150:57
    148|     });
    149|     try {
    150|       expect(() => checkOnlyBookkeeping(root, options)).toThrow(/--mon…
       |                                                         ^
    151|       expect(lookup).not.toHaveBeenCalled();
    152|     } finally {

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts > run caller month boundaries > gate refuses an all-months value before Git or CI lookup
AssertionError: expected 1 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 1

 ❯ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts:58:26
     56|     ];
     57|     const refused = await call(root, [...args, "--month=*"]);
     58|     expect(refused.code).toBe(2);
       |                          ^
     59|     expect(refused.error).toContain("--month");
     60|     expect(lookup).not.toHaveBeenCalled();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts > run caller month boundaries > revalidate refuses an all-months value before Git or CI lookup
AssertionError: expected 1 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 1

 ❯ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts:82:26
     80|     ];
     81|     const refused = await call(root, [...args, "--month=*"]);
     82|     expect(refused.code).toBe(2);
       |                          ^
     83|     expect(refused.error).toContain("--month");
     84|     expect(lookup).not.toHaveBeenCalled();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯


Exit: 1
