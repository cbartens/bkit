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
| 1 | `.bkit/core/engine/install/write.test.ts` "replaces unedited retired antigravity readguard and rules drivers" | red | passed |
| 1 | `.bkit/core/engine/install/write.test.ts` "warns on edited stale antigravity readguard and rules drivers" | red | passed |
| 2 | `.bkit/core/engine/install/write.test.ts` "prunes bkit-rules.cjs from PreToolUse when template moves it to SessionStart" | red | passed |
| 2 | `.bkit/core/engine/install/write.test.ts` "prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained" | red | passed |
| 2 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers" | red | passed |
| 4 | `.bkit/core/engine/install/write.test.ts` "does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained" | red | passed |
| 4 | `.bkit/core/engine/install/write.test.ts` "does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson" | red | passed |
| 5 | `.bkit/core/engine/install/write.test.ts` "preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name" | red | passed |
| 6 | `.bkit/core/engine/install/write.test.ts` "keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks" | red | passed |

## Gaps

None.
