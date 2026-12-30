Enforced: true
Verdict: null
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/849-keep-local-dev-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "design and plan close > shows the landing's localDev line after FINAL_RETURN" | red | passed |
| 9 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "debug on dev > shows the last dev-pushing verb's localDev line after the close's" | red | passed |
| 9 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Failure Path > every handover that pushes the record ends the final message with its localDev line" | red | passed |
| 10 | `.bkit/core/engine/checks/status-holes.test.ts` "detectHoles > an old ship log that recorded ship-switch-to-dev reports no unexpected step" | red | passed |
| 10 | `.bkit/core/engine/checks/status-holes.test.ts` "detectHoles > a new ship run without ship-switch-to-dev reports no missing step" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/step-table.test.ts` "bkit status resume > a ship stopped after ship-switch-to-dev resumes at Close Workflow (Step 11)" | red | passed |
| 10 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "bkit-ship.md — dev writes live in commands > no fence runs branches sync-dev; the close and the flush bring local dev level" | red | passed |

## Gaps

- Task 10 `delete-still-referenced` — DELETE `.bkit/core/workflows/bkit-ship.md`: the file still exists — Fixable: null — log: TASK 10: delete-still-referenced — Fixable: null
