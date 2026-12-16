Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 34: scrubFailureFiles before managed-run handoff gate from .bkit/core/engine/commands/workflow/workflows.ts:592
SOURCE — TASK 34: handoff: "manager" and EXIT_ESCALATE_HANDOFF (8) from .bkit/core/engine/commands/workflow/workflows.ts:645
SOURCE — TASK 34: EXIT_MISSING_ESCALATE_SETTING (17) from .bkit/core/engine/commands/workflow/workflows.ts:638
PASSES — TASK 34: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation`: Task 27 scrubFailureFiles production code is already landed on the branch
