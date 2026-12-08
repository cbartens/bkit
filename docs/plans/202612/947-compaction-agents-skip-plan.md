# Post-Compaction Rules Re-Read Safeguards Implementation Plan

## Context & Goals

Deliver post-compaction `.agents/rules.md` re-read reminders on Codex (`SessionStart` with `source: "compact"`) and OpenCode (1.x `session.compacted` and 2.x `session.compaction.ended`) from the shared advisory part, migrate unmodified legacy Codex and OpenCode `bkit-rules.*` drivers idempotently on `bkit upgrade`, and update `.bkit/core/.bkit/providers.md` for all five hosts. Enforce the 20,000-character rendered workflow-header ceiling in unit tests, and measure post-compaction `.agents/rules.md` re-reads across `scripts/harvest/bkit-harvest.mjs`, `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/analysis.ts`, and `bkit stats`.

**Ledger rows:** `947-post-compaction-reminder-across-supported-hooks`

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes — hook parts, install lifecycle, host mirrors, and producer harvest boundaries | `docs/architecture.md` § Package boundaries, § Consumer Integration Model, § Install Lifecycle (Three Phases), and § File placement | covered | None. Edit canonical `.bkit/core/` and `.bkit/shared/` sources, keep retired-driver replacement in `.bkit/core/engine/install/write.ts`, and regenerate `dist/` and mirrors in Task 5. |
| Technology | `docs/technology.md` | yes — runtime, module format, build output, and test conventions | `docs/technology.md` § Stack, § Build & Output, and § Conventions | covered | None. Keep `session-rules-advisory.js` free of `import` and `export` keywords so spliced CJS and ESM hooks both parse cleanly. |
| Security | `docs/security.md` | yes — hook payload handling and ledger input validation | `docs/security.md` § Trust boundaries and § Input validation | covered | None. Keep host hooks fail-open without executing payload content, and validate optional numeric telemetry fields in `telemetry.ts`. |
| Testing | `docs/testing.md` | yes — unit, script, and CLI integration tiers | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, and § Running locally | covered | None. Place hook runtime and CLI upgrade checks in `*.integration.test.ts`, engine checks in `*.test.ts`, and harvest checks in `scripts/harvest/bkit-harvest.test.mjs`. |
| Observability | `docs/observability.md` | yes — harvest scan and stats ledger reporting | `docs/observability.md` § Harvest — every repo, every chat (bkit repo only) | partial | Update `docs/observability.md` in Task 4 to note post-compaction `.agents/rules.md` re-read counts alongside compactions. |
| Data schema | `docs/data-schema.md` | yes — persistent checkout and harvest JSONL records | `docs/data-schema.md` § Checkout records and § Maintainer harvest records; `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields | partial | `docs/data-schema.md` delegates per-kind JSONL fields to `.bkit/jsonl.md`; update `.bkit/core/.bkit/jsonl.md` in Task 4 for `compactionRulesRereads`. |
| Capabilities | `docs/capabilities.md` | yes — reuse and single-owner check | `docs/capabilities.md` § Register | covered | None. No new capability rule in `scripts/graphify/bkit-graph-drift-rules.json` changes status. |
| Host adaptation | `.bkit/core/.bkit/providers.md` | yes — per-host hook delivery and post-compaction behaviour | `.bkit/core/.bkit/providers.md` § GateGuard (parts table) and § Rules-read advisory | partial | Update `.bkit/core/.bkit/providers.md` in Task 1 to document Codex `SessionStart` and OpenCode 1.x/2.x compaction re-arming, plus Cursor alongside Antigravity as lacking a verified native post-compaction injection route. |
| Migrations | `docs/migrations.md` | yes — register of engine upgrade migrations | `docs/migrations.md` § Migrations | partial | Add the retired Codex and OpenCode `bkit-rules.*` driver migration row to `docs/migrations.md` in Task 2. |
| Deployments | `docs/deployments.md` | no — no CI workflow, branch-protection, or release-pipeline change | `none` | none | Not applicable: no `.github/workflows/*` or release behaviour changes. |
| UI design | `docs/design.md` | no — CLI, hook, and telemetry changes with no UI surface | `none` | none | Not applicable: no user interface components change. |
| Signal noise | `docs/noise.md` | no — no log-level downgrade, alert threshold, or mute rule changes | `none` | none | Not applicable: no signal is muted or downgraded. |
| Local setup | `docs/setup.md` | no — no developer prerequisites, env vars, or local services change | `none` | none | Not applicable: existing Node, pnpm, and Vitest setup is unchanged. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Shared post-compaction advisory constant and re-arming helpers | `.bkit/core/hooks/session-rules-advisory.js` | `git grep` for `RULES_READ_ADVISORY`, `BKIT_RULES_COMPACT_ADVISORY`, and `session-rules-advisory.js`; inspected `docs/capabilities.md` | `.bkit/core/hooks/session-rules-advisory.js` and `.bkit/core/hooks/preflight-rules.sh` — shell part already holds `BKIT_RULES_COMPACT_ADVISORY`; JS part holds `RULES_READ_ADVISORY` and OS-temp session dedup | EXTEND | Add plain `const RULES_COMPACT_ADVISORY` (byte-identical to `BKIT_RULES_COMPACT_ADVISORY`) and post-compaction helper functions in `session-rules-advisory.js` without `import` or `export` keywords so `renderParts` splices cleanly into CJS and ESM hooks. |
| Codex `SessionStart` compact advisory registration and emission | `.bkit/core/.codex/hooks/bkit-rules.cjs` | `git grep` for `bkit-rules.cjs` across `.bkit/shared/.codex/` and `.bkit/core/.codex/`; inspected `.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs` | `.bkit/shared/.codex/hooks.json` and `.bkit/core/.codex/hooks/bkit-rules.cjs` — already wire `PreToolUse` first-turn rules advice | EXTEND | Register `SessionStart` in `.bkit/shared/.codex/hooks.json` and extend `.bkit/core/.codex/hooks/bkit-rules.cjs` to emit `RULES_COMPACT_ADVISORY` with `hookEventName: "SessionStart"` when `source === "compact"` while keeping `PreToolUse` once-per-session startup behaviour. |
| OpenCode 1.x and 2.x compaction event re-arming | `.bkit/core/.opencode/plugin/bkit-rules.js` | `git grep` for `session.compacted` across `.bkit/core/.opencode/plugin/`; inspected `.bkit/core/.opencode/plugin/bkit-readguard.js` | `.bkit/core/.opencode/plugin/bkit-rules.js` and `.bkit/core/.opencode/plugin/bkit-readguard.js` — `bkit-rules.js` already exports the dual 1.x `server()` and 2.x `setup(ctx)` plugin | EXTEND | Subscribe to 1.x `event` (`session.compacted`) in `server()` and 2.x `ctx.event.subscribe("session.compaction.ended", ...)` (guarded when `ctx.event?.subscribe` is present) in `setup(ctx)` so the next tool result carries `RULES_COMPACT_ADVISORY` once per compaction. |
| Idempotent hash-checked upgrade migration for legacy Codex and OpenCode `bkit-rules.*` drivers | `.bkit/core/engine/install/write.ts` | `git grep` for `RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, and `writeTier2` across `.bkit/core/engine/install/` | `.bkit/core/engine/install/write.ts` — `RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, and `hasRetiredDriver` inside `writeTier2` already migrate retired Antigravity, Claude, and Codex hook drivers | EXTEND | Add the shipped legacy `.codex/hooks/bkit-rules.cjs` and `.opencode/plugin/bkit-rules.js` driver SHA-256 digests to `RETIRED_DRIVER_HASHES` and stale-driver checks/messages to `EDITED_DRIVER_FIXES`, plus a row in `docs/migrations.md`. |
| Workflow header 20,000-character compaction-cut guard | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | `git grep` for `substituteWorkflow` and `ALL` in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` — already audits every `.bkit/core/workflows/bkit-*.md` across trackers | EXTEND | Add a unit test checking that every rendered workflow's header before the first `\n## ` section stays under 20,000 characters across all trackers, plus a helper check on an oversized header. |
| Post-compaction `.agents/rules.md` re-read counting and `bkit stats` reporting | `scripts/harvest/bkit-harvest.mjs` | `git grep` for `compactions` across `scripts/harvest/bkit-harvest.mjs`, `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/analysis.ts`, and `.bkit/core/engine/commands/stats.ts` | `Tally` in `scripts/harvest/bkit-harvest.mjs`, `validate` in `telemetry.ts`, `runAnalysis` in `analysis.ts`, and `runFigureSections` in `stats.ts` | EXTEND | Extend `Tally` and `chatRow` in `bkit-harvest.mjs` to count `.agents/rules.md` reads after each compaction (`compactionRulesRereads`), validate optional additive fields in `telemetry.ts`, and aggregate and render post-compaction re-read counts and rate in `analysis.ts` and `stats.ts`. |

## Derived Test Matrix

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
| delivers compact advisory once when an existing session state file cannot be overwritten | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 6 |
| ignores non-read shell commands mentioning .agents/rules.md after compaction | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 7 |
| ignores unmeasured legacy compaction rows and keeps outcome and context compaction pairs coherent | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 8 |
| refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 9 |
| opencode bkit-rules.js fails open on null v1 event payload and rejecting v2 event.subscribe | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 10 |
| rejects compactionRulesRereads when compactions is omitted | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 11 |
| rejects compactionRulesRereads when compactions is omitted on outcome and chat rows | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 12 |
| resolves outcome compaction pairs from one scope and ignores non-integer compaction values | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 12 |
| persists rules advisory state across invocations on non-POSIX platforms without process.getuid and synthetic 0o777 dir mode | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 13 |
| rejects malformed compaction fields inside chat usage.byRun object maps and sub-blocks | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 14 |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Codex and OpenCode post-compaction hooks, driver migration, header ceiling, and re-read telemetry

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add shared compact advisory constant and wire Codex (`SessionStart`) and OpenCode (1.x and 2.x) post-compaction hooks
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

- [x] **TASK 2:** Add idempotent hash-checked upgrade migration for legacy Codex and OpenCode `bkit-rules.*` drivers and document it in `docs/migrations.md`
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

- [x] **TASK 3:** Add 20,000-character rendered workflow-header ceiling unit test
  - **READ:** `substituteWorkflow` in `.bkit/core/engine/render/trackers.ts`: per-tracker workflow resolution used when rendering host command files
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: extract a helper computing the rendered command header length (`substituteWorkflow(source, tracker).output` with YAML frontmatter stripped, sliced up to the first `\n## ` heading covering Role, Scope, Protocol, Contract/Resume, and Rules) and assert every workflow in `ALL` across `github`, `linear`, `jira`, and `none` stays strictly below 20,000 characters, paired with a synthetic oversized-header check proving the helper flags headers at or above 20,000 characters
  - **DONE WHEN:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` enforces the 20,000-character rendered workflow-header ceiling across all workflows and trackers and passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header` fails on no header-length guard rejecting a synthetic 20,001-character header

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Measure post-compaction `.agents/rules.md` re-reads in harvest, telemetry validation, and `bkit stats`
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

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Rebuild `dist/` and refresh installed mirrors and `.bkit/stats.md`
  - **DEPENDS ON:** 1, 2, 3, 4
  - **UPDATE:** `dist/cli.js`: recompile `.bkit/core/engine/**/*.ts` into `dist/` via `pnpm build`
  - **UPDATE:** `.codex/hooks.json`: re-render Codex hooks mirror via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.codex/hooks/bkit-rules.cjs`: re-render Codex `bkit-rules.cjs` mirror via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.opencode/plugin/bkit-rules.js`: re-render OpenCode `bkit-rules.js` mirror via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.agents/plugins/bkit/hooks/bkit-rules.cjs`: re-render Antigravity `bkit-rules.cjs` managed block via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/providers.md`: re-render `.bkit/providers.md` mirror via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/jsonl.md`: re-render `.bkit/jsonl.md` mirror via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/stats.md`: refresh repository stats output if changed via `node dist/cli.js stats`
  - **DONE WHEN:** `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, and `node dist/cli.js check` exit 0 with 0 pending writes
  - **TEST FIRST:** n/a — generated compiler output in `dist/` and rendered host mirrors

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 6 start -->

