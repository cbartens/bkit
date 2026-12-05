Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1143-guard-refuse-instead-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 48 | `.bkit/core/engine/install/local-asks.test.ts` "migrateLocalAsks › moves a git or curl ask the tiers do not decide" | red | passed |
| 49 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › a shell delete of a manage active marker is a hard deny" | red | passed |
| 49 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "retry log › a shell truncate of retries.jsonl is a hard deny" | red | passed |
| 49 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "retry log › an edit-tool write to the manage marker or retries.jsonl is a hard deny, and a read is not" | red | passed |

## Gaps

None.
