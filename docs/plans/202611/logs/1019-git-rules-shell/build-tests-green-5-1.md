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
| 10 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "force-push flags combined with --force-with-lease stay denied in permission.bash" | red | passed |
| 11 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "holding an ask-tier command in one cwd does not let the first call in another cwd pass on Codex" | red | passed |

## Gaps

None.
