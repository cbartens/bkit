Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1240-chat-compaction-recommendation-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/ledgers/telemetry.test.ts` "validate accepts outcome context with opencode host and compaction advice counts, keeps legacy rows valid, and rejects unknown host" | red | passed |
| 4 | `.bkit/core/engine/ledgers/telemetry.test.ts` "validate rejects negative or non-integer compaction advice counts on outcome context" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "contextSource populates opencodeSessionId only for opencode hostChat and sets overrideSet only when override env is non-empty" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock reads opencode session peaks using input plus cacheRead only and counts advised, unadvised, and unreadable per chat fingerprint" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock evaluates per-fingerprint peaks across multiple antigravity chats and dual-counts a recovered unreadable chat" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock emits context with sizeUnreadable on unreadable or tokenless recommend-once chats while preserving cross-host fallback" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock emits recommend-once counts when AGY_CLI_AUTO_COMPACT_OVERRIDE is unset and omits them when set" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row" | red | passed |
| 5 | `.bkit/core/engine/commands/analysis.test.ts` "computeCompactionAdvice sums advised, unadvised, and unreadable counts across outcome rows and surfaces runFigureLines" | red | passed |
| 5 | `.bkit/core/engine/commands/analysis.test.ts` "computeCompactionAdvice flags midStepDecisionNeeded only when more than 1 in 5 crossing chats went unadvised over the last 20 runs" | red | passed |
| 5 | `.bkit/core/engine/commands/analysis.test.ts` "computeCompactionAdvice ignores runs older than the last 20 recommend-once runs for the mid-step flag" | red | passed |
| 5 | `.bkit/core/engine/commands/analysis.test.ts` "computeAgentContext skips unreadable-only empty byAgent runs when counting recorded agent context runs" | red | passed |
| 5 | `.bkit/core/engine/commands/stats.test.ts` "renderStatsMarkdown prints advised, unadvised, and unreadable compaction counts together and omits section when runs is zero" | red | passed |
| 5 | `.bkit/core/engine/commands/stats.test.ts` "renderStatsMarkdown prints the mid-step decision flag when more than 1 in 5 crossing chats went unadvised" | red | passed |
| 6 | `.bkit/core/engine/audits/templates/compaction-parity.test.ts` "core and mirror providers.md Context compaction tables match and parse cleanly" | red | passed |
| 6 | `.bkit/core/engine/audits/templates/compaction-parity.test.ts` "every host surface row in providers.md agrees with compactionStateFor" | red | passed |
| 6 | `.bkit/core/engine/audits/templates/compaction-parity.test.ts` "every COMPACTION_HOST_TABLE key is documented in providers.md Context compaction" | red | passed |

## Gaps

None.
