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
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a shallow clone leaves out a handover whose date was cut off" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a shallow clone leaves out a handover only on origin/dev whose date was cut off" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a shallow clone leaves out a handover moved to build-run-{n} whose date was cut off" | red | passed |

## Gaps

None.
