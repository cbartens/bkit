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
| 38 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › checkout or restore --theirs/--ours of a conflicted path is not denied" | red | passed |
| 39 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "production tier › gh release create and gh api writes to refs, merges or releases are production" | red | passed |
| 40 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "edit tiers › a shell write to a live hook or permission file is a hard deny" | red | passed |
| 41 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › decisions apply --by owner in the space form is a hard deny in a managed run" | red | passed |
| 42 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › a worktree named for a Linear, Jira or issue-less FID with a live lock is workflow context" | red | passed |

## Gaps

None.
