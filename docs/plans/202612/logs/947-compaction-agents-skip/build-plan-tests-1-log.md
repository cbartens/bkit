Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 1: BKIT_RULES_ADVISORY and BKIT_RULES_COMPACT_ADVISORY strings from .bkit/core/hooks/preflight-rules.sh:6
SOURCE — TASK 1: BKIT_RULES_COMPACT_ADVISORY string from .bkit/core/hooks/preflight-rules.sh:10
SOURCE — TASK 1: RULES_READ_ADVISORY declaration shape from .bkit/core/hooks/session-rules-advisory.js:8
SOURCE — TASK 1: Codex PreToolUse/PreCompact registration shape from .bkit/shared/.codex/hooks.json:2
SOURCE — TASK 1: Codex hookSpecificOutput envelope from .bkit/core/.codex/hooks/bkit-rules.cjs:45
SOURCE — TASK 1: OpenCode 1.x session.compacted event shape from .bkit/core/.opencode/plugin/bkit-readguard.js:92
SOURCE — TASK 1: OpenCode 1.x/2.x bkitRulesPlugin dual export shape from .bkit/core/.opencode/plugin/bkit-rules.js:79
WROTE — TASK 1: `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `RULES_COMPACT_ADVISORY matches BKIT_RULES_COMPACT_ADVISORY in preflight-rules.sh byte for byte`
WROTE — TASK 1: `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `codex bkit-rules.cjs emits compact advisory on SessionStart source compact and startup advisory otherwise`
WROTE — TASK 1: `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended`
SOURCE — TASK 2: pre-compaction Codex bkit-rules.cjs driver bytes from .bkit/core/.codex/hooks/bkit-rules.cjs:1
SOURCE — TASK 2: pre-compaction OpenCode bkit-rules.js driver bytes from .bkit/core/.opencode/plugin/bkit-rules.js:1
SOURCE — TASK 2: RETIRED_DRIVER_HASHES, EDITED_DRIVER_FIXES, and console.warn prefix from .bkit/core/engine/install/write.ts:924
SOURCE — TASK 2: writeTier2 retired-driver write action shape from .bkit/core/engine/install/write.ts:958
WROTE — TASK 2: `.bkit/core/engine/install/write.test.ts` `replaces unedited retired codex and opencode bkit-rules drivers and warns on edited stale drivers`
WROTE — TASK 2: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers`
SOURCE — TASK 3: substituteWorkflow output shape from .bkit/core/engine/render/trackers.ts:138
SOURCE — TASK 3: ALL workflow names and workflow() reader from .bkit/core/engine/audits/workflows/workflow-shape.test.ts:19
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header`
SOURCE — TASK 4: Tally.compaction() and Tally.done() counts shape from scripts/harvest/bkit-harvest.mjs:655
SOURCE — TASK 4: chatRow usage.main, agents.byAgent.usage, and usage.total shape from scripts/harvest/bkit-harvest.mjs:1022
SOURCE — TASK 4: validateTotals return shape ({ ok: false, reason }) from scripts/harvest/bkit-harvest.mjs:2455
SOURCE — TASK 4: usage.total.compactions sum parity check from .bkit/core/engine/ledgers/telemetry.ts:1488
SOURCE — TASK 4: runAnalysis reportLines prefix and outcomeRow context shape from .bkit/core/engine/commands/analysis.ts:619
WROTE — TASK 4: `scripts/harvest/bkit-harvest.test.mjs` `counts post-compaction .agents/rules.md re-reads beside compactions`
WROTE — TASK 4: `.bkit/core/engine/ledgers/telemetry.test.ts` `accepts additive compactionRulesRereads and rejects mismatched totals while keeping older rows valid`
WROTE — TASK 4: `.bkit/core/engine/commands/analysis.test.ts` `aggregates post-compaction rules re-read counts and rate and handles zero-compaction runs`
