Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/849-keep-local-dev-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 20 | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` "a ship close stopped during the local dev install is run again and finishes" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "the ship close removes the worktree and releases the lock after the local dev install" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "a ship close whose comment step fails still removes the worktree and the lock after the sync" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "a ship close whose PR stays open holds the lock until its comment is posted and keeps the worktree and branch" | red | passed |

## Gaps

None.
