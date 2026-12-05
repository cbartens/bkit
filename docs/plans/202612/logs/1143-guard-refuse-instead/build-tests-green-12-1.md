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
| 33 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › worktree remove --force of a dirty linked worktree is a hard deny from a clean main checkout" | red | passed |
| 33 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › git -C into a dirty worktree keeps reset --hard a hard deny" | red | passed |
| 34 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "production › a push of HEAD or a remote-only push from the default branch is production" | red | passed |
| 34 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "production › matching, wildcard and tag-glob refspecs and --follow-tags are production" | red | passed |
| 35 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier" | red | passed |
| 36 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "chained forms › a ledger shell write chained after a refused-once command stays a hard deny" | red | passed |
| 37 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "chained forms › an exported HUSKY=0 or a GIT_CONFIG_* hooksPath before git commit is a hard deny" | red | passed |

## Gaps

None.
