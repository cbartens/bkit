# Brief: group 2 — Challenge round 1 findings (tests)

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
- Group 2: Challenge round 1 findings — this group
  - TASK 6: `rulesReadAdviceOnce` deletes in-process pending compact state before disk write, silently dropping the post-compaction advisory when an existing state file cannot be overwritten — open
  - TASK 7: `Tally.toolUse` counts any shell command mentioning `.agents/rules.md` as a post-compaction re-read, inflating compliance on diffs, status checks, edits, and echo commands — open
  - TASK 8: `computeCompactionRereads` adds unmeasured legacy `compactions` to the re-read denominator and mixes top-level `outcome.compactions` with nested `outcome.context.compactionRulesRereads` — open
  - TASK 9: Shared `/tmp` symlink in `rulesAdvisoryStateDir` lets a local attacker clobber arbitrary existing victim files on compaction and hang or OOM hooks via unbounded `readFileSync` — open
  - TASK 10: OpenCode `bkit-rules.js` rejects on `null` 1.x event input and breaks `setup(ctx)` when `ctx.event.subscribe` throws or rejects — open
- Group 3: Challenge round 1 findings — next
  - TASK 11: `compactionBoundsProblem` accepts `compactionRulesRereads` when `compactions` is omitted, bypassing the `compactionRulesRereads <= compactions` invariant — open
  - TASK 12: Ledger schema validation accepts orphan `compactionRulesRereads` without `compactions` and mixed-scope `outcome` pairs, letting crafted rows forge `>100%` re-read rates — open

