Verdict: PASS
Strategy: STANDARD
Fixed: 4

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 5 docs — architecture, data-schema, observability now document the append-to-summary join, provenance fields, receipts, failure replay and unavailable linkage (docs/architecture.md, docs/data-schema.md, docs/observability.md)
DONE — Gap 2: TASK 5 workflows.md — decision-ledger-append row, decision-counts provenance?, decision-answer step?/goal? documented; mirror re-rendered (.bkit/core/.bkit/workflows.md)
DONE — Gap 3: TASK 5 unavailable legacy linkage — summary prints a linkage-unavailable line for unlinked agent rows, with new test (workflows.ts, summary.ts, summary.test.ts, dist rebuilt)
DONE — Gap 5: gate regressions found by bkit tests changed — workflows.md placeholder now reads 'Recommended: A) ...' (question-option-format test), planned-test-lock fixture names a deciding step (.bkit/core/.bkit/workflows.md, planned-test-lock.integration.test.ts)
DONE — Group gate: exit 0 (bkit tests changed --fallback=bkit:gate:static-unit, verdict PASS)
