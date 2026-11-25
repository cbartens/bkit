Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1036-build-resume-commits-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 8 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a failed index listing stops the set-aside before any unstaged edit is lost" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside" | red | passed |

## Gaps

None.