## The work

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** `rulesReadAdviceOnce` deletes in-process pending compact state before disk write, silently dropping the post-compaction advisory when an existing state file cannot be overwritten
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/session-rules-advisory.js:94` · **Round:** 1
  - **DONE WHEN:** `rulesReadAdviceOnce` returns `RULES_COMPACT_ADVISORY` once when an existing session state file cannot be overwritten (both when `rearmRulesCompactAdvice` fell back to `rulesCompactPendingInProcess` and when clearing on-disk `"compactPending":true` fails), stays silent on subsequent calls instead of dropping or repeating the nudge (matching `.bkit/core/.bkit/providers.md` § Rules-read advisory in-process fallback contract), and rendered host mirrors (`.agents/plugins/bkit/hooks/bkit-rules.cjs`, `.codex/hooks/bkit-rules.cjs`, `.opencode/plugin/bkit-rules.js`) are refreshed.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `delivers compact advisory once when an existing session state file cannot be overwritten` fails on `rulesReadAdviceOnce` calling `rulesCompactPendingInProcess.delete(file)` before the throwing `fs.writeFileSync` and returning `null` in `catch` because `rulesAdvisedInProcess.has(file)` is already true
<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->
- [ ] **TASK 7:** `Tally.toolUse` counts any shell command mentioning `.agents/rules.md` as a post-compaction re-read, inflating compliance on diffs, status checks, edits, and echo commands
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/harvest/bkit-harvest.mjs:609` · **Round:** 1
  - **DONE WHEN:** `Tally.toolUse` counts a shell command as a post-compaction `.agents/rules.md` re-read only when a command segment actually reads `.agents/rules.md` (matching `shellPlanReads` read-verb filtering for read commands such as `cat`, non-`-i` `sed`, `head`, `tail`, `nl`, `awk`, `less`, `more`, or input redirection, per `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields and `docs/observability.md`), leaving `pendingCompactionRulesReread` true on non-read commands (`git status`, `git diff`, `git add`, `ls`, `test`, `rm`, `sed -i`, `echo`).
  - **TEST FIRST:**
    - `scripts/harvest/bkit-harvest.test.mjs` `ignores non-read shell commands mentioning .agents/rules.md after compaction` fails on `git status .agents/rules.md`, `ls -la .agents/rules.md`, and `echo ".agents/rules.md"` after `compaction()` incrementing `compactionRulesRereads` to 1 instead of staying 0
<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->
- [ ] **TASK 8:** `computeCompactionRereads` adds unmeasured legacy `compactions` to the re-read denominator and mixes top-level `outcome.compactions` with nested `outcome.context.compactionRulesRereads`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/analysis.ts:494` · **Round:** 1
  - **DONE WHEN:** `computeCompactionRereads` aggregates only rows/scopes where both `compactions` and `compactionRulesRereads` are finite non-negative numbers (so legacy `chat` or `outcome` rows lacking `compactionRulesRereads` do not dilute the re-read rate toward `0%`), reads `(compactions, compactionRulesRereads)` as a single coherent pair from either top-level `outcome` or `outcome.context` without cross-mixing scopes (preserving `rereads <= compactions` per `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields), and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `ignores unmeasured legacy compaction rows and keeps outcome and context compaction pairs coherent` fails on legacy `chat` rows without `compactionRulesRereads` pulling a `2/2` (`100.0%`) rate down to `2/6` (`33.3%`) and on an `outcome` row with top-level `compactions: 1` and `context: { compactions: 4, compactionRulesRereads: 3 }` reporting `3/1` (`300.0%`)
<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->
- [ ] **TASK 9:** Shared `/tmp` symlink in `rulesAdvisoryStateDir` lets a local attacker clobber arbitrary existing victim files on compaction and hang or OOM hooks via unbounded `readFileSync`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/session-rules-advisory.js:52` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/hooks/session-rules-advisory.js` (and its rendered mirrors `.codex/hooks/bkit-rules.cjs`, `.opencode/plugin/bkit-rules.js`, `.agents/plugins/bkit/hooks/bkit-rules.cjs`) creates `rulesAdvisoryStateDir()` with mode `0o700`, verifies via `fs.lstatSync` that the state directory is a real non-symlink directory owned by `process.getuid()` (when available) without group or world write bits (`(mode & 0o022) === 0`) before reading, writing or GC'ing (`lstatSync` in `rulesAdvisoryGc`), reads existing state files only via a regular-file descriptor opened with `O_NOFOLLOW` (`fs.constants.O_NOFOLLOW || 0`) and a small byte cap (at most 4096 bytes), writes state files with `O_NOFOLLOW` and mode `0o600`, and falls back fail-open to the in-process `Set`s on `ELOOP`, untrusted directory, or non-regular file (closing the shared-`/tmp` symlink clobber and unbounded-read DoS against `docs/security.md` § Shell-Edit Inspection).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks` fails on `rulesCompactAdvice`, `rearmRulesCompactAdvice`, and `rulesReadAdviceOnce` following a pre-planted symlink in `bkit-rules-advisory-<uid>` to overwrite an existing target file with `{"at":...}` and creating the state directory without `0o700` permissions
<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->
- [ ] **TASK 10:** OpenCode `bkit-rules.js` rejects on `null` 1.x event input and breaks `setup(ctx)` when `ctx.event.subscribe` throws or rejects
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.opencode/plugin/bkit-rules.js:65` · **Round:** 1
  - **DONE WHEN:** `bkitRulesEventV1` parses its argument inside `try/catch` without throwing on `null` input, `setup(ctx)` wraps `ctx.event.subscribe("session.compaction.ended", ...)` in `try/catch` so a subscribe failure still leaves `execute.after` registered and resolves cleanly (preserving the fail-open contract in `.bkit/core/.bkit/providers.md` § Rules-read advisory and `docs/security.md` § Trust boundaries), and `.opencode/plugin/bkit-rules.js` is refreshed.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `opencode bkit-rules.js fails open on null v1 event payload and rejecting v2 event.subscribe` fails on `v1Event(null)` rejecting with `TypeError` before entering `try/catch` and on `setup(ctx)` rejecting when `ctx.event.subscribe` throws
<!-- bkit:task 10 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `session-rules-advisory.js` compact advisory matches `BKIT_RULES_COMPACT_ADVISORY` in `preflight-rules.sh` byte for byte | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 1 |
| Codex `bkit-rules.cjs` emits compact advisory on `SessionStart` with `source: "compact"` and standard advisory otherwise | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 1 |
| OpenCode `bkit-rules.js` re-arms with compact advisory on both 1.x `session.compacted` and 2.x `session.compaction.ended` events | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 1 |
| `bkit-harvest.mjs` counts post-compaction `.agents/rules.md` re-reads from transcript tool calls after each compaction boundary | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 4 |
| `runAnalysis` and `bkit stats` aggregate and render post-compaction rules re-read counts and rate cleanly including zero-compaction runs | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 4 |
| delivers compact advisory once when an existing session state file cannot be overwritten | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 6 |
| ignores non-read shell commands mentioning .agents/rules.md after compaction | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 7 |
| ignores unmeasured legacy compaction rows and keeps outcome and context compaction pairs coherent | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 8 |
| refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 9 |
| opencode bkit-rules.js fails open on null v1 event payload and rejecting v2 event.subscribe | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 10 |
| resolves outcome compaction pairs from one scope and ignores non-integer compaction values | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 12 |
