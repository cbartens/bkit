Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 8: extractInlineFields and stripTitleFields from .bkit/core/engine/commands/workflow/review-findings.ts:199
SOURCE — TASK 8: parseSectionFindings from .bkit/core/engine/commands/workflow/review-findings.ts:505
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/review-findings.test.ts` `parseSectionFindings ignores backticked field markers inside finding titles and Evidence sub-lines`
SOURCE — TASK 9: route() plan-review stale check evaluation from .bkit/core/engine/commands/workflow/status.ts:383
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/status.test.ts` `status route preserves PASS when a stale rejected plan-review check is superseded by a fresh re-check`
SOURCE — TASK 10: deriveFindingStatuses stale check budget handling from .bkit/core/engine/commands/workflow/review-findings.ts:1042
SOURCE — TASK 10: review open emitted JSON shape from .bkit/core/engine/commands/workflow/review.ts:724
SOURCE — TASK 11: review check quoting from .bkit/core/workflows/bkit-plan.md:457 and .bkit/core/workflows/bkit-design.md:489
SOURCE — TASK 11: EXIT_KEY_MISMATCH and scrubSecrets from .bkit/core/engine/commands/workflow/review.ts:901 and .bkit/core/engine/commands/workflow/workflows.ts:658
SOURCE — TASK 12: extractSectionTitle from .bkit/core/engine/commands/workflow/review-findings.ts:485
WROTE — TASK 10: `.bkit/core/engine/commands/workflow/review.test.ts` `review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup`
WROTE — TASK 11: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan and design review check commands single-quote FINDING_KEY, CHECK_WHY, and CHECK_RUN to prevent shell expansion`
WROTE — TASK 11: `.bkit/core/engine/commands/workflow/review.test.ts` `review check scrubs env secrets and credentials from EXIT_KEY_MISMATCH error messages`
WROTE — TASK 12: `.bkit/core/engine/commands/workflow/review-findings.test.ts` `parseSectionFindings preserves distinct titles when sentence punctuation sits outside a bold lead`
WROTE — TASK 10: `.bkit/core/engine/commands/workflow/review.test.ts` `review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup`
WROTE — TASK 11: `.bkit/core/engine/commands/workflow/review.test.ts` `review check scrubs env secrets and credentials from EXIT_KEY_MISMATCH error messages`
