Enforced: true
Verdict: null
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1300-manager-s-answer-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a verify loop question is the manager's for every option" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a verify gap is the manager's to fix and the owner's to accept" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a challenge Accept is the manager's for MEDIUM and the owner's for HIGH" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a challenge finding with no readable severity is the owner's to accept" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an item with no recommended option is the owner's for every option" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a Sensitive files item is the owner's for every option" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a plan review is the owner's and names ask:build.plan" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an unknown pause question is the owner's and reads unclassified" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "each owner-only pause question names its table point" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "the engine's who-may-answer points match the authority table groups" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager answers a verify loop question in a bound managed run" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses when no active marker lists the FID" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager needs --step and --goal at step 6" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager records Accept as Accept (assumed)" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a manager Try again at a used-up verify loop grants one more fix round" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a plan review and names ask:build.plan" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager takes Fix now and refuses Accept on a HIGH challenge finding" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager writes no row when one answer in the call is owner only" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses an owner-only pause and route still waits for the owner" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer reads a challenge task's severity from the plan's task blocks, not a fenced example" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager takes a MEDIUM challenge Accept when a fenced example shows the same task as HIGH" | red | passed |

## Gaps

- Task 5 `delete-still-referenced` — DELETE `SEVERITY` in `.bkit/core/engine/commands/workflow/summary.ts` is still referenced: `.bkit/core/engine/commands/workflow/open-decision.ts:1235`, `.bkit/core/engine/commands/workflow/open-decision.ts:23`, `.bkit/core/engine/commands/workflow/plan-blocks.ts:35`, `.bkit/core/engine/commands/workflow/summary.ts:1068`, `.bkit/core/engine/commands/workflow/summary.ts:1088`, and 9 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
