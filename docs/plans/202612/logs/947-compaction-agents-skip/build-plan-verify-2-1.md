Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 6, 7, 8, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Verified Group 2 (Tasks 6–10) against `build-diff-2-1.md` (`partial: false`, `omitted: []`), `build-plan-tests-2-log.md`, `build-plan-tasks-2-log.md`, `build-tests-green-2-1.md` (`Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`), `node dist/cli.js check` (`0 write(s) would occur`), and `.opencode/plugin/bkit-rules.js`.

- **Task 6 (satisfied):** `.bkit/core/hooks/session-rules-advisory.js` adds `rulesCompactConsumedInProcess` and preserves `pendingCompact` across failing `writeRulesStateFile` writes so `RULES_COMPACT_ADVISORY` fires once and stays silent afterward in both unwritable-file scenarios. All three rendered mirrors (`.agents/plugins/bkit/hooks/bkit-rules.cjs`, `.codex/hooks/bkit-rules.cjs`, `.opencode/plugin/bkit-rules.js`) carry the updated managed block.
- **Task 7 (satisfied):** `scripts/harvest/bkit-harvest.mjs` adds `shellReadsRulesMd`, `shellSegmentReadsRulesMd`, and `isSedRead`, restricting post-compaction `.agents/rules.md` shell detection to read verbs (`cat`, non-`-i` `sed`, `head`, `tail`, `nl`, `awk`, `less`, `more`) and `<` input redirection while ignoring output redirections and non-read commands (`git status`, `git diff`, `git add`, `ls`, `test`, `rm`, `sed -i`, `echo`).
- **Task 8 (satisfied):** `.bkit/core/engine/commands/analysis.ts` adds `measuredCompactionPair`, requiring non-negative integer `(compactions, compactionRulesRereads)` pairs with `rereads <= compactions` from one atomic scope per row (`outcome` top-level vs `outcome.context`, and `chat` `usage.total`). `dist/commands/analysis.js` is rebuilt to match.
- **Task 9 (satisfied):** `.bkit/core/hooks/session-rules-advisory.js` creates `rulesAdvisoryStateDir()` with mode `0o700`, validates real non-symlink owner-only `(mode & 0o022) === 0` dirs via `fs.lstatSync` before read/write/GC (`lstatSync` in `rulesAdvisoryGc`), reads via `O_RDONLY | O_NOFOLLOW | O_NONBLOCK` regular-file fds capped at 4096 bytes, writes via `O_NOFOLLOW` regular-file fds with mode `0o600`, and fails open to in-process `Set`s. All three rendered mirrors are refreshed.
- **Task 10 (gap):** `.bkit/core/.opencode/plugin/bkit-rules.js` fixes `bkitRulesEventV1(input)` and wraps `ctx.event.subscribe("session.compaction.ended", ...)` in `try/catch`, and the test-first integration test passed against the template source. However, the installed mirror `.opencode/plugin/bkit-rules.js` (lines 252–290, below `// bkit:end`) was not refreshed and still contains `async function bkitRulesEventV1({ event } = {})` and an unguarded `await ctx.event.subscribe("session.compaction.ended", ...)`, failing Task 10's `DONE WHEN` requirement that `.opencode/plugin/bkit-rules.js` is refreshed (`bkit upgrade` only overwrote the managed block above `// bkit:end`).

## Identified Gaps Log

TASK 10: `.opencode/plugin/bkit-rules.js` driver below `// bkit:end` (lines 252–290) was not refreshed after updating `.bkit/core/.opencode/plugin/bkit-rules.js`; it still destructures `async function bkitRulesEventV1({ event } = {})` outside `try/catch` and calls `ctx.event.subscribe("session.compaction.ended", ...)` without `try/catch`, failing `DONE WHEN` ("and `.opencode/plugin/bkit-rules.js` is refreshed") — Fixable: true
