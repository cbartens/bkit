Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 3: pnpm searches upwards from the install folder for `pnpm-workspace.yaml` from /Users/christian/.cache/node/corepack/v1/pnpm/10.34.9/dist/pnpm.cjs:150848
SOURCE — TASK 3: first try's exit status reaches setup as exit 5 from .bkit/core/engine/commands/workflow/worktrees.ts:2736
SOURCE — TASK 4: pnpm resolves each project's modules folder through links from /Users/christian/.cache/node/corepack/v1/pnpm/10.34.9/dist/pnpm.cjs:141477
SOURCE — TASK 4: pnpm-lock.yaml `importers` keys are folders relative to the root, root as `.`, from pnpm-lock.yaml:16
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `setup does not repeat the install when the workspace file is only in the main checkout`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `an install does not repeat when a workspace package folder links outside the worktree`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `the folders pnpm would empty are the worktree's own node_modules and each workspace package's`
