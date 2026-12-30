Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 23: `guardFiles` (non-empty string list of the files the question's title and text name, absent otherwise) from .bkit/core/engine/commands/workflow/decisions.ts:2563
SOURCE — TASK 23: read of `guardFiles` for a row with `file` and `q` from .bkit/core/engine/commands/workflow/summary.ts:606
PASSES — TASK 23: `.bkit/core/engine/commands/workflow/summary.test.ts` `workflows summary keeps the guard FAIL after the build is started again`: `earlierGuardFix` reads `r.guardFiles` for the earlier run's row (.bkit/core/engine/commands/workflow/summary.ts:606, Task 22). It turns red if that read is replaced by `[]`: `approved` is then empty and the summary after the restart no longer reads FAIL.
SOURCE — TASK 24: `guardFiles` from .bkit/core/engine/commands/workflow/decisions.ts:2563
PASSES — TASK 24: `.bkit/core/engine/commands/workflow/summary.test.ts` `an earlier manager answer whose reason alone names a guard file does not fail the next summary`: .bkit/core/engine/commands/workflow/summary.ts:603 (Task 22) judges a row with a place by `guardFiles` alone. The `asked` assertions turn red if the read of `r.guardFiles` is removed; the `mentioned` assertions turn red if the `place === undefined` condition is removed so that such a row's `reason` is read for guard files.
