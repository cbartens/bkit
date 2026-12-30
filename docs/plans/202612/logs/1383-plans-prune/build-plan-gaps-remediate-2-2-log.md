Verdict: PASS
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 8 restore reads a commit other than the one the files were listed from — pruneFeature returns that commit, the verb groups the deleted files by it, and each group is restored and checked against its own commit; landedCommit searches from the earliest listing; the failure path inside pruneFeature already used its own commit; regression test seen red, then green (.bkit/core/engine/commands/workflow/plans.ts)
Note — the two entries in the verify report's Notes are not fixed, because neither falls out of this change; both are LOW rows in docs/failures.jsonl.
Note — bkit:generate exit 0 (graphify missing, so the capability register was skipped); bkit tests changed exit 0, 66 of 66 tests.
