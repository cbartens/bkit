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
| 1 | `.bkit/core/engine/commands/workflow/plans.test.ts` "the keep list holds the plan, design, step log, decision files and installed skills only" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --fid deletes the run files of one feature in one commit" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --dry-run lists files and sizes and changes nothing" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune never deletes an untracked or changed file" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune never follows a symbolic link out of the log folder" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune skips a feature with an open worktree or a held lock" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "fids find, skills recommend and plans unreviewed answer the same after a prune" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --all prunes closed issues only, and an issue-less feature only after a finished ship run" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --all skips what it could not check and exits 80" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/plans.test.ts` "issueClosed tells an open issue from a closed one on Linear and Jira" | red | passed |

## Gaps

None.
