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
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a resume after a refused step commits the run record only and sets the source edits aside" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: an untracked source file left by a failed run is set aside and removed from the tree" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a leftover binary file is held byte for byte in the patch and restored" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a leftover in a path with a space is set aside" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a resume with no leftover outside the record writes no patch and says so" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a patch that cannot be written stops the resume with the tree as it found it" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "works in the main checkout on its own branch: no worktree, no copy, no install" | red | passed |

## Gaps

None.
