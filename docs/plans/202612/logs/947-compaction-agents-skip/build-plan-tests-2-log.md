Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 6: RULES_COMPACT_ADVISORY and rulesReadAdviceOnce state-file fallback from .bkit/core/hooks/session-rules-advisory.js:90
WROTE — TASK 6: `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `delivers compact advisory once when an existing session state file cannot be overwritten`
SOURCE — TASK 7: Tally.toolUse and Tally.compaction from scripts/harvest/bkit-harvest.mjs:586
WROTE — TASK 7: `scripts/harvest/bkit-harvest.test.mjs` `ignores non-read shell commands mentioning .agents/rules.md after compaction`
SOURCE — TASK 8: computeCompactionRereads and runAnalysis report format from .bkit/core/engine/commands/analysis.ts:488
WROTE — TASK 8: `.bkit/core/engine/commands/analysis.test.ts` `ignores unmeasured legacy compaction rows and keeps outcome and context compaction pairs coherent`
SOURCE — TASK 9: rulesAdvisoryStateDir and rulesCompactAdvice state-file paths from .bkit/core/hooks/session-rules-advisory.js:18
WROTE — TASK 9: `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks`
SOURCE — TASK 10: bkitRulesEventV1 and bkitRulesPlugin.setup from .bkit/core/.opencode/plugin/bkit-rules.js:65
WROTE — TASK 10: `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `opencode bkit-rules.js fails open on null v1 event payload and rejecting v2 event.subscribe`
