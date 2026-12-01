Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 6: commitOnePath HEAD ancestor check and BookkeepingResult.outcome from .bkit/core/engine/commands/workflow/ledgers.ts:1199 and :1232.
SOURCE — TASK 6: CommandError(EXIT_STAGE) ancestor refusal message from .bkit/core/engine/commands/workflow/ledgers.ts:94 and :1240.
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` `subdirectory root checks HEAD ancestors relative to root`
SOURCE — TASK 7: fs.lstatSync call and EXIT_STAGE (4) from .bkit/core/engine/commands/workflow/ledgers.ts:94 and :1222.
SOURCE — TASK 7: runCommand CommandError handling and [bkit-ledgers] stderr tag from .bkit/core/engine/commands/lib.ts:896 and :992 and .bkit/core/engine/commands/workflow/ledgers.ts:882.
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` `non-directory and symlink-loop path ancestors fail with EXIT_STAGE`
