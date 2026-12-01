Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 7: `carriedRow` in `audit-report.ts` preserves multiline legacy `summary` and unsanitized finding titles, causing `bkit ledgers append` to reject the entire audit batch with exit 8 — sanitized multiline prior summaries and finding titles across `carriedRow` and `auditLedgerRows` (.bkit/core/engine/commands/workflow/audit-report.ts)
DONE — TASK 8: `statsFallbackSummary` emits `#null` on normalized schema-1 `run` rows, `=null` on null counters, leading whitespace on blank fields, and multiline text on embedded newlines — sanitized scalar fields and treated null/blank/non-primitive values as absent in `statsFallbackSummary` (.bkit/core/engine/commands/workflow/ledgers.ts)
DONE — TASK 9: `briefRow` and `queryLedger` diverge on `null` or empty-string `key` fields on composite-key `stats` rows, breaking `--brief` to `--key=` round-trip lookups — unified composite-key resolution via `resolvedRowKey` across `briefRow` and `queryLedger` (.bkit/core/engine/commands/workflow/ledgers.ts, .bkit/core/engine/ledgers/telemetry.ts)
