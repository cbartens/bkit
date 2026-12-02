Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 1: EXIT_REFUSED = 3, EXIT_MERGE_CONFLICT = 11, EXIT_HAND_RESOLVE = 24 from .bkit/core/engine/commands/workflow/branches.ts:112
SOURCE — TASK 1: DevMerge outcome ("merged" | "current" | "pending" | "refused") from .bkit/core/engine/commands/workflow/branches.ts:2326
SOURCE — TASK 1: syncVerb sentinel emit and removal from .bkit/core/engine/commands/workflow/branches.ts:2691
SOURCE — TASK 1: SENTINELS = [".rebase-failed", ".deferred-blocked"] from .bkit/core/engine/commands/workflow/workflows.ts:181
SOURCE — TASK 1: failState rebaseAborted and sentinels cleanup from .bkit/core/engine/commands/workflow/workflows.ts:305
SOURCE — TASK 1: failVerb handoverNeeded computation from .bkit/core/engine/commands/workflow/workflows.ts:650
SOURCE — TASK 2: branches sync --merge --target="{MERGE_TARGET}" --file="{STATUS}" from .bkit/core/prompts/bkit-ship-conflict-resolve.md:70
SOURCE — TASK 2: Step 2 branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}" from .bkit/core/workflows/bkit-ship.md:275
SOURCE — TASK 2: Step 3 branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}" from .bkit/core/workflows/bkit-ship.md:432
SOURCE — TASK 2: Step 4 --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed" pattern from .bkit/core/engine/audits/workflows/ship-invariants.test.ts:727
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/branches.test.ts` `--merge leaves a code conflict for a hand resolution (24) and completes once it is staged`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/branches.test.ts` `--reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24)`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/branches.test.ts` `--reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/branches.test.ts` `--reconcile-feature clears a stale --sentinel and emits sentinel null when clean`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/workflows.test.ts` `reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict`
WROTE — TASK 2: `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `bkit-ship-conflict-resolve passes --sentinel on branches sync --merge`
WROTE — TASK 2: `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `bkit-ship passes --sentinel on every branches sync --reconcile-feature call`
