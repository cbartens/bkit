Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 3: draft name design-v{N}-{name}.md under logs/{fid} from .bkit/core/engine/commands/workflow/fids.ts:581
SOURCE — TASK 3: month folder on the ref is found by logs/{fid}/status.jsonl from .bkit/core/engine/commands/workflow/workflows.ts:3300
SOURCE — TASK 3: lock file docs/plans/{month}/logs/{fid}/.lock, gitignored, from .bkit/core/engine/commands/workflow/locks.ts:98
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/fids.test.ts` `fids design takes a finished design on origin/dev before a draft on disk`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan takes the design from origin/dev when local dev is behind`
