Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 13: `status route` re-scans raw file-order `activeRunRows` instead of using folded `last` — read `reviewFindings`, `round`, and `attempt` from folded `DONE` `last` step in `route()`; 137/137 unit tests in status.test.ts green (.bkit/core/engine/commands/workflow/status.ts)
DONE — TASK 14: `parseSectionFindings` keeps trailing punctuation on Prior ids and leaves unbalanced backticks in non-`path:line` Location values — added `stripPriorPunct` and `stripOuterTicks` in `parseSectionFindings`; Task 14 unit test in review-findings.test.ts green (.bkit/core/engine/commands/workflow/review-findings.ts)
DONE — TASK 15: `parseSectionFindings` and `steps finish` persist raw absolute local paths and unscrubbed secrets — added `normalizeSectionLocation` in `review-findings.ts`, extracted leaf `scrubSecrets` into `scrub-secrets.ts` (imported by `workflows.ts`, `review.ts`, `steps.ts`), and scrubbed parsed section findings in `steps.ts`; 31/31 unit tests in review-findings.test.ts and 312/312 unit tests in steps.test.ts green (.bkit/core/engine/commands/workflow/scrub-secrets.ts, review-findings.ts, steps.ts, review.ts, workflows.ts)
DONE — TASK 16: `reviewRowAssessment` skips `checkStaleEvidence` — wired `evaluateStaleRejectedChecks` (when `input.root` is set) and `!isHexSha(c.sha)` fallback (when `input.root` is unset) into `reviewRowAssessment` and passed `staleIds` to `deriveFindingStatuses`; 131/131 unit tests in summary.test.ts green (.bkit/core/engine/commands/workflow/summary-findings.ts)
