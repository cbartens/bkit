Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1117-retire-stale-antigravity-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/install/write.test.ts` "does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained" | red | passed |
| 4 | `.bkit/core/engine/install/write.test.ts` "does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson" | red | passed |
| 5 | `.bkit/core/engine/install/write.test.ts` "preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name" | red | passed |
| 6 | `.bkit/core/engine/install/write.test.ts` "keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks" | red | passed |

## Gaps

None.
