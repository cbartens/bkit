# Brief: group 1 — Codex and OpenCode post-compaction hooks, driver migration, header ceiling, and re-read telemetry (tests)

Plan: Post-Compaction Rules Re-Read Safeguards Implementation Plan

## Why and what

### Context & Goals

Deliver post-compaction `.agents/rules.md` re-read reminders on Codex (`SessionStart` with `source: "compact"`) and OpenCode (1.x `session.compacted` and 2.x `session.compaction.ended`) from the shared advisory part, migrate unmodified legacy Codex and OpenCode `bkit-rules.*` drivers idempotently on `bkit upgrade`, and update `.bkit/core/.bkit/providers.md` for all five hosts. Enforce the 20,000-character rendered workflow-header ceiling in unit tests, and measure post-compaction `.agents/rules.md` re-reads across `scripts/harvest/bkit-harvest.mjs`, `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/analysis.ts`, and `bkit stats`.

**Ledger rows:** `947-post-compaction-reminder-across-supported-hooks`

## Where it fits

- Group 1: Codex and OpenCode post-compaction hooks, driver migration, header ceiling, and re-read telemetry — this group
  - TASK 1: Add shared compact advisory constant and wire Codex (`SessionStart`) and OpenCode (1.x and 2.x) post-compaction hooks — open
  - TASK 2: Add idempotent hash-checked upgrade migration for legacy Codex and OpenCode `bkit-rules.*` drivers and document it in `docs/migrations.md` — open
  - TASK 3: Add 20,000-character rendered workflow-header ceiling unit test — open
  - TASK 4: Measure post-compaction `.agents/rules.md` re-reads in harvest, telemetry validation, and `bkit stats` — open
  - TASK 5: Rebuild `dist/` and refresh installed mirrors and `.bkit/stats.md` — done

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add shared compact advisory constant and wire Codex (`SessionStart`) and OpenCode (1.x and 2.x) post-compaction hooks
  - **READ:** `docs/architecture.md`: hook part splicing and host mirror boundaries
  - **READ:** `docs/technology.md`: CJS and ESM hook runtime constraints
  - **READ:** `docs/security.md`: fail-open untrusted hook payload handling
  - **READ:** `docs/testing.md`: integration test conventions for spawned and imported host hooks
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files and § Docs rules before editing `.bkit/core/.bkit/providers.md`
  - **READ:** `BKIT_RULES_COMPACT_ADVISORY` in `.bkit/core/hooks/preflight-rules.sh`: exact post-compaction sentence to match byte for byte
  - **READ:** `bkitReadGuardEventV1` in `.bkit/core/.opencode/plugin/bkit-readguard.js`: OpenCode 1.x `session.compacted` event shape (do not edit any readguard or guardrails file)
  - **READ:** `bkitAntigravityRules` in `.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs`: confirm splicing `session-rules-advisory.js` stays compatible with Antigravity's hook
  - **READ:** `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts`: existing Claude `SessionStart` compact advisory assertions
  - **UPDATE:** `rulesReadAdviceOnce` in `.bkit/core/hooks/session-rules-advisory.js`: declare plain `const RULES_COMPACT_ADVISORY` (no `export` or `import` keywords) byte-identical to `BKIT_RULES_COMPACT_ADVISORY`, plus helpers to emit or re-arm post-compaction rules advice per session
  - **UPDATE:** `hooks` in `.bkit/shared/.codex/hooks.json`: register `SessionStart` running `.codex/hooks/bkit-rules.cjs` alongside the existing `PreToolUse` and `PreCompact` groups
  - **UPDATE:** `emit` in `.bkit/core/.codex/hooks/bkit-rules.cjs`: handle `SessionStart` payloads with `source === "compact"` by emitting `RULES_COMPACT_ADVISORY` under `hookEventName: "SessionStart"` (and marking the session advised on non-compact `SessionStart` or `PreToolUse` without duplicating startup advice)
  - **UPDATE:** `bkitRulesPlugin` in `.bkit/core/.opencode/plugin/bkit-rules.js`: subscribe to 1.x `event` (`event?.type === "session.compacted"`) in `server()` and 2.x `ctx.event?.subscribe("session.compaction.ended", ...)` in `setup(ctx)` so the next completed tool result appends `RULES_COMPACT_ADVISORY` once per compaction, leaving the pending compact nudge unspent if a tool call lacks a deliverable result object
  - **UPDATE:** § Rules-read advisory in `.bkit/core/.bkit/providers.md`: update the parts row for `session-rules-advisory.js` and § Rules-read advisory to document Codex `SessionStart` (`source: "compact"`) and OpenCode 1.x/2.x compaction re-arming, remove stale Codex and OpenCode "no note after a compaction" claims, and document Cursor alongside Antigravity as lacking a verified native post-compaction injection route
  - **UPDATE:** `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`: add integration tests covering byte-parity with `preflight-rules.sh`, Codex `SessionStart` compact vs startup/PreToolUse delivery, and OpenCode 1.x and 2.x compaction re-arming
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` and `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` pass, and `.bkit/core/.bkit/providers.md` § Rules-read advisory matches all five hosts
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `RULES_COMPACT_ADVISORY matches BKIT_RULES_COMPACT_ADVISORY in preflight-rules.sh byte for byte` fails on `session-rules-advisory.js` declaring no `RULES_COMPACT_ADVISORY` constant
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `codex bkit-rules.cjs emits compact advisory on SessionStart source compact and startup advisory otherwise` fails on `bkit-rules.cjs` ignoring `source` compact and hardcoding `PreToolUse`
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended` fails on `bkit-rules.js` subscribing to neither compaction event and appending empty text after compaction

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Add idempotent hash-checked upgrade migration for legacy Codex and OpenCode `bkit-rules.*` drivers and document it in `docs/migrations.md`
  - **DEPENDS ON:** 1
  - **READ:** `writeTier2` in `.bkit/core/engine/install/write.ts`: retired-driver replacement (`hasRetiredDriver`), `dryRun` writeset parity, and edited-driver warning flow
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files and § Docs rules before editing `docs/migrations.md`
  - **UPDATE:** `RETIRED_DRIVER_HASHES` in `.bkit/core/engine/install/write.ts`: record the SHA-256 driver hashes of the pre-compaction shipped `.codex/hooks/bkit-rules.cjs` and `.opencode/plugin/bkit-rules.js` templates so `writeTier2` replaces unmodified legacy drivers with the current templates idempotently
  - **UPDATE:** `EDITED_DRIVER_FIXES` in `.bkit/core/engine/install/write.ts`: add stale-driver predicates and manual wiring instructions for customised `.codex/hooks/bkit-rules.cjs` and `.opencode/plugin/bkit-rules.js` drivers that lack post-compaction handling while keeping updated custom drivers silent
  - **UPDATE:** § Migrations in `docs/migrations.md`: add the migration row naming `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`), the release range `6.1.0-6.2.0`, what it rewrites vs warns on, and its unit and integration tests
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: test `writeTier2` on unmodified legacy Codex and OpenCode `bkit-rules.*` drivers (`dryRun`, real write, idempotent repeat run), edited stale drivers (preserved with warning), and updated custom drivers (preserved without warning)
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: test `bkit upgrade` end to end rewriting unmodified legacy Codex and OpenCode `bkit-rules.*` drivers, adding `SessionStart` in `.codex/hooks.json`, preserving customised drivers with a manual note, and passing `bkit check` with zero pending writes
  - **DONE WHEN:** `.bkit/core/engine/install/write.test.ts` and `.bkit/core/engine/commands/install/upgrade.integration.test.ts` pass, and `docs/migrations.md` records the retired Codex and OpenCode `bkit-rules.*` driver migration
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `replaces unedited retired codex and opencode bkit-rules drivers and warns on edited stale drivers` fails on `writeTier2` only updating the managed block and leaving legacy drivers below `// bkit:end` unchanged
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers` fails on `bkit upgrade` keeping the pre-compaction `bkit-rules.cjs` and `bkit-rules.js` drivers

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Add 20,000-character rendered workflow-header ceiling unit test
  - **READ:** `substituteWorkflow` in `.bkit/core/engine/render/trackers.ts`: per-tracker workflow resolution used when rendering host command files
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: extract a helper computing the rendered command header length (`substituteWorkflow(source, tracker).output` with YAML frontmatter stripped, sliced up to the first `\n## ` heading covering Role, Scope, Protocol, Contract/Resume, and Rules) and assert every workflow in `ALL` across `github`, `linear`, `jira`, and `none` stays strictly below 20,000 characters, paired with a synthetic oversized-header check proving the helper flags headers at or above 20,000 characters
  - **DONE WHEN:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` enforces the 20,000-character rendered workflow-header ceiling across all workflows and trackers and passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header` fails on no header-length guard rejecting a synthetic 20,001-character header

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Measure post-compaction `.agents/rules.md` re-reads in harvest, telemetry validation, and `bkit stats`
  - **READ:** `docs/data-schema.md`: checkout and harvest JSONL record boundaries
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files and § Docs rules before editing `.bkit/core/.bkit/jsonl.md` and `docs/observability.md`
  - **UPDATE:** `Tally` in `scripts/harvest/bkit-harvest.mjs`: track pending post-compaction state on each `compaction()` boundary and count at most one `compactionRulesRereads` per compaction when a subsequent tool read (`readPath`) or shell read (`shell`) reads `.agents/rules.md` before the next compaction
  - **UPDATE:** `chatRow` in `scripts/harvest/bkit-harvest.mjs`: emit `compactionRulesRereads` beside `compactions` in `usage.main`, `agents.byAgent[type].usage`, and `usage.total` (plus `normalize` and `validateTotals` parity)
  - **UPDATE:** `validate` in `.bkit/core/engine/ledgers/telemetry.ts`: accept optional non-negative numeric `compactionRulesRereads` (and optional `compactions` / `compactionRulesRereads` on `outcome` rows or `context` blocks alongside `chat` `usage` blocks, checking `compactionRulesRereads <= compactions` and `usage.total.compactionRulesRereads` sum parity when present) while keeping older rows without `compactionRulesRereads` valid
  - **UPDATE:** `runAnalysis` in `.bkit/core/engine/commands/analysis.ts`: aggregate `compactions` and `compactionRulesRereads` into `RunFigures` / `AnalysisReport` and include post-compaction `.agents/rules.md` re-read counts and rate in `reportLines` (handling 0-compaction runs cleanly as `n/a` without division by zero)
  - **UPDATE:** `runFigureSections` in `.bkit/core/engine/commands/stats.ts`: render the post-compaction `.agents/rules.md` re-read summary in `bkit stats` markdown when compaction counts are recorded and handle 0-compaction runs cleanly
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: document optional `compactionRulesRereads` alongside `compactions` in § Per-Kind Fields
  - **UPDATE:** `docs/observability.md`: note post-compaction `.agents/rules.md` re-read tracking in § Harvest — every repo, every chat (bkit repo only)
  - **UPDATE:** `scripts/harvest/bkit-harvest.test.mjs`: test `Tally` and `chatRow` counting post-compaction `.agents/rules.md` re-reads (tool read, shell read, unfulfilled compaction, multiple compactions, and `validateTotals` sum check)
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.test.ts`: test `validate` accepting additive `compactionRulesRereads`, rejecting invalid types or `usage.total.compactionRulesRereads` mismatches, and keeping older rows without `compactionRulesRereads` valid
  - **UPDATE:** `.bkit/core/engine/commands/analysis.test.ts`: test `runAnalysis` (and `buildRepoStats` / `renderStatsMarkdown`) aggregating post-compaction rules re-read counts and rate and handling 0-compaction runs cleanly
  - **DONE WHEN:** `scripts/harvest/bkit-harvest.test.mjs`, `.bkit/core/engine/ledgers/telemetry.test.ts`, `.bkit/core/engine/commands/analysis.test.ts`, and `.bkit/core/engine/commands/stats.test.ts` pass
  - **TEST FIRST:**
    - `scripts/harvest/bkit-harvest.test.mjs` `counts post-compaction .agents/rules.md re-reads beside compactions` fails on `Tally` and `chatRow` omitting `compactionRulesRereads` from `usage`
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `accepts additive compactionRulesRereads and rejects mismatched totals while keeping older rows valid` fails on `validate` not enforcing `usage.total.compactionRulesRereads` sum parity and bounds
    - `.bkit/core/engine/commands/analysis.test.ts` `aggregates post-compaction rules re-read counts and rate and handles zero-compaction runs` fails on `runAnalysis` computing no post-compaction re-read summary

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `session-rules-advisory.js` compact advisory matches `BKIT_RULES_COMPACT_ADVISORY` in `preflight-rules.sh` byte for byte | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 1 |
| Codex `bkit-rules.cjs` emits compact advisory on `SessionStart` with `source: "compact"` and standard advisory otherwise | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 1 |
| OpenCode `bkit-rules.js` re-arms with compact advisory on both 1.x `session.compacted` and 2.x `session.compaction.ended` events | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 1 |
| `writeTier2` replaces unmodified legacy Codex and OpenCode `bkit-rules.*` drivers idempotently, honours `dryRun`, and warns on edited stale drivers | Unit | `.bkit/core/engine/install/write.test.ts` | 2 |
| `bkit upgrade` rewrites unmodified legacy Codex and OpenCode `bkit-rules.*` drivers, registers Codex `SessionStart`, preserves customised drivers with a manual wiring note, and leaves `bkit check` clean | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 2 |
| Every rendered `.bkit/core/workflows/bkit-*.md` header stays under 20,000 characters across all trackers | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| `bkit-harvest.mjs` counts post-compaction `.agents/rules.md` re-reads from transcript tool calls after each compaction boundary | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 4 |
| `telemetry.ts` validates additive compaction re-read fields while keeping older rows without them valid | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 4 |
| `runAnalysis` and `bkit stats` aggregate and render post-compaction rules re-read counts and rate cleanly including zero-compaction runs | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 4 |
