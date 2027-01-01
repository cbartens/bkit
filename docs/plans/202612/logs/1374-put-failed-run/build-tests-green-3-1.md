Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1374-put-failed-run-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out the handover of a stop that the failed run resumed from" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out an earlier run's handover that was committed during the failed run" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out a handover when the failed run has no start row of its own" | red | passed |

## Gaps

None.
