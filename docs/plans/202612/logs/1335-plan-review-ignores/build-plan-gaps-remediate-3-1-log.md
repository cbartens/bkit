Verdict: FAIL
Fixed: 0

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

BLOCKED — Gap TASK 9: ship-verdict.integration.test.ts `a failed deferral keeps every item listed for the retry` — the code fix is in place (answer rows are written only after the deferral append succeeds). The test fails in its own setup: it takes the `--defer` line from bkit-ship.md minus `--defer`, which prints the plain `items:` table, then calls JSON.parse on it (test line 773/784). Correct fix is a rewrite of the planned test (derive the listing with `--json`, or count table rows), which only the tests step may do and this step must not edit.
