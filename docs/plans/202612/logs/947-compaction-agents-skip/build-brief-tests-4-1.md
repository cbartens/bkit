# Brief: group 4 — Challenge round 2 findings (tests)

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
- Group 3: Challenge round 1 findings — done
  - TASK 11: `compactionBoundsProblem` accepts `compactionRulesRereads` when `compactions` is omitted, bypassing the `compactionRulesRereads <= compactions` invariant — done
  - TASK 12: Ledger schema validation accepts orphan `compactionRulesRereads` without `compactions` and mixed-scope `outcome` pairs, letting crafted rows forge `>100%` re-read rates — done
- Group 4: Challenge round 2 findings — this group
  - TASK 13: `isTrustedRulesStateDir` unconditionally requires `(st.mode & 0o022) === 0`, breaking on-disk session deduplication and GC on Windows where libuv reports `0o777` for every writable directory — open
  - TASK 14: `validate` checks `chat.usage.byRun` only when it is an array, letting malformed object-map `usage.byRun.<runKey>` and `.main`/`.agents` compaction fields bypass ledger validation while `analysis.ts` rejects them — open

## The work

<!-- bkit:task 13 start -->
- [ ] **TASK 13:** `isTrustedRulesStateDir` unconditionally requires `(st.mode & 0o022) === 0`, breaking on-disk session deduplication and GC on Windows where libuv reports `0o777` for every writable directory
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/session-rules-advisory.js:42` · **Round:** 2
  - **DONE WHEN:** `isTrustedRulesStateDir` in `.bkit/core/hooks/session-rules-advisory.js` enforces `(st.mode & 0o022) === 0` only alongside the POSIX UID check (`typeof process.getuid === "function"`), while still requiring `st.isDirectory() && !st.isSymbolicLink()` on every platform (preserving POSIX shared-`/tmp` hardening per `docs/security.md` § Trust boundaries and once-per-session parity per `.bkit/core/.bkit/providers.md` § Rules-read advisory so Windows Codex and Antigravity subprocess hooks do not re-emit startup advice or deny every tool call), and rendered host mirrors (`.agents/plugins/bkit/hooks/bkit-rules.cjs`, `.codex/hooks/bkit-rules.cjs`, `.opencode/plugin/bkit-rules.js`) are refreshed.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `persists rules advisory state across invocations on non-POSIX platforms without process.getuid and synthetic 0o777 dir mode` fails on evaluating `session-rules-advisory.js` in two separate `vm` contexts (simulating consecutive Codex subprocess invocations on Windows with no `process.getuid` and `fs.lstatSync` returning `mode: 0o40777`) throwing `Untrusted rules advisory state dir`, writing no state file, and emitting `RULES_READ_ADVISORY` on both invocations instead of `null` on the second
<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->
- [ ] **TASK 14:** `validate` checks `chat.usage.byRun` only when it is an array, letting malformed object-map `usage.byRun.<runKey>` and `.main`/`.agents` compaction fields bypass ledger validation while `analysis.ts` rejects them
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/telemetry.ts:1932` · **Round:** 2
  - **DONE WHEN:** `validate` in `.bkit/core/engine/ledgers/telemetry.ts` validates `chat.usage.byRun` for the documented object-map shape (`{ <run key>: { main?, agents? } }`) as well as `null` and arrays, rejecting non-object primitive `usage.byRun` values and applying `compactionBoundsProblem` to each run entry and its `.main` and `.agents` sub-blocks (matching `chatByRunValid` in `.bkit/core/engine/commands/analysis.ts`, `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields, and `docs/security.md` § Input validation), and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `rejects malformed compaction fields inside chat usage.byRun object maps and sub-blocks` fails on `validate` returning `{ ok: true }` for `chat` rows carrying `usage.byRun: { "run-1": { main: { turns: 1, compactionRulesRereads: 1 } } }` and `usage.byRun: { "run-1": { compactions: 1, compactionRulesRereads: 3 } }`
<!-- bkit:task 14 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `session-rules-advisory.js` compact advisory matches `BKIT_RULES_COMPACT_ADVISORY` in `preflight-rules.sh` byte for byte | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 1 |
| Codex `bkit-rules.cjs` emits compact advisory on `SessionStart` with `source: "compact"` and standard advisory otherwise | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 1 |
| OpenCode `bkit-rules.js` re-arms with compact advisory on both 1.x `session.compacted` and 2.x `session.compaction.ended` events | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 1 |
| `telemetry.ts` validates additive compaction re-read fields while keeping older rows without them valid | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 4 |
| delivers compact advisory once when an existing session state file cannot be overwritten | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 6 |
| refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 9 |
| opencode bkit-rules.js fails open on null v1 event payload and rejecting v2 event.subscribe | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 10 |
| rejects compactionRulesRereads when compactions is omitted | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 11 |
| rejects compactionRulesRereads when compactions is omitted on outcome and chat rows | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 12 |
| persists rules advisory state across invocations on non-POSIX platforms without process.getuid and synthetic 0o777 dir mode | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 13 |
| rejects malformed compaction fields inside chat usage.byRun object maps and sub-blocks | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 14 |
