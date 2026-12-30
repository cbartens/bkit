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
| 22 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix approved before a restart is still checked when workflows start moved its question away" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager writes the guard files that the question names onto its row" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager tests the artifact as a path" | red | passed |

## Gaps

None.
