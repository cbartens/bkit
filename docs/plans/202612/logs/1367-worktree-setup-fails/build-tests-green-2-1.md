Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1367-worktree-setup-fails-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 3 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "setup does not repeat the install when the workspace file is only in the main checkout" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "an install does not repeat when a workspace package folder links outside the worktree" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "the folders pnpm would empty are the worktree's own node_modules and each workspace package's" | red | passed |

## Gaps

None.
