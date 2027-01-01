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
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input holds the failed run's handover word for word under a dated heading" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input takes a ship handover that is only on origin/dev" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "without a handover every input stays the same" | red | passed |

## Gaps

None.
