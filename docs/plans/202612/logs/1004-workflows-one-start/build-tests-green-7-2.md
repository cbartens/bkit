Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 24 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start reads no bare number as a feature id after the ship branch is answered" | red | passed |
| 24 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships the issue named beside a bare number after the ship branch is answered" | red | passed |
| 24 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start reads no bare number as a feature id on a keyed tracker" | red | passed |

## Gaps

None.
