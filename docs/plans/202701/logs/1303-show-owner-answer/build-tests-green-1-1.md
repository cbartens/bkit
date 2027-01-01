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

## Gaps

None.
