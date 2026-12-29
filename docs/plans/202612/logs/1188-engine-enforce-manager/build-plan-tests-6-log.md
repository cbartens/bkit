Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 25: failVerb status resolution and EXIT_ESCALATE_HANDOFF (8) from .bkit/core/engine/commands/workflow/workflows.ts:601-636
SOURCE — TASK 26: grantCommandFilePath and checkEscalateCap from .bkit/core/engine/commands/workflow/counters.ts:261-275
SOURCE — TASK 26: failVerb checkEscalateCap call from .bkit/core/engine/commands/workflow/workflows.ts:614
WROTE — TASK 26: `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate emits a cwd-relative --file path in grantCommand that succeeds when run from a checkout subdirectory`
SOURCE — TASK 27: scrubSecrets and TOKEN_SHAPES from .bkit/core/engine/commands/workflow/workflows.ts:404-452
SOURCE — TASK 27: scrubFailureFiles from .bkit/core/engine/commands/workflow/workflows.ts:467-573
WROTE — TASK 27: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log`
SOURCE — TASK 28: ENGINE_ROW_TYPES from .bkit/core/engine/ledgers/status.ts:696-700
SOURCE — TASK 28: status row ENGINE_ROW_TYPES refusal from .bkit/core/engine/commands/workflow/status.ts:1218-1222
WROTE — TASK 28: `.bkit/core/engine/commands/workflow/status.test.ts` `refuses engine-only allowance-granted row type via status row`
SOURCE — TASK 29: tsCompare, activeRunStatusRows, and managerUnstickEpisodes from .bkit/core/engine/ledgers/status.ts:553-693
WROTE — TASK 29: `.bkit/core/engine/ledgers/status.test.ts` `activeRunStatusRows and managerUnstickEpisodes keep chronological order across rows lacking or carrying unparseable timestamps`
WROTE — TASK 29: `.bkit/core/engine/commands/workflow/counters.test.ts` `counters grant for escalate rejects out-of-order owner-answer even when a row without at sits between pause and answer`
WROTE — TASK 25: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree`
WROTE — TASK 26: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree`
