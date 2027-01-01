Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/vitest/references/core-test-api.md`
SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/node/rules/testing.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
SOURCE — TASK 1: progress line text and groups from .bkit/core/engine/commands/workflow/step-table.ts:347
SOURCE — TASK 1: step-done row shape from .bkit/core/engine/commands/workflow/progress.integration.test.ts:48
SOURCE — TASK 1: output field progressLine from .bkit/core/engine/commands/workflow/steps.ts:1107
SOURCE — TASK 1: reason text invalid progress plan from .bkit/core/engine/commands/workflow/steps.ts:880
SOURCE — TASK 1: verb, flag --file and exit codes from docs/plans/202611/894-show-progress-line-plan.md:246
SOURCE — TASK 2: build-group-start call from .bkit/core/workflows/bkit-build.md:787
SOURCE — TASK 2: sub-step lead line from docs/plans/202611/894-show-progress-line-plan.md:261
SOURCE — TASK 3: manage read command from docs/plans/202611/894-show-progress-line-plan.md:271
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/step-table.test.ts` `status progress prints the line from before the stop, not the repeated setup steps`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/progress.integration.test.ts` `status progress prints the step's own line from another checkout and writes nothing`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/progress.integration.test.ts` `status progress exits 2 with the reason when the plan is broken`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/status.test.ts` `status progress prints nothing without a finished step`
WROTE — TASK 2: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build shows the progress line of a task group's start`
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `manage prompts read each worker's newest progress line`
