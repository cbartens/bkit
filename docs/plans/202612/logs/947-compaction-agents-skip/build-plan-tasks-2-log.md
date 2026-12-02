Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 6: `rulesReadAdviceOnce` deletes in-process pending compact state before disk write, silently dropping the post-compaction advisory when an existing state file cannot be overwritten — preserved pending compact state across unwritable state-file writes, tracked spent unwritable `"compactPending":true` files in-process so `RULES_COMPACT_ADVISORY` fires once and stays silent afterward, and refreshed rendered mirrors (`.bkit/core/hooks/session-rules-advisory.js`)
DONE — TASK 7: `Tally.toolUse` counts any shell command mentioning `.agents/rules.md` as a post-compaction re-read, inflating compliance on diffs, status checks, edits, and echo commands — restricted shell post-compaction `.agents/rules.md` detection to read segments (`cat`, non-`-i` `sed`, `head`, `tail`, `nl`, `awk`, `less`, `more`, and `< .agents/rules.md` input redirection) (`scripts/harvest/bkit-harvest.mjs`)
DONE — TASK 8: `computeCompactionRereads` adds unmeasured legacy `compactions` to the re-read denominator and mixes top-level `outcome.compactions` with nested `outcome.context.compactionRulesRereads` — resolved `(compactions, compactionRulesRereads)` atomically from one scope (`outcome` top-level vs `outcome.context`, `chat` `usage.total`) and counted only non-negative integer pairs with `rereads <= compactions`; rebuilt `dist/` and `.bkit/stats.md` (`.bkit/core/engine/commands/analysis.ts`)
DONE — TASK 9: Shared `/tmp` symlink in `rulesAdvisoryStateDir` lets a local attacker clobber arbitrary existing victim files on compaction and hang or OOM hooks via unbounded `readFileSync` — created `rulesAdvisoryStateDir()` with mode `0o700`, verified real non-symlink owner-only `(mode & 0o022) === 0` state dirs via `lstatSync` (including `rulesAdvisoryGc`), and read/wrote state files via `O_NOFOLLOW` regular-file descriptors (4096-byte read cap, `0o600` write mode) with fail-open in-process fallback (`.bkit/core/hooks/session-rules-advisory.js`)
DONE — TASK 10: OpenCode `bkit-rules.js` rejects on `null` 1.x event input and breaks `setup(ctx)` when `ctx.event.subscribe` throws or rejects — handled `bkitRulesEventV1(input)` inside `try/catch` without parameter destructuring and wrapped `ctx.event.subscribe("session.compaction.ended", ...)` in `try/catch` after registering `execute.after`; refreshed `.opencode/plugin/bkit-rules.js` (`.bkit/core/.opencode/plugin/bkit-rules.js`)
