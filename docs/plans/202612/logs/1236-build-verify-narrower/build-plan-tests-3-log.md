Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 10: clearCandidateFullReview timing and writeStepRow --message requirement from .bkit/core/engine/commands/workflow/steps.ts:975,2624
WROTE — TASK 10: `.bkit/core/engine/commands/workflow/review.integration.test.ts` `completed full report with commit=auto commits cleared handover and leaves working tree clean`
SOURCE — TASK 11: pendingCandidateFullReviews uncertain input and candidateFullCompletionProblem from .bkit/core/engine/commands/workflow/context.ts:346,367
SOURCE — TASK 11: build-decision step-finish flags from .bkit/core/engine/commands/workflow/steps.ts:733
WROTE — TASK 11: `.bkit/core/engine/commands/workflow/review.integration.test.ts` `restarted full review clears uncertain handover and survives build-decision commit`
SOURCE — TASK 12: candidateCompletionProblem, candidateSection, pendingCandidateFullReviews, and FENCE_OPEN from .bkit/core/engine/commands/workflow/context.ts:144,307,574,948
WROTE — TASK 12: `.bkit/core/engine/commands/workflow/review.integration.test.ts` `fenced headings in production reports and untrusted diffs do not trigger candidate guards`
SOURCE — TASK 13: preparePlanTick and selectCandidateReview row.tasks / untick check from .bkit/core/engine/commands/workflow/steps.ts:2409 and .bkit/core/engine/commands/workflow/context.ts:764
WROTE — TASK 13: `.bkit/core/engine/commands/workflow/review.integration.test.ts` `steps-finish tick is accepted while unbacked untick forces full`
SOURCE — TASK 14: DIFF_EXCLUDES and writeDiffArtifact empty diff format from .bkit/core/engine/commands/workflow/context.ts:1695,1823
SOURCE — TASK 14: selectCandidateReview planRevision / intermediate plan / expectedDiff checks from .bkit/core/engine/commands/workflow/context.ts:740,813
WROTE — TASK 14: `.bkit/core/engine/commands/workflow/review.integration.test.ts` `planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full`
