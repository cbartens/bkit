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
| 1 | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` "the open-PR block names bkit branches push, not a raw git push" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` "the full-page PR lookup block names bkit branches push, not a raw git push" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` "the dev-push block names bkit branches push, not a raw git push" | red | passed |

## Gaps

None.
