Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202701/1399-force-push-patterns-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 2 | `.bkit/core/engine/install/shell-permissions.test.ts` "a force push after a git option is refused by the deny rows Grok Build loads" | red | passed |
| 3 | `.bkit/core/engine/install/modules/index.integration.test.ts` "Claude's deny rows refuse a short-flag force push whose output goes to tail or a file" | red | passed |
| 3 | `.bkit/core/engine/install/modules/index.integration.test.ts` "Claude's deny rows refuse a short-flag force push with another flag before -f" | red | passed |

## Gaps

None.
