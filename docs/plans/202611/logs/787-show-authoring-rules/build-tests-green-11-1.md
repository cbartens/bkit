Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/787-show-authoring-rules-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 34 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "keeps the fetch hold when package.json is a FIFO" | red | passed |
| 35 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "keeps the fetch hold when package.json is a named pipe" | red | passed |

## Gaps

None.
