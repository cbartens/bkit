Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/793-search-ledger-rows-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --plan lists the open rows that name the issue as ISSUE-N or by its tracker URL" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan --plan lists a row that names a symbol or heading of a changed file after a #" | red | passed |

## Gaps

None.
