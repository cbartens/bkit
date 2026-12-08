Verdict: FAIL
Strategy: STANDARD
Fixed: 0

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

BLOCKED — Gap 1: TASK 2 `.bkit/core/engine/tools/instructions.test.ts` `plan-runbook-tasks requires packing groups within caps` — `.bkit/instructions.md` and all 9 prompt carriers are synced (`instructions.ts` exits 0 and lines 217 and 328-353 pass), but planned test line 354 calls `checkClauses([entry], CORPUS)` with a 1-clause array against the full `CORPUS` so `unlistedShared` flags 855 unrelated shared sentences as `clause: "(none)"`, and rewriting line 354 removes a planned `TEST FIRST` line of unticked TASK 2 that only the tests step (via a takeover task) may rewrite
