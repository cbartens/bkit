Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 20: close flags --workflow=ship --file --pr-number --squash-sha --outbox --flush --branch --token from .bkit/core/engine/commands/workflow/workflows.ts:4430
SOURCE — TASK 20: main-checkout frozen install spawned as pnpm install, stdio ignored, from .bkit/core/engine/commands/workflow/local-dev.ts:153
SOURCE — TASK 20: lock path docs/plans/{month}/logs/{fid}/.lock from .bkit/core/engine/commands/workflow/locks.ts:99
SOURCE — TASK 20: output keys landed, worktree from .bkit/core/engine/commands/workflow/workflows.ts:3324
SOURCE — TASK 20: comment step postClose calls commentFileOf and postForVerb from .bkit/core/engine/commands/workflow/workflows.ts:3868
SOURCE — TASK 20: comment body file written under {worktree}/tmp/ from .bkit/core/engine/commands/workflow/tracker.ts:461
WROTE — TASK 20: `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `a ship close stopped during the local dev install is run again and finishes`
WROTE — TASK 20: `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `the ship close removes the worktree and releases the lock after the local dev install`
WROTE — TASK 20: `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `a ship close whose comment step fails still removes the worktree and the lock after the sync`
WROTE — TASK 20: `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `a ship close whose PR stays open holds the lock until its comment is posted and keeps the worktree and branch`
