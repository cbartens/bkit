Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1062-code-step-re-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 2 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red when the only open build-plan-tests row is uncommitted" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order" | red | passed |

## Gaps

None.
