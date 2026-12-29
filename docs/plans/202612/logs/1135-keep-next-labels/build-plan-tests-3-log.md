Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 7: ship exit 6 retry wording from .bkit/core/workflows/bkit-ship.md:101
SOURCE — TASK 9: label order and add/labels shape from .bkit/core/engine/commands/workflow/workflows.test.ts:787
SOURCE — TASK 10: Linear 403 fixture from .bkit/core/engine/commands/workflow/workflows.test.ts:4415
WROTE — TASK 7: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build Failure Path re-runs workflows fail without --next-step on exit 6`
WROTE — TASK 8: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `close next-label writes carry a current label snapshot for the fallback`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail before the lock keeps the waiting next label`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail adds next:debug only when --next-step targets /bkit-debug`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/issues.test.ts` `auto failure uses issues labels and preserves unrelated labels without next:debug`
WROTE — TASK 9: `.bkit/core/engine/tools/instructions.test.ts` `update-tracker keeps the waiting next label on a failed issue`
WROTE — TASK 10: `.bkit/core/engine/commands/workflow/workflows.test.ts` `fail --post prints the rule delta and no full set after a failed label read`
WROTE — TASK 10: `.bkit/core/engine/commands/workflow/issues.test.ts` `issues labels --write --phase=merged prints the rule delta and no full set after a failed read`
WROTE — TASK 10: `.bkit/core/engine/tools/instructions.test.ts` `workflow-labels-transition fallback applies the delta to one MCP read, else the Step 1 snapshot`
