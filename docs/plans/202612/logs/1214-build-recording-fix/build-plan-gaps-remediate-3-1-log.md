Verdict: PASS
Strategy: STANDARD
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 4 hint checked `it?.by !== undefined` though `by` is `string | null` — now `it !== undefined && it.by !== null`, plus a test for an in-file Fix now with no recorded by (.bkit/core/engine/commands/workflow/decisions.ts, decisions.test.ts, dist rebuilt)
DONE — Group gate: not supplied; decisions.test.ts 195 passed
