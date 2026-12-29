Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 4: ContextBlock shape and validate context checks from .bkit/core/engine/ledgers/telemetry.ts:639
WROTE — TASK 4: `.bkit/core/engine/ledgers/telemetry.test.ts` `validate accepts outcome context with opencode host and compaction advice counts, keeps legacy rows valid, and rejects unknown host`
WROTE — TASK 4: `.bkit/core/engine/ledgers/telemetry.test.ts` `validate rejects negative or non-integer compaction advice counts on outcome context`
SOURCE — TASK 4: contextSource, callsInRun, and agentContextBlock signatures from .bkit/core/engine/commands/workflow/run-facts.ts:352
SOURCE — TASK 4: OpenCode session_v2/session_message schema and opencodeDb option from .bkit/core/engine/shared/chats.ts:105
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `contextSource populates opencodeSessionId only for opencode hostChat and sets overrideSet only when override env is non-empty`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock reads opencode session peaks using input plus cacheRead only and counts advised, unadvised, and unreadable per chat fingerprint`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock evaluates per-fingerprint peaks across multiple antigravity chats and dual-counts a recovered unreadable chat`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock emits context with sizeUnreadable on unreadable or tokenless recommend-once chats while preserving cross-host fallback`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock emits recommend-once counts when AGY_CLI_AUTO_COMPACT_OVERRIDE is unset and omits them when set`
SOURCE — TASK 4: closeWorkflow agentContextBlock call from .bkit/core/engine/commands/workflow/workflows.ts:1616
SOURCE — TASK 4: CompactionAdviceRow shape from .bkit/core/engine/ledgers/status.ts:526
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/workflows.test.ts` `closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/workflows.test.ts` `closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row`
SOURCE — TASK 5: computeAgentContext, computeRunFigures, and runFigureLines from .bkit/core/engine/commands/analysis.ts:181
WROTE — TASK 5: `.bkit/core/engine/commands/analysis.test.ts` `computeCompactionAdvice sums advised, unadvised, and unreadable counts across outcome rows and surfaces runFigureLines`
WROTE — TASK 5: `.bkit/core/engine/commands/analysis.test.ts` `computeCompactionAdvice flags midStepDecisionNeeded only when more than 1 in 5 crossing chats went unadvised over the last 20 runs`
WROTE — TASK 5: `.bkit/core/engine/commands/analysis.test.ts` `computeCompactionAdvice ignores runs older than the last 20 recommend-once runs for the mid-step flag`
WROTE — TASK 5: `.bkit/core/engine/commands/analysis.test.ts` `computeAgentContext skips unreadable-only empty byAgent runs when counting recorded agent context runs`
SOURCE — TASK 5: runFigureSections and renderStatsMarkdown from .bkit/core/engine/commands/stats.ts:82
WROTE — TASK 5: `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown prints advised, unadvised, and unreadable compaction counts together and omits section when runs is zero`
WROTE — TASK 5: `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown prints the mid-step decision flag when more than 1 in 5 crossing chats went unadvised`
SOURCE — TASK 6: COMPACTION_HOST_TABLE and compactionStateFor from .bkit/core/engine/commands/workflow/compaction-advice.ts:35
SOURCE — TASK 6: parseMarkdownTable from .bkit/core/engine/shared/text.ts:147
WROTE — TASK 6: `.bkit/core/engine/audits/templates/compaction-parity.test.ts` `core and mirror providers.md Context compaction tables match and parse cleanly`
WROTE — TASK 6: `.bkit/core/engine/audits/templates/compaction-parity.test.ts` `every host surface row in providers.md agrees with compactionStateFor`
WROTE — TASK 6: `.bkit/core/engine/audits/templates/compaction-parity.test.ts` `every COMPACTION_HOST_TABLE key is documented in providers.md Context compaction`
