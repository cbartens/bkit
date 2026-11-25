Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 3: outbox patch builder and setAside from .bkit/core/engine/commands/workflow/worktrees.ts:682
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff)`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a leftover with a textconv diff driver is set aside byte for byte`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a staged leftover deleted from the tree never rides into the carry commit`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a staged edit whose tree copy is back at HEAD is set aside, not committed`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a leftover nested git repository never crashes the resume and keeps its files`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a failed HEAD listing stops the set-aside before any tracked file is touched`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a staged edit outside the record never rides into the carry commit`
