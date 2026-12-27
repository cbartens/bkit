Verdict: FAIL
Fixed: 0

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

BLOCKED — Gap 1: .bkit/core/engine/commands/workflow/steps.test.ts "steps finish refuses a third output from a successful graph refresh" — locked planned TEST FIRST test from Group 1 Task 2 (block 5127c70a5b1a2332e11d83824daeef8975b52311) contradicts Group 3 Task 10 rollback contract and locked test "steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15" (block 77774867ed3b0abdfee1044fe9627c1459673869): .bkit/core/engine/commands/workflow/steps.ts:1646 calls restoreGraphOutputs(graphBefore) on stray output so docs/capabilities.md and DETAILS.md are restored to "old capabilities" and "old details", whereas steps.test.ts:3344-3347 asserts "new capabilities" and "new details". Required planned-test rewrite (takeover by tests step): update steps.test.ts:3344-3347 in "steps finish refuses a third output from a successful graph refresh" to expect restored "old capabilities" and "old details" per Task 10 DONE WHEN while keeping the assertions on fx.calls() === ["refresh"], unexpected.txt on disk and in result.err, non-zero exit, and unchanged HEAD.
BLOCKED — Group gate: blocked by locked planned test contradiction in .bkit/core/engine/commands/workflow/steps.test.ts ("steps finish refuses a third output from a successful graph refresh" vs Group 3 Task 10 rollback contract); no source edits applied and group gate not re-run.
