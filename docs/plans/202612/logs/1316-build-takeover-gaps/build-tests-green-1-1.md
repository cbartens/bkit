Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1316-build-takeover-gaps-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a Fix now takeover group with no build-takeover row is pending until its red is recorded" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "only the Fix now takeover is pending when a later group plans its own takeover" | red | passed |
| 2 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "verify sends a wrong planned test back to the tests step" | red | passed |
| 2 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the fixer skips a wrong planned test" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check refuses a converted plan that lost a success criterion" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check refuses a converted plan that lost an owner decision" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check accepts a condition with other markers or quoted under Dropped" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Step 4 compares a converted plan with its input" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` "a gate red only on a later group's tests goes on to that group" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` "a gate also red on another test starts a fix round" | red | passed |

## Gaps

None.
