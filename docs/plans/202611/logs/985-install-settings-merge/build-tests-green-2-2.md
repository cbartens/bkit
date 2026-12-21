Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/985-install-settings-merge-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/install/write.test.ts` "writeTier2JsonContained — retired settings entries > a moved bkit hook command holding a line break is named on one line in the advisory and the removed line" | red | passed |
| 7 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "reconcileOpencodeJson — retired entries reporting > a failed opencode.json write prints no removed line and leaves the retired key in the file" | red | passed |
| 7 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "reconcileOpencodeJson — retired entries reporting > a permission.webfetch map the run replaces with the shipped value gets no is-kept warning" | red | passed |

## Gaps

None.
