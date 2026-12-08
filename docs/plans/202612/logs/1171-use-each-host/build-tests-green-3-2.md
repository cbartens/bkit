Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1171-use-each-host-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 7 | `.bkit/core/engine/install/write.test.ts` "retired settings entries — find and prune › upgrade prunes the over-broad Claude root rows and keeps the bare root rows" | red | passed |
| 7 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "reconcileOpencodeJson — retired permission.bash keys › prunes the over-broad root and chmod deny keys and keeps consumer keys" | red | passed |

## Gaps

None.
