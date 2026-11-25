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
| 3 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff)" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a leftover with a textconv diff driver is set aside byte for byte" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a staged leftover deleted from the tree never rides into the carry commit" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a staged edit whose tree copy is back at HEAD is set aside, not committed" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a leftover nested git repository never crashes the resume and keeps its files" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a failed HEAD listing stops the set-aside before any tracked file is touched" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a staged edit outside the record never rides into the carry commit" | red | passed |

## Gaps

None.
