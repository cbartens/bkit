Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 21: debugAttempt (runNumber) from .bkit/core/engine/ledgers/status.ts:933
SOURCE — TASK 21: debugStart (debugAttempt, debugMode) from .bkit/core/engine/commands/workflow/status.ts:381
SOURCE — TASK 21: routeFile from .bkit/core/engine/commands/workflow/status.ts:466
SOURCE — TASK 21: statusLocation from .bkit/core/engine/commands/lib.ts:1374
PASSES — TASK 21: `.bkit/core/engine/commands/workflow/status.test.ts` `status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout`: Task 18 production code in `.bkit/core/engine/commands/lib.ts` (`statusLocation`) and `.bkit/core/engine/commands/workflow/status.ts` (`routeFile`/`debugStart`) is already on the branch and resolves the external linked worktree `status.jsonl` with `debugAttempt: 3` and `debugMode: "SOAK"`
