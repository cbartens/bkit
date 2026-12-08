Verdict: FAIL
Strategy: STANDARD
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

BLOCKED — Gap 1: TASK 9 planned test "reads a complete gate capture as recorded ..." — the test fixture (no defaultReport, so the diagnostic rerun reports classname tests/a.test.ts, not sealed SuiteA) makes sameCase in diagnoseFailures return unknown; fixing needs a planned-test rewrite (add a defaultReport with classname SuiteA) by the tests step, and loosening the classname check in code is forbidden
DONE — Gap 2: TASK 8 nested-worktree status file refused — added test "refuses a status file inside a worktree nested under the issuing checkout", passes (.bkit/core/engine/commands/workflow/status.test.ts)
DONE — Gap 3: TASK 10 docs/capabilities.md drift — pnpm bkit:graph:refresh rebuilt it and DETAILS.md; bkit:graph:check now matches (docs/capabilities.md, DETAILS.md)
