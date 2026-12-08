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
| 43 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "refuse once — Claude Code refuses a retry whose analysis hits the deadline again" | red | passed |
| 44 | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` "bkit guard retries › a retry before --since is counted by a later run with an earlier --since" | red | passed |
| 45 | `.bkit/core/engine/install/local-asks.test.ts` "migrateLocalAsks › a failed package.json write leaves the local ask rows in place" | red | passed |
| 46 | `.bkit/core/engine/install/local-asks.test.ts` "migrateLocalAsks › finds prompt rules in every .codex/rules/*.rules file and with extra keyword arguments" | red | passed |
| 47 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny" | red | passed |
| 47 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "chained forms › a shell write into a live hook or permission file is a hard deny" | red | passed |

## Gaps

None.
