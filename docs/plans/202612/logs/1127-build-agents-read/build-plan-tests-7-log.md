Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 21: group-line parsing and skill path rules from .bkit/core/engine/commands/workflow/context.ts:1762
SOURCE — TASK 23: pinned bullet shape from .bkit/core/engine/commands/workflow/skills.ts:54
SOURCE — TASK 22: Holistic Read line from .bkit/core/workflows/bkit-build.md:1065
SOURCE — TASK 24: build-skill-reads clause from .bkit/instructions.md:2357
WROTE — TASK 21: `.bkit/core/engine/commands/workflow/context.test.ts` `warns when a group line maps entries that are not valid skill paths`
WROTE — TASK 22: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `holistic remediation reads only the newest brief of each gap group`
WROTE — TASK 22: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md`
WROTE — TASK 23: `.bkit/core/engine/commands/workflow/steps.test.ts` `build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed`
WROTE — TASK 24: `.bkit/core/engine/commands/workflow/context.test.ts` `brief lists the linked skill files each skill path allows`
WROTE — TASK 24: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build writers open only the linked skill files their brief lists`
WROTE — TASK 25: `.bkit/core/engine/commands/workflow/context.test.ts` `drops planning and orchestration skills from Skills by Group`
