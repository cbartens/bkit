Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (Group 1: Tasks 1, 2, 3, 4, 5; Group 2: Tasks 6, 7, 8, 9, 10; Group 3: Tasks 11, 12)

## Integration Gaps

1 — **Group 1 (Task 4) ↔ Group 3 (Task 12): `chatByRunValid` in `.bkit/core/engine/commands/analysis.ts` rejects every real `chat` row produced by `scripts/harvest/bkit-harvest.mjs`:**

- `scripts/harvest/bkit-harvest.mjs` (`chatRow`, calling `usageByRun`) always writes `usage.byRun` as `{}` (no matched run), `{ "<runKey>": { main: { turns, tokens }, agents: { turns, tokens } } }` (plain object map), or `null` (host records no call times), matching `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields.
- `.bkit/core/engine/commands/analysis.ts` (`chatByRunValid`, added in Task 12 and called by `chatCompactionPair`) checks `if (byRun === undefined) return true; if (!Array.isArray(byRun)) return false;`.
- Because `usage.byRun` on every real harvested `chat` row is a plain object or `null` (never `undefined` and never an array), `chatCompactionPair` returns `null` and `computeCompactionRereads` / `runAnalysis` / `bkit stats` silently drop all real harvested `chat` rows (existing `analysis.test.ts` cases omitted `usage.byRun`).
- Fix: update `chatByRunValid` in `.bkit/core/engine/commands/analysis.ts` to accept `null` and object-map `usage.byRun` (validating any nested compaction fields if present, plus array entries if ever passed), rebuild `dist/commands/analysis.js`, and add a regression test in `.bkit/core/engine/commands/analysis.test.ts` covering `chat` rows with `usage.byRun` set to `{}`, `{ "<runKey>": { main: ..., agents: ... } }`, and `null`.

## Previously Attempted

- `docs/plans/202612/logs/947-compaction-agents-skip/build-plan-verify-holistic-1-1.md` (`Verdict: PASS`, `1 of 1` groups before Challenge round 1 added Groups 2 and 3).
- Group verifications: `build-plan-verify-1-1.md` (`Verdict: PASS`, Tasks 1–5), `build-plan-verify-2-2.md` (`Verdict: PASS`, Tasks 6–10, following `build-plan-gaps-remediate-2-1-log.md`), `build-plan-verify-3-1.md` (`Verdict: PASS`, Tasks 11–12).

## Notes

- Verified `3 of 3` groups (`Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12`) across the complete feature diff (`tmp/bkit-diff-947-compaction-agents-skip.md`, `partial: false`, `omitted: []`), task logs 1–3, group verification logs, and remediation log. Per Step 10, ran no test suites in holistic verification (`pnpm bkit:graph:check`, `pnpm bkit:check:dist`, and `node dist/cli.js check` were already verified exit 0 at HEAD).
- **Hooks, resilience, security, migration, and mirrors (Tasks 1, 2, 5, 6, 9, 10):** `.bkit/core/hooks/session-rules-advisory.js` cleanly declares plain CJS/ESM-safe `RULES_COMPACT_ADVISORY` (byte-identical to `BKIT_RULES_COMPACT_ADVISORY`), `rulesCompactAdvice`, `rearmRulesCompactAdvice`, and hardened `readRulesStateFile`/`writeRulesStateFile`/`rulesAdvisoryGc` (`0o700` dir, `lstatSync` trust checks, `O_NOFOLLOW`, 4096-byte read cap, `0o600` writes, in-process fallback). Codex (`SessionStart` + `PreToolUse`) and OpenCode (1.x `session.compacted` with null-safe `bkitRulesEventV1(input)`, 2.x `try/catch`-guarded `ctx.event.subscribe("session.compaction.ended", ...)`) drivers match `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`) and all three rendered host mirrors (`.agents/plugins/bkit/hooks/bkit-rules.cjs`, `.codex/hooks/bkit-rules.cjs`, `.opencode/plugin/bkit-rules.js`), `.codex/hooks.json`, `.bkit/providers.md`, `.bkit/jsonl.md`, and `docs/migrations.md`.
- **Workflow header ceiling (Task 3):** `WORKFLOW_HEADER_CHAR_CEILING` (`20_000`) and `renderedWorkflowHeader` in `.bkit/core/engine/render/trackers.ts` compile to `dist/render/trackers.js` and are covered by `trackers.test.ts` and `workflow-shape.test.ts` across all workflows and trackers. The LOW challenge finding on `renderedWorkflowHeader` edge cases is recorded in `docs/deferrals.jsonl` with `reason: "low-severity"`.
- **Harvest, telemetry, analysis, and stats (Tasks 4, 7, 8, 11, 12):** `scripts/harvest/bkit-harvest.mjs` (`shellReadsRulesMd`, `Tally`, `chatRow`, `normalizeChat`, `validateTotals`), `.bkit/core/engine/ledgers/telemetry.ts` (`oldChat`, `totalsProblem`, `compactionBoundsProblem`, `validate`), `.bkit/core/engine/commands/stats.ts` (`runFigureSections`), `.bkit/core/.bkit/jsonl.md`, and `docs/observability.md` align on `compactionRulesRereads` bounds and parity, and `outcomeCompactionPair` in `analysis.ts` resolves single-scope `outcome` pairs cleanly. One cross-group integration gap remains in `analysis.ts` (`chatByRunValid`), logged below.

## Identified Gaps Log

INTEGRATION: Group 1 (Task 4, `scripts/harvest/bkit-harvest.mjs` `chatRow` / `.bkit/core/.bkit/jsonl.md`) ↔ Group 3 (Task 12, `.bkit/core/engine/commands/analysis.ts` `chatByRunValid`) — `chatRow` always emits `usage.byRun` as an object map (`{}` or `{ <runKey>: { main, agents } }`) or `null`, but `chatByRunValid` rejects every non-array `usage.byRun` (`if (!Array.isArray(byRun)) return false`), causing `chatCompactionPair` and `computeCompactionRereads` to silently drop all real harvested `chat` rows (update `chatByRunValid` in `.bkit/core/engine/commands/analysis.ts` to accept `null` and object-map `usage.byRun` while validating any compaction fields if present, rebuild `dist/commands/analysis.js`, and cover `usage.byRun: {}`, `{ <runKey>: ... }`, and `null` chat rows in `.bkit/core/engine/commands/analysis.test.ts`) — Fixable: true
