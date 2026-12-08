# Brief: group 3 — Challenge round 1 findings (tests)

Plan: Post-Compaction Rules Re-Read Safeguards Implementation Plan

## Why and what

### Context & Goals

Deliver post-compaction `.agents/rules.md` re-read reminders on Codex (`SessionStart` with `source: "compact"`) and OpenCode (1.x `session.compacted` and 2.x `session.compaction.ended`) from the shared advisory part, migrate unmodified legacy Codex and OpenCode `bkit-rules.*` drivers idempotently on `bkit upgrade`, and update `.bkit/core/.bkit/providers.md` for all five hosts. Enforce the 20,000-character rendered workflow-header ceiling in unit tests, and measure post-compaction `.agents/rules.md` re-reads across `scripts/harvest/bkit-harvest.mjs`, `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/analysis.ts`, and `bkit stats`.

**Ledger rows:** `947-post-compaction-reminder-across-supported-hooks`

## Where it fits

- Group 1: Codex and OpenCode post-compaction hooks, driver migration, header ceiling, and re-read telemetry — done
  - TASK 1: Add shared compact advisory constant and wire Codex (`SessionStart`) and OpenCode (1.x and 2.x) post-compaction hooks — done
  - TASK 2: Add idempotent hash-checked upgrade migration for legacy Codex and OpenCode `bkit-rules.*` drivers and document it in `docs/migrations.md` — done
  - TASK 3: Add 20,000-character rendered workflow-header ceiling unit test — done
  - TASK 4: Measure post-compaction `.agents/rules.md` re-reads in harvest, telemetry validation, and `bkit stats` — done
  - TASK 5: Rebuild `dist/` and refresh installed mirrors and `.bkit/stats.md` — done
- Group 2: Challenge round 1 findings — done
  - TASK 6: `rulesReadAdviceOnce` deletes in-process pending compact state before disk write, silently dropping the post-compaction advisory when an existing state file cannot be overwritten — done
  - TASK 7: `Tally.toolUse` counts any shell command mentioning `.agents/rules.md` as a post-compaction re-read, inflating compliance on diffs, status checks, edits, and echo commands — done
  - TASK 8: `computeCompactionRereads` adds unmeasured legacy `compactions` to the re-read denominator and mixes top-level `outcome.compactions` with nested `outcome.context.compactionRulesRereads` — done
  - TASK 9: Shared `/tmp` symlink in `rulesAdvisoryStateDir` lets a local attacker clobber arbitrary existing victim files on compaction and hang or OOM hooks via unbounded `readFileSync` — done
  - TASK 10: OpenCode `bkit-rules.js` rejects on `null` 1.x event input and breaks `setup(ctx)` when `ctx.event.subscribe` throws or rejects — done
- Group 3: Challenge round 1 findings — this group
  - TASK 11: `compactionBoundsProblem` accepts `compactionRulesRereads` when `compactions` is omitted, bypassing the `compactionRulesRereads <= compactions` invariant — open
  - TASK 12: Ledger schema validation accepts orphan `compactionRulesRereads` without `compactions` and mixed-scope `outcome` pairs, letting crafted rows forge `>100%` re-read rates — open

## The work

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** `compactionBoundsProblem` accepts `compactionRulesRereads` when `compactions` is omitted, bypassing the `compactionRulesRereads <= compactions` invariant
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/telemetry.ts:1603` · **Round:** 1
  - **DONE WHEN:** `compactionBoundsProblem` rejects any `outcome`, `outcome.context`, `chat.usage.total`, `chat.usage.main`, or `chat.agents.byAgent.*.usage` object carrying `compactionRulesRereads` without a matching non-negative integer `compactions` field (enforcing `compactionRulesRereads <= compactions` in `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields and `docs/security.md` § Input validation while keeping older rows without `compactionRulesRereads` valid), and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `rejects compactionRulesRereads when compactions is omitted` fails on `validate` returning `{ ok: true }` for `outcome` and `chat` rows carrying `compactionRulesRereads: 2` with `compactions` omitted

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** Ledger schema validation accepts orphan `compactionRulesRereads` without `compactions` and mixed-scope `outcome` pairs, letting crafted rows forge `>100%` re-read rates
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/telemetry.ts:1593` · **Round:** 1
  - **DONE WHEN:** `compactionBoundsProblem` in `.bkit/core/engine/ledgers/telemetry.ts` rejects any `outcome`, `outcome.context`, `chat.usage.total`, `chat.usage.main`, or `chat.agents.byAgent.<name>.usage` object that specifies `compactionRulesRereads` without a matching non-negative integer `compactions` (enforcing `compactionRulesRereads <= compactions` per `docs/security.md` § Input validation and `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields), `computeCompactionRereads` in `.bkit/core/engine/commands/analysis.ts` resolves each `outcome` row's `(compactions, compactionRulesRereads)` pair atomically from one scope (top-level when either top-level field is present, else `context`) and accepts only non-negative integers (`Number.isInteger(v) && v >= 0`) on both `outcome` and `chat` rows, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `rejects compactionRulesRereads when compactions is omitted on outcome and chat rows` fails on `validate` returning `{ ok: true }` for an `outcome` row or `chat` `usage` block carrying `compactionRulesRereads: 2` with `compactions` omitted
    - `.bkit/core/engine/commands/analysis.test.ts` `resolves outcome compaction pairs from one scope and ignores non-integer compaction values` fails on `runAnalysis` combining top-level `compactions: 0` with `context.compactionRulesRereads: 2` into `2/0 (n/a)` and summing non-integer values without validation

<!-- bkit:task 12 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `telemetry.ts` validates additive compaction re-read fields while keeping older rows without them valid | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 4 |
| `runAnalysis` and `bkit stats` aggregate and render post-compaction rules re-read counts and rate cleanly including zero-compaction runs | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 4 |
| ignores unmeasured legacy compaction rows and keeps outcome and context compaction pairs coherent | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 8 |
| rejects compactionRulesRereads when compactions is omitted | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 11 |
| rejects compactionRulesRereads when compactions is omitted on outcome and chat rows | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 12 |
| resolves outcome compaction pairs from one scope and ignores non-integer compaction values | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 12 |
