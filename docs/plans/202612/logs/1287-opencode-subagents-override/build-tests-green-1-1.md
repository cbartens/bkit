Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1287-opencode-subagents-override-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/render/hosts.test.ts` "opencodeToolsBlock emits false for omitted built-in tools and never emits true" | red | passed |
| 1 | `.bkit/core/engine/render/hosts.test.ts` "applyOpencodeAgent omits tools block when all built-in tools are declared" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "opencode api permission reply calls are hard-denied" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "read-only permission inspection and other opencode api reads stay allowed" | red | passed |
| 2 | `.bkit/core/engine/install/shell-permissions.test.ts` "buildOpencodeShellPermissions denies opencode api permission replies" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "every host hard-denies opencode api permission self-approval" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "every host preserves permission inspection and ordinary opencode api requests" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "scratch OpenCode agents preserve project permission rules without generated allows" | red | passed |
| 4 | `.bkit/core/engine/render/hosts.test.ts` "the hand-written OpenCode release agents disable what their Claude masters omit" | red | passed |
| 5 | `.bkit/core/engine/render/hosts.test.ts` "opencodeToolsBlock disables write and edit only when both are omitted" | red | passed |

## Gaps

None.
