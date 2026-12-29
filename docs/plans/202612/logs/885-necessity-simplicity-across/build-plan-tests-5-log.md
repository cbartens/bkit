Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 16: smallest-change "ask in" lines from .bkit/instructions.md:12252, :12344, :12397
SOURCE — TASK 17: Smallest fix line from .bkit/core/prompts/bkit-build-plan-convert.md:73; Smallest alternative bullet from bkit-plan-generate.md:50
SOURCE — TASK 18: challenge-low-no-real-path clause from .bkit/instructions.md:3978
WROTE — TASK 16: `.bkit/core/engine/tools/instructions-coverage.test.ts` `every smallest-change owner question defaults to the work as written`
WROTE — TASK 17: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the converter takes a smallest fix only by owner choice and never one that leaves out a safeguard`
WROTE — TASK 17: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the plan generator's smallest-alternative question keeps safeguards and defaults to the plan as written`
WROTE — TASK 18: `.bkit/core/engine/tools/instructions-coverage.test.ts` `the challenger LOW clause counts a shipped entry point as a real path`
