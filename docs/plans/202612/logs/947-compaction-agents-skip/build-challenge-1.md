Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `isTrustedRulesStateDir` unconditionally requires `(st.mode & 0o022) === 0`, breaking on-disk session deduplication and GC on Windows where libuv reports `0o777` for every writable directory
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/session-rules-advisory.js:42`
  - **DONE WHEN:** `isTrustedRulesStateDir` in `.bkit/core/hooks/session-rules-advisory.js` enforces `(st.mode & 0o022) === 0` only alongside the POSIX UID check (`typeof process.getuid === "function"`), while still requiring `st.isDirectory() && !st.isSymbolicLink()` on every platform (preserving POSIX shared-`/tmp` hardening per `docs/security.md` § Trust boundaries and once-per-session parity per `.bkit/core/.bkit/providers.md` § Rules-read advisory so Windows Codex and Antigravity subprocess hooks do not re-emit startup advice or deny every tool call), and rendered host mirrors (`.agents/plugins/bkit/hooks/bkit-rules.cjs`, `.codex/hooks/bkit-rules.cjs`, `.opencode/plugin/bkit-rules.js`) are refreshed.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `persists rules advisory state across invocations on non-POSIX platforms without process.getuid and synthetic 0o777 dir mode` fails on evaluating `session-rules-advisory.js` in two separate `vm` contexts (simulating consecutive Codex subprocess invocations on Windows with no `process.getuid` and `fs.lstatSync` returning `mode: 0o40777`) throwing `Untrusted rules advisory state dir`, writing no state file, and emitting `RULES_READ_ADVISORY` on both invocations instead of `null` on the second

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `validate` checks `chat.usage.byRun` only when it is an array, letting malformed object-map `usage.byRun.<runKey>` and `.main`/`.agents` compaction fields bypass ledger validation while `analysis.ts` rejects them
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/telemetry.ts:1932`
  - **DONE WHEN:** `validate` in `.bkit/core/engine/ledgers/telemetry.ts` validates `chat.usage.byRun` for the documented object-map shape (`{ <run key>: { main?, agents? } }`) as well as `null` and arrays, rejecting non-object primitive `usage.byRun` values and applying `compactionBoundsProblem` to each run entry and its `.main` and `.agents` sub-blocks (matching `chatByRunValid` in `.bkit/core/engine/commands/analysis.ts`, `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields, and `docs/security.md` § Input validation), and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `rejects malformed compaction fields inside chat usage.byRun object maps and sub-blocks` fails on `validate` returning `{ ok: true }` for `chat` rows carrying `usage.byRun: { "run-1": { main: { turns: 1, compactionRulesRereads: 1 } } }` and `usage.byRun: { "run-1": { compactions: 1, compactionRulesRereads: 3 } }`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `writeRulesStateFile` opens the state file with `O_WRONLY` without `O_NONBLOCK`, hanging `rulesCompactAdvice` and `rearmRulesCompactAdvice` indefinitely if a FIFO occupies the state file path
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/session-rules-advisory.js:79`
  - **DONE WHEN:** `writeRulesStateFile` in `.bkit/core/hooks/session-rules-advisory.js` includes `(fs.constants.O_NONBLOCK || 0)` in its `fs.openSync` flags (matching `readRulesStateFile`) so opening a FIFO fails fast with `ENXIO` or hits `fstatSync(fd).isFile()` without blocking and falls back fail-open (per `.bkit/core/.bkit/providers.md` § Rules-read advisory and `docs/security.md` § Trust boundaries), and rendered host mirrors (`.agents/plugins/bkit/hooks/bkit-rules.cjs`, `.codex/hooks/bkit-rules.cjs`, `.opencode/plugin/bkit-rules.js`) are refreshed.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `fails open without blocking when a FIFO occupies the rules advisory state file path` fails on invoking Codex `bkit-rules.cjs` (`SessionStart`, `source: "compact"`) against a `mkfifo` state file with a 2-second timeout hanging until `SIGTERM` instead of exiting 0 with `RULES_COMPACT_ADVISORY`

<!-- bkit:task 3 end -->
