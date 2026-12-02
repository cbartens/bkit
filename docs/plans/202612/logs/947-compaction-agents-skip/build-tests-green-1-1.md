Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/947-compaction-agents-skip-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "RULES_COMPACT_ADVISORY matches BKIT_RULES_COMPACT_ADVISORY in preflight-rules.sh byte for byte" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "codex bkit-rules.cjs emits compact advisory on SessionStart source compact and startup advisory otherwise" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended" | red | passed |
| 2 | `.bkit/core/engine/install/write.test.ts` "replaces unedited retired codex and opencode bkit-rules drivers and warns on edited stale drivers" | red | passed |
| 2 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header" | red | passed |
| 4 | `scripts/harvest/bkit-harvest.test.mjs` "counts post-compaction .agents/rules.md re-reads beside compactions" | red | passed |
| 4 | `.bkit/core/engine/ledgers/telemetry.test.ts` "accepts additive compactionRulesRereads and rejects mismatched totals while keeping older rows valid" | red | passed |
| 4 | `.bkit/core/engine/commands/analysis.test.ts` "aggregates post-compaction rules re-read counts and rate and handles zero-compaction runs" | red | passed |

## Gaps

None.
