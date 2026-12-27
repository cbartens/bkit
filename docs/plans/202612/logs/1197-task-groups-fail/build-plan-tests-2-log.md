Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 4: brief rows and table shape from docs/plans/202612/1197-task-groups-fail-plan.md:163
SOURCE — TASK 5: sourceTouched created/allowed rules from .bkit/core/engine/commands/workflow/steps.ts:1199
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/context.test.ts` `briefText includes matching Documentation Updates rows for the group's open tasks`
PASSES — TASK 4: `.bkit/core/engine/commands/workflow/context.test.ts` `briefText omits missing or unmatched Documentation Updates`: the current brief emits no Documentation Updates subsection at all, so the omission already holds; the test still guards the code step against an empty subsection
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/context.test.ts` `briefText excludes documentation belonging only to closed tasks or other groups`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits`
WROTE — TASK 6: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build-plan-verify notes adversarial-only bypass spellings outside DONE WHEN instead of blocking`
SOURCE — TASK 8: restored wording from dev:.bkit/core/prompts/bkit-build-plan-verify.md:66,76 and bkit-build-plan-tests.md:30,75,79
WROTE — TASK 8: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan-verify and plan-tests prompts keep the Fixable entry line and the wording restored after Task 6`
