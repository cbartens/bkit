Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1102-ledgers-summaries-good-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/tools/instructions.test.ts` "ledger update utilities check and repair row summaries across all four ledgers" | red | passed |
| 4 | `.bkit/core/engine/tools/instructions.test.ts` "ledger-query-each states why cross-ledger impact queries whole rows" | red | passed |
| 5 | `.bkit/core/engine/tools/instructions.test.ts` "prompt and workflow ledger reads use brief with key or state why whole rows are needed" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan help states why whole matching ledger lines are written" | red | passed |

## Gaps

None.
