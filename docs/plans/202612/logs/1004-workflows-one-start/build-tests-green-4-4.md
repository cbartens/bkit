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
| 13 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships the picked branch outside the feature of the session's checkout" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships a branch the prompt names outside the feature of the session's checkout" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships a wrapped or punctuated branch name with a slash" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ignores a merge target with a slash" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks about a branch word after switch, change or set" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships a branch word next to a merge target" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ignores a merge target with a slash in its name" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks when the prompt rules out a branch with a slash in its name" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships a branch with a slash named in quotes or with end punctuation" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start reads origin/ before a branch name as that branch" | red | passed |

## Gaps

None.
