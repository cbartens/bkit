Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1290-guard-hooks-refused-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 27 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity swarm plan.json is allowed when workspacePaths[0] has no git root" | red | passed |
| 27 | `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` "plan-mode write under ~/.claude/plans is not held when cwd has no git root" | red | passed |
| 28 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "mayNameKeyFile classifies POSIX negated bracket classes containing a literal closing bracket" | red | passed |

## Gaps

None.
