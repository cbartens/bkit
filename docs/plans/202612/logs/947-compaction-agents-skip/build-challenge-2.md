Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Quadratic ReDoS in `RULES_INPUT_REDIR` and `withoutOutRedir` lets an untrusted shell command in a harvested transcript stall `bkit-harvest.mjs`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/harvest/bkit-harvest.mjs:433`
  - **DONE WHEN:** `RULES_INPUT_REDIR` and the output-redirection stripping regex in `shellSegmentReadsRulesMd` (`scripts/harvest/bkit-harvest.mjs:433-454`) exclude `<` and `>` from the negated path character class (`[^\s"';|&<>]*`) and guard `>>?` with `(?<!>)` so untrusted shell commands containing repeated `<a/` or `>a/` runs before `.agents/rules.md` evaluate in linear time without O(n^2) backtracking (aligning with `docs/security.md` § Trust boundaries and § Shell-Edit Inspection bounded inspection of untrusted shell text), and `scripts/harvest/bkit-harvest.test.mjs` passes.
  - **TEST FIRST:**
    - `scripts/harvest/bkit-harvest.test.mjs` `evaluates shell segments with repeated redirection characters before .agents/rules.md in linear time` fails on `Tally.toolUse` exceeding 250ms due to O(n^2) backtracking on `"<a/".repeat(40_000) + " .agents/rules.md"` and `">a/".repeat(40_000) + " .agents/rules.md"` after `compaction()`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `validate()` skips `compactionBoundsProblem` on object-map `chat.usage.byRun` entries and sub-blocks, letting malformed `byRun` compaction fields bypass ledger write validation
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/telemetry.ts:1931`
  - **DONE WHEN:** `validate()` in `.bkit/core/engine/ledgers/telemetry.ts` validates `chat.usage.byRun` against its documented object-map shape (`{<run key>: {main, agents}} | null` in `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields, plus array fallback if kept), rejecting non-object/non-null `byRun` values and running `compactionBoundsProblem` on every `byRun` entry and its `main` and `agents` sub-blocks (matching `chatByRunValid` in `.bkit/core/engine/commands/analysis.ts` and `docs/security.md` § Input validation), `dist/` is rebuilt, and `.bkit/core/engine/ledgers/telemetry.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `rejects malformed compaction fields inside object-map usage.byRun entries and sub-blocks` fails on `validate()` returning `{ ok: true }` for a `chat` row carrying `usage.byRun: { "run-1": { main: { turns: 0, tokens: { input: 0, cacheWrite: 0, cacheRead: 0, output: 0, outputEst: 0, read: 0 }, compactionRulesRereads: 1 }, agents: { turns: 0, tokens: { input: 0, cacheWrite: 0, cacheRead: 0, output: 0, outputEst: 0, read: 0 } } } }` or `usage.byRun: "invalid"`

<!-- bkit:task 2 end -->
