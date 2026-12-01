
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers/tmp/1057-pending-mutation-epelT5

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (133 tests | 1 failed | 132 skipped) 154ms
   ❯ bkit decisions apply --by=owner and pending (11)
     × pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 151ms

 Test Files  1 failed (1)
      Tests  1 failed | 132 skipped (133)
   Start at  12:36:59
   Duration  2.96s (transform 79%, import 14%, tests 6%, setup 1%)



⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=owner and pending > pending refuses an invalid slug before decision lookup and leaves the fixture unchanged
Error: unexpected decision lookup
 ❯ Module.<anonymous> .bkit/core/engine/commands/workflow/decisions.test.ts:1140:13
    1138|     const statusBefore = fs.readFileSync(statusFile);
    1139|     const lookup = vi.spyOn(fs, "readdirSync").mockImplementation(() =…
    1140|       throw new Error("unexpected decision lookup");
       |             ^
    1141|     });
    1142|     let r;
 ❯ decisionFiles .bkit/core/engine/commands/workflow/decisions.ts:310:10
 ❯ Object.run .bkit/core/engine/commands/workflow/decisions.ts:901:27
 ❯ Module.runCommand .bkit/core/engine/commands/lib.ts:988:29
 ❯ run .bkit/core/engine/commands/workflow/decisions.test.ts:32:22
 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:1144:17

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


Exit: 1
