Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1137-orchestrators-settle-open-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 10 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "design Step 10 and plan Step 7 pass settled questions to decisions record via a file rather than double-quoted shell placeholders" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "records settled rows from a settled-questions file holding backticks, dollar expansions and double quotes without shell interpolation" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses http(s):// --evidence URLs with embedded credentials or whitespace and redacts credentials from the error" | red | passed |

## Gaps

None.