- [x] **TASK 6:** `rulesReadAdviceOnce` deletes in-process pending compact state before disk write, silently dropping the post-compaction advisory when an existing state file cannot be overwritten
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/session-rules-advisory.js:94` · **Round:** 1
  - **DONE WHEN:** `rulesReadAdviceOnce` returns `RULES_COMPACT_ADVISORY` once when an existing session state file cannot be overwritten (both when `rearmRulesCompactAdvice` fell back to `rulesCompactPendingInProcess` and when clearing on-disk `"compactPending":true` fails), stays silent on subsequent calls instead of dropping or repeating the nudge (matching `.bkit/core/.bkit/providers.md` § Rules-read advisory in-process fallback contract), and rendered host mirrors (`.agents/plugins/bkit/hooks/bkit-rules.cjs`, `.codex/hooks/bkit-rules.cjs`, `.opencode/plugin/bkit-rules.js`) are refreshed.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `delivers compact advisory once when an existing session state file cannot be overwritten` fails on `rulesReadAdviceOnce` calling `rulesCompactPendingInProcess.delete(file)` before the throwing `fs.writeFileSync` and returning `null` in `catch` because `rulesAdvisedInProcess.has(file)` is already true

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** `Tally.toolUse` counts any shell command mentioning `.agents/rules.md` as a post-compaction re-read, inflating compliance on diffs, status checks, edits, and echo commands
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/harvest/bkit-harvest.mjs:609` · **Round:** 1
  - **DONE WHEN:** `Tally.toolUse` counts a shell command as a post-compaction `.agents/rules.md` re-read only when a command segment actually reads `.agents/rules.md` (matching `shellPlanReads` read-verb filtering for read commands such as `cat`, non-`-i` `sed`, `head`, `tail`, `nl`, `awk`, `less`, `more`, or input redirection, per `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields and `docs/observability.md`), leaving `pendingCompactionRulesReread` true on non-read commands (`git status`, `git diff`, `git add`, `ls`, `test`, `rm`, `sed -i`, `echo`).
  - **TEST FIRST:**
    - `scripts/harvest/bkit-harvest.test.mjs` `ignores non-read shell commands mentioning .agents/rules.md after compaction` fails on `git status .agents/rules.md`, `ls -la .agents/rules.md`, and `echo ".agents/rules.md"` after `compaction()` incrementing `compactionRulesRereads` to 1 instead of staying 0

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** `computeCompactionRereads` adds unmeasured legacy `compactions` to the re-read denominator and mixes top-level `outcome.compactions` with nested `outcome.context.compactionRulesRereads`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/analysis.ts:494` · **Round:** 1
  - **DONE WHEN:** `computeCompactionRereads` aggregates only rows/scopes where both `compactions` and `compactionRulesRereads` are finite non-negative numbers (so legacy `chat` or `outcome` rows lacking `compactionRulesRereads` do not dilute the re-read rate toward `0%`), reads `(compactions, compactionRulesRereads)` as a single coherent pair from either top-level `outcome` or `outcome.context` without cross-mixing scopes (preserving `rereads <= compactions` per `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields), and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `ignores unmeasured legacy compaction rows and keeps outcome and context compaction pairs coherent` fails on legacy `chat` rows without `compactionRulesRereads` pulling a `2/2` (`100.0%`) rate down to `2/6` (`33.3%`) and on an `outcome` row with top-level `compactions: 1` and `context: { compactions: 4, compactionRulesRereads: 3 }` reporting `3/1` (`300.0%`)

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** Shared `/tmp` symlink in `rulesAdvisoryStateDir` lets a local attacker clobber arbitrary existing victim files on compaction and hang or OOM hooks via unbounded `readFileSync`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/session-rules-advisory.js:52` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/hooks/session-rules-advisory.js` (and its rendered mirrors `.codex/hooks/bkit-rules.cjs`, `.opencode/plugin/bkit-rules.js`, `.agents/plugins/bkit/hooks/bkit-rules.cjs`) creates `rulesAdvisoryStateDir()` with mode `0o700`, verifies via `fs.lstatSync` that the state directory is a real non-symlink directory owned by `process.getuid()` (when available) without group or world write bits (`(mode & 0o022) === 0`) before reading, writing or GC'ing (`lstatSync` in `rulesAdvisoryGc`), reads existing state files only via a regular-file descriptor opened with `O_NOFOLLOW` (`fs.constants.O_NOFOLLOW || 0`) and a small byte cap (at most 4096 bytes), writes state files with `O_NOFOLLOW` and mode `0o600`, and falls back fail-open to the in-process `Set`s on `ELOOP`, untrusted directory, or non-regular file (closing the shared-`/tmp` symlink clobber and unbounded-read DoS against `docs/security.md` § Shell-Edit Inspection).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks` fails on `rulesCompactAdvice`, `rearmRulesCompactAdvice`, and `rulesReadAdviceOnce` following a pre-planted symlink in `bkit-rules-advisory-<uid>` to overwrite an existing target file with `{"at":...}` and creating the state directory without `0o700` permissions

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** OpenCode `bkit-rules.js` rejects on `null` 1.x event input and breaks `setup(ctx)` when `ctx.event.subscribe` throws or rejects
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.opencode/plugin/bkit-rules.js:65` · **Round:** 1
  - **DONE WHEN:** `bkitRulesEventV1` parses its argument inside `try/catch` without throwing on `null` input, `setup(ctx)` wraps `ctx.event.subscribe("session.compaction.ended", ...)` in `try/catch` so a subscribe failure still leaves `execute.after` registered and resolves cleanly (preserving the fail-open contract in `.bkit/core/.bkit/providers.md` § Rules-read advisory and `docs/security.md` § Trust boundaries), and `.opencode/plugin/bkit-rules.js` is refreshed.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `opencode bkit-rules.js fails open on null v1 event payload and rejecting v2 event.subscribe` fails on `v1Event(null)` rejecting with `TypeError` before entering `try/catch` and on `setup(ctx)` rejecting when `ctx.event.subscribe` throws

<!-- bkit:task 10 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 11 start -->

- [x] **TASK 11:** `compactionBoundsProblem` accepts `compactionRulesRereads` when `compactions` is omitted, bypassing the `compactionRulesRereads <= compactions` invariant
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/telemetry.ts:1603` · **Round:** 1
  - **DONE WHEN:** `compactionBoundsProblem` rejects any `outcome`, `outcome.context`, `chat.usage.total`, `chat.usage.main`, or `chat.agents.byAgent.*.usage` object carrying `compactionRulesRereads` without a matching non-negative integer `compactions` field (enforcing `compactionRulesRereads <= compactions` in `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields and `docs/security.md` § Input validation while keeping older rows without `compactionRulesRereads` valid), and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `rejects compactionRulesRereads when compactions is omitted` fails on `validate` returning `{ ok: true }` for `outcome` and `chat` rows carrying `compactionRulesRereads: 2` with `compactions` omitted

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** Ledger schema validation accepts orphan `compactionRulesRereads` without `compactions` and mixed-scope `outcome` pairs, letting crafted rows forge `>100%` re-read rates
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/telemetry.ts:1593` · **Round:** 1
  - **DONE WHEN:** `compactionBoundsProblem` in `.bkit/core/engine/ledgers/telemetry.ts` rejects any `outcome`, `outcome.context`, `chat.usage.total`, `chat.usage.main`, or `chat.agents.byAgent.<name>.usage` object that specifies `compactionRulesRereads` without a matching non-negative integer `compactions` (enforcing `compactionRulesRereads <= compactions` per `docs/security.md` § Input validation and `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields), `computeCompactionRereads` in `.bkit/core/engine/commands/analysis.ts` resolves each `outcome` row's `(compactions, compactionRulesRereads)` pair atomically from one scope (top-level when either top-level field is present, else `context`) and accepts only non-negative integers (`Number.isInteger(v) && v >= 0`) on both `outcome` and `chat` rows, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `rejects compactionRulesRereads when compactions is omitted on outcome and chat rows` fails on `validate` returning `{ ok: true }` for an `outcome` row or `chat` `usage` block carrying `compactionRulesRereads: 2` with `compactions` omitted
    - `.bkit/core/engine/commands/analysis.test.ts` `resolves outcome compaction pairs from one scope and ignores non-integer compaction values` fails on `runAnalysis` combining top-level `compactions: 0` with `context.compactionRulesRereads: 2` into `2/0 (n/a)` and summing non-integer values without validation

<!-- bkit:task 12 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 2 findings

<!-- bkit:task 13 start -->

- [x] **TASK 13:** `isTrustedRulesStateDir` unconditionally requires `(st.mode & 0o022) === 0`, breaking on-disk session deduplication and GC on Windows where libuv reports `0o777` for every writable directory
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/session-rules-advisory.js:42` · **Round:** 2
  - **DONE WHEN:** `isTrustedRulesStateDir` in `.bkit/core/hooks/session-rules-advisory.js` enforces `(st.mode & 0o022) === 0` only alongside the POSIX UID check (`typeof process.getuid === "function"`), while still requiring `st.isDirectory() && !st.isSymbolicLink()` on every platform (preserving POSIX shared-`/tmp` hardening per `docs/security.md` § Trust boundaries and once-per-session parity per `.bkit/core/.bkit/providers.md` § Rules-read advisory so Windows Codex and Antigravity subprocess hooks do not re-emit startup advice or deny every tool call), and rendered host mirrors (`.agents/plugins/bkit/hooks/bkit-rules.cjs`, `.codex/hooks/bkit-rules.cjs`, `.opencode/plugin/bkit-rules.js`) are refreshed.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `persists rules advisory state across invocations on non-POSIX platforms without process.getuid and synthetic 0o777 dir mode` fails on evaluating `session-rules-advisory.js` in two separate `vm` contexts (simulating consecutive Codex subprocess invocations on Windows with no `process.getuid` and `fs.lstatSync` returning `mode: 0o40777`) throwing `Untrusted rules advisory state dir`, writing no state file, and emitting `RULES_READ_ADVISORY` on both invocations instead of `null` on the second

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** `validate` checks `chat.usage.byRun` only when it is an array, letting malformed object-map `usage.byRun.<runKey>` and `.main`/`.agents` compaction fields bypass ledger validation while `analysis.ts` rejects them
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/telemetry.ts:1932` · **Round:** 2
  - **DONE WHEN:** `validate` in `.bkit/core/engine/ledgers/telemetry.ts` validates `chat.usage.byRun` for the documented object-map shape (`{ <run key>: { main?, agents? } }`) as well as `null` and arrays, rejecting non-object primitive `usage.byRun` values and applying `compactionBoundsProblem` to each run entry and its `.main` and `.agents` sub-blocks (matching `chatByRunValid` in `.bkit/core/engine/commands/analysis.ts`, `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields, and `docs/security.md` § Input validation), and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `rejects malformed compaction fields inside chat usage.byRun object maps and sub-blocks` fails on `validate` returning `{ ok: true }` for `chat` rows carrying `usage.byRun: { "run-1": { main: { turns: 1, compactionRulesRereads: 1 } } }` and `usage.byRun: { "run-1": { compactions: 1, compactionRulesRereads: 3 } }`

<!-- bkit:task 14 end -->
<!-- bkit:group 4 end -->
