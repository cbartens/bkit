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
| 1 | `.bkit/core/engine/install/modules/index.integration.test.ts` "Claude's deny rows let an ordinary push run when a plus or -f stands later in the command" | red | passed |
| 1 | `.bkit/core/engine/install/modules/index.integration.test.ts` "Claude's deny rows hold the narrower force-push patterns and none of the four old ones" | red | passed |
| 1 | `.bkit/core/engine/install/write.test.ts` "an upgrade removes the four old force-push rows and keeps the person's rows" | red | passed |

## Gaps

None.
