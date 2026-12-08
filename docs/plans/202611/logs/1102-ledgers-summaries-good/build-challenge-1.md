Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `auditEntries` forks duplicate `-2` keys when a held audit row has the `"Audit finding"` fallback summary or a legacy multiline summary
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/audit-report.ts:92`
  - **DONE WHEN:** `auditEntries` falls back to `"Audit finding"` (matching `auditLedgerRows` and `carriedRow`) instead of `"finding"` and compares `singleLine(row.summary) === title` alongside `row.summary === f.title` so re-runs reuse the existing `audit-<slug>-*` key without forking `-2` duplicates (`.bkit/core/.bkit/jsonl.md` § Key & References, § Updating a Row), and `dist/commands/workflow/audit-report.js` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/audit-report.test.ts` `auditEntries reuses existing audit key across Audit finding fallback and legacy multiline held summaries` fails on `auditEntries` returning `audit-security-finding-2` when `held` carries `summary: "Audit finding"` for a whitespace-only title and returning `audit-security-token-logged-in-debug-output-2` when `held` carries a legacy multiline `summary` matching a single-line finding title

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `unjustifiedRow` interpolates unsanitized multiline or whitespace-only `row.key` and `fid` into fallback `summary`, causing `bkit ledgers triage` to reject the whole batch with exit 8
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:2852`
  - **DONE WHEN:** `unjustifiedRow` sanitizes `row["key"]` (falling back to `"deferral"`) and `fid` through `cleanScalar` before constructing its fallback `summary` so every synthesized deferral `summary` is clean single-line text that clears `validate()` (`.bkit/core/.bkit/jsonl.md` § Write Idiom, § Summary vs Description), and `dist/commands/workflow/ledgers.js` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `unjustifiedRow sanitizes multiline or blank key and fid when synthesizing fallback summary` fails on `unjustifiedRow` emitting a multiline `summary` rejected by `validate()` when a summaryless deferral carries a newline in `row.key` and emitting extra spaces when `row.key` is whitespace-only

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `briefRow` emits `key: null` on `chat` / `run` rows with a null `key` and passes non-string `summary` values verbatim instead of falling back to `description` or `statsFallbackSummary`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:2299`
  - **DONE WHEN:** `briefRow` resolves `key: null` on `chat` and `run` rows through `resolvedRowKey(norm)` (matching `queryLedger` in `.bkit/core/engine/ledgers/telemetry.ts:920`) and guards `typeof stored.summary === "string" && filled(stored.summary)` so non-string legacy `summary` values fall through to `stored.description` or `statsFallbackSummary(norm)` (`.bkit/core/.bkit/jsonl.md` § Read Idiom), and `dist/commands/workflow/ledgers.js` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `query brief falls back on non-string summary and resolves null key on chat or run rows` fails on `bkit ledgers query --ledger=stats --brief` emitting `key: null` for a `chat` row with `key: null` and emitting `summary: 0` instead of the synthesized fallback summary for a `counter` row with `summary: 0`

<!-- bkit:task 3 end -->
