Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1151-rules-say-workflow-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/tools/instructions.test.ts` "no Universal rule says what to do inside a workflow" | red | passed |
| 1 | `.bkit/core/engine/tools/instructions.test.ts` "Auto-apply names the route for a rule that asks a person" | red | passed |
| 1 | `.bkit/core/engine/tools/instructions.test.ts` "flags a Universal bullet that says inside a workflow, passes outside, skips Orchestrator bullets" | red | passed |

## Gaps

None.
