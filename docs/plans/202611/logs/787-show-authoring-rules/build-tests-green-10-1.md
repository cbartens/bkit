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
| 32 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "keeps the OpenCode fetch hold when package.json does not parse" | red | passed |
| 33 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "keeps the OpenCode fetch hold when package.json cannot be parsed" | red | passed |
| 33 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "keeps the fetch hold when package.json cannot be parsed" | red | passed |

## Gaps

None.
