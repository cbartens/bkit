Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1019-git-rules-shell-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 14 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "blocks force-push and asks on git reset, git stash and git push after space-separated --attr-source" | red | passed |
| 14 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "env-wrapped git --attr-source force-push stays denied on all five hooks" | red | passed |

## Gaps

None.
