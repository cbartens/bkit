Verdict: PASS
Strategy: STANDARD
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
DONE — Gap 1: bkit-harvest.mjs outcomeBySha repo key, renderReport test, and orphaned MARK_ROWS comment — added normalized repo to outcomeKey for ending === "failed", removed stale MARK_ROWS JSDoc above runKey, and added renderReport test (scripts/harvest/bkit-harvest.mjs, scripts/harvest/bkit-harvest.test.mjs)
DONE — Gap 2: run-facts.ts testsLockBlock double-counting — preferred test-span rows when present with fallback to test-run rows when absent, added unit test, and rebuilt dist (.bkit/core/engine/commands/workflow/run-facts.ts, .bkit/core/engine/commands/workflow/run-facts.test.ts)
