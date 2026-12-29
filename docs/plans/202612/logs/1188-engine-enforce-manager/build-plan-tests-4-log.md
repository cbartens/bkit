Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 15: EXIT.USAGE=2 from .bkit/core/engine/commands/lib.ts:42
SOURCE — TASK 15: failVerb fid/worktree lookup from .bkit/core/engine/commands/workflow/workflows.ts:574-608
WROTE — TASK 15: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail rejects path-traversal --fid before resolving worktree or escalate settings`
SOURCE — TASK 16: closeWorkflow unstickCandidateRows filter from .bkit/core/engine/commands/workflow/workflows.ts:1673-1681
SOURCE — TASK 16: runStatusRows filter from .bkit/core/engine/commands/workflow/run-facts.ts:126-130
SOURCE — TASK 16: Manager Unsticks format from .bkit/core/engine/commands/workflow/summary.ts:780-801
SOURCE — TASK 17: isManagedRun from .bkit/core/engine/commands/lib.ts:1207-1219
SOURCE — TASK 17: guardManaged from .bkit/core/hooks/guardrails-context.js:32-49
WROTE — TASK 16: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows`
WROTE — TASK 17: `.bkit/core/engine/commands/workflow/workflows.test.ts` `isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories`
SOURCE — TASK 18: computeUnstickStats from .bkit/core/engine/commands/analysis.ts:698-734
WROTE — TASK 18: `.bkit/core/engine/commands/analysis.test.ts` `computeUnstickStats skips null, non-array list, missing string fields, and non-finite unsticks payloads without throwing or poisoning totals`
SOURCE — TASK 19: invalidEscalateSettings and readEscalateSetting from .bkit/core/engine/shared/settings.ts:382-434
WROTE — TASK 19: `.bkit/core/engine/shared/settings.test.ts` `invalidEscalateSettings flags partial escalate blocks missing ask or maxEscalate`
