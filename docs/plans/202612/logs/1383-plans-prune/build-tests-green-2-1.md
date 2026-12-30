Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1383-plans-prune-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune deletes nothing or restores everything while the index lock is held" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a failing commit restores the files even when the index lock is left behind" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune prints the command that brings the files back when it cannot restore them" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a folder that cannot be removed leaves no uncommitted deletion" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune reports a commit that landed although git ended with an error" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --all deletes no file before the last issue state is read" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a stop during the commit hook leaves no uncommitted deletion" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --all skips a feature whose lock is taken while the issues are read" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --fid names leftover uncommitted deletions and does not commit them" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --all names leftover uncommitted deletions of a feature with nothing else to delete" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune names leftover uncommitted deletions" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a failed prune commit does not overwrite a file written after the deletion" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "the prune commit holds deletions only" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune leaves every file in place while the index lock is held" | red | passed |

## Gaps

None.
