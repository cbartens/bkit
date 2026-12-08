Verdict: FAIL
Strategy: STANDARD
Fixed: 0

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

BLOCKED — Gap 0: TASK 3 `scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout` (`.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1005`) uses `path.join(tmp, "elsewhere", "notes.ts")` instead of the planned literal `/opt/bkit-scratch/notes.ts`. The test is a planned TEST FIRST test, which only the tests step may rewrite (`steps finish` exit 11 would refuse the edit). Required rewrite for the tests step: on line 1005 set `outside` to `"/opt/bkit-scratch/notes.ts"` (a missing path resolves through `realPathOf` as-is), so the outside-repository case fails without `scratchTarget` on Linux CI too. No source change is needed.
