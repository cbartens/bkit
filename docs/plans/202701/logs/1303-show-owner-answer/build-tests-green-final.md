Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202701/1303-show-owner-answer-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans unreviewed prints the owner-answer command with the quoted absolute bkit path and --by=owner first" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary points the review line to plans unreviewed" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "the posted plan summary comment holds no owner-answer command and no decision file path" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "the --answer needs --by=owner hint says --by=owner goes first" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "counts shows one owner command in the standard form on every host" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans unreviewed lists a plan whose newer sensitive-file changes the owner has not approved" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans unreviewed keeps a waiting plan on the list when its plan file is missing or unreadable" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans unreviewed counts a confirmed box in the plan as plans summary does" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/plans.test.ts` "an owner Accept in one checkout does not hide the wider plan that waits in another" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans unreviewed escapes shell characters in the bkit path" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a pause escapes shell characters in the bkit path and the file path of both commands" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/repo.test.ts` "returns an absolute path for a relative PATH entry" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans unreviewed leaves out a pause that the owner accepted in another checkout with the same question" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans unreviewed lists a newer pause that waits in a worktree when the other checkout accepted only an older one" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans unreviewed leaves out an older pause when another checkout holds a newer one that the owner accepted" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/plans.test.ts` "an owner Accept in another checkout takes a waiting pause off the list by the same question, then by age" | red | passed |

## Gaps

None.
