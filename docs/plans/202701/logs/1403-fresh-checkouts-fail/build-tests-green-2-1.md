Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202701/1403-fresh-checkouts-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "a run without worktrees leaves a dev that holds only the files of its own first step" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "a run without worktrees refuses one more untracked file in tmp and names only that file" | red | passed |

## Gaps

None.
