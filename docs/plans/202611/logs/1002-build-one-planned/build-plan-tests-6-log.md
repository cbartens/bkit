Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 21: changedTestItemMatches span/substring logic from .bkit/core/engine/commands/workflow/tests.ts:498
SOURCE — TASK 21: Question: CHANGED_TESTS and ACCEPTED_DECISION from .bkit/core/engine/commands/workflow/tests.ts:496
SOURCE — TASK 21: decisionCommitAllowed HEAD provenance from .bkit/core/engine/commands/workflow/tests.ts:528
SOURCE — TASK 21: decisionLayout: "rows", decision-counts and decision-answer from .bkit/core/engine/commands/workflow/open-decision.ts:176
WROTE — TASK 21: `.bkit/core/engine/commands/workflow/tests.test.ts` `changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles`
SOURCE — TASK 22: changedTestItemMatches single-span otherSpans.length === 0 and title.includes fallback from .bkit/core/engine/commands/workflow/tests.ts:515
SOURCE — TASK 22: lockBaselines changedTests testName check from .bkit/core/engine/commands/workflow/tests.ts:746
WROTE — TASK 22: `.bkit/core/engine/commands/workflow/tests.test.ts` `changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item`
SOURCE — TASK 23: buildChangedTestApprovals run-level check without status.jsonl row index from .bkit/core/engine/commands/workflow/tests.ts:670
SOURCE — TASK 23: CODE_STEPS ("build-plan-gaps-remediate") changedTests baseline override from .bkit/core/engine/commands/workflow/tests.ts:741
WROTE — TASK 23: `.bkit/core/engine/commands/workflow/tests.test.ts` `a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision`
