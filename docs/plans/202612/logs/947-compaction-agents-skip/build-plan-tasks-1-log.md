Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: Add shared compact advisory constant and wire Codex (`SessionStart`) and OpenCode (1.x and 2.x) post-compaction hooks — added `RULES_COMPACT_ADVISORY`, `rulesCompactAdvice`, and `rearmRulesCompactAdvice` to `session-rules-advisory.js`, wired Codex `SessionStart` (`source: "compact"`) and OpenCode 1.x/2.x compaction re-arming, and updated `.bkit/core/.bkit/providers.md` (`.bkit/core/hooks/session-rules-advisory.js`, `.bkit/shared/.codex/hooks.json`, `.bkit/core/.codex/hooks/bkit-rules.cjs`, `.bkit/core/.opencode/plugin/bkit-rules.js`, `.bkit/core/.bkit/providers.md`)
DONE — TASK 2: Add idempotent hash-checked upgrade migration for legacy Codex and OpenCode `bkit-rules.*` drivers and document it in `docs/migrations.md` — added retired driver hashes and stale-driver manual wiring fixes in `write.ts` and recorded the `6.1.0-6.2.0` migration row in `docs/migrations.md` (`.bkit/core/engine/install/write.ts`, `docs/migrations.md`)
DONE — TASK 3: Add 20,000-character rendered workflow-header ceiling unit test — exported `WORKFLOW_HEADER_CHAR_CEILING` and `renderedWorkflowHeader` in `trackers.ts` with unit coverage in `trackers.test.ts` (`.bkit/core/engine/render/trackers.ts`, `.bkit/core/engine/render/trackers.test.ts`)
DONE — TASK 4: Measure post-compaction `.agents/rules.md` re-reads in harvest, telemetry validation, and `bkit stats` — tracked `compactionRulesRereads` in `bkit-harvest.mjs`, validated additive bounds and totals in `telemetry.ts`, aggregated and rendered post-compaction rules re-reads in `analysis.ts` and `stats.ts` with unit coverage in `stats.test.ts`, and updated `.bkit/core/.bkit/jsonl.md` and `docs/observability.md` (`scripts/harvest/bkit-harvest.mjs`, `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/analysis.ts`, `.bkit/core/engine/commands/stats.ts`, `.bkit/core/engine/commands/stats.test.ts`, `.bkit/core/.bkit/jsonl.md`, `docs/observability.md`)
DONE — TASK 5: Rebuild `dist/` and refresh installed mirrors and `.bkit/stats.md` — rebuilt `dist/`, refreshed mirrors and `.bkit/stats.md`, and verified `node dist/cli.js check` exits 0 with 0 pending writes (`dist/`, `.codex/hooks.json`, `.codex/hooks/bkit-rules.cjs`, `.opencode/plugin/bkit-rules.js`, `.agents/plugins/bkit/hooks/bkit-rules.cjs`, `.bkit/providers.md`, `.bkit/jsonl.md`, `.bkit/stats.md`)
