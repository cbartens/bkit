Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 40: `selectCandidateReview` (and `validateCandidateCoverage`) destructively overwrites `sourceReport`, `status`, `plan`, `diff`, or `destinationReport` when `input.artifact` aliases them — refuse to overwrite aliased input/report paths in `selectCandidateReview` with reason recorded, and pass `{ writeArtifact: false }` from `validateCandidateCoverage` for read-only validation (.bkit/core/engine/commands/workflow/context.ts, .bkit/core/engine/commands/workflow/steps.ts)
