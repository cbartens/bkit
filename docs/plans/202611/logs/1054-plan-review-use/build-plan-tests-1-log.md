Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: Missing and empty artifacts currently return exit 7 before paired header repair from `.bkit/core/engine/commands/workflow/steps.ts:1351`.
SOURCE — TASK 1: The paired repair target is `{ agent, artifact }` and invalid body counts return exit 6 from `.bkit/core/engine/commands/workflow/steps.ts:1379`.
SOURCE — TASK 1: Body placeholders currently return the general gate exit 1 from `.bkit/core/engine/commands/workflow/steps.ts:1531`.
SOURCE — TASK 1: Required report headers and sections come from the seven scoped prompts' `Output format` blocks, including `Spike` for design reviewer 1 and `Redesign` for plan reviewers.
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/steps.test.ts` `re-asks for missing and empty reviewer reports without writing status`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/steps.test.ts` `re-asks for a pending reviewer body beneath a final header`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/steps.test.ts` `refuses header-only and truncated reports for every scoped reviewer`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/steps.test.ts` `requires nonempty unfenced reviewer sections`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/steps.test.ts` `repairs one review in place and completes the original attempt once`
SOURCE — TASK 2: Reviewer completion currently follows unqualified subagent completion in `.bkit/core/workflows/bkit-plan.md:379`, `.bkit/core/workflows/bkit-design.md:421` and `.bkit/core/workflows/bkit-build.md:1115`.
SOURCE — TASK 2: The existing immutable render matrix covers four tracker variants and five host transforms from `.bkit/core/engine/audits/workflows/catalog-parity.test.ts:70`.
WROTE — TASK 2: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bounds interrupted reviewer recovery before completion`
WROTE — TASK 2: `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` `preserves interrupted reviewer recovery across host and tracker renders`

