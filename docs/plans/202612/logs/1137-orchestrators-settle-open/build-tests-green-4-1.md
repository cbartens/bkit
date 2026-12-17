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
| 13 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses settled-questions files with subheadings or an empty section instead of silently exiting 0" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "redacts embedded credentials on triple-slash http(s):// --evidence URLs and refuses empty userinfo" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors" | red | passed |

## Gaps

None.
