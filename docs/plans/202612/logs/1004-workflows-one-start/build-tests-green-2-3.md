Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships the picked branch under its own feature and issue" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships the picked branch when the other branch of the issue has a worktree" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start takes the feature id from the answered branch when the prompt names a missing feature" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start opens the run of the answered branch, not of the missing one the prompt names" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start refuses to ship a named branch when the feature's worktree is on another branch" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start reads an option's own text and letter forms as that branch option" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start stops on the full Stop option of the branch question" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships after a mistyped branch answer is corrected in the same session" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks again when a Linear or Jira reply is a bare number" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start takes a corrected issue answer after the first could not be read" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks again when the issue reply names two issues" | red | passed |

## Gaps

None.
