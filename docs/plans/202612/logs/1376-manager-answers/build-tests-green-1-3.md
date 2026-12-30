Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1376-manager-answers-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses an answer with no runner-up" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a ruling-out step while another option is left" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses an answer that does not say what it overturns" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager sends an answer that overturns a decision to the owner" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager needs a runner-up and what it overturns" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a protected-file fix that no earlier decision covers goes to the manager" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a plan review that lists protected changes goes to the manager" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "CI, environment, serious findings and verify gaps stay with the owner" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager records a protected fix that no earlier decision covers" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager approves a debug edit without an owner's words" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a guard fix when a must-block case changed or went" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager accepts a guard fix that only adds must-block cases" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a guard fix with no must-block cases to compare" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a manager decision is listed with its runner-up and gives CONCERNS" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a manager-approved guard fix that changed a must-block case gives FAIL" | red | passed |
| 5 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "a manager raise past 250 words on one issue is refused" | red | passed |
| 5 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "raises on one issue add up through lower and a merge" | red | passed |
| 5 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "the update refusal names the manager's cap per issue" | red | passed |

## Gaps

None.
