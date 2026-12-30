Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1334-owner-waits-idle-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/counters.test.ts` "a repeated escalate grant does not tell the agent to ask the owner again" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/counters.test.ts` "a headless escalate grant refusal names no rows to record" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate and a refused escalate grant name the stop route beside the grant" | red | passed |

## Gaps

None.
