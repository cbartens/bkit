Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 8: challenge merge route validate from .bkit/core/engine/commands/workflow/challenge.ts:945
SOURCE — TASK 8: challenge merge fixTaskIds and overflowIds from .bkit/core/engine/commands/workflow/challenge.ts:729-761
SOURCE — TASK 8: review open flags (--step, --file, --artifact) from .bkit/core/engine/commands/workflow/review.ts:181-198
SOURCE — TASK 8: review check flags (--step, --file, --round, --attempt, --id, --key, --result, --basis, --why) from .bkit/core/engine/commands/workflow/review.ts:406-439
SOURCE — TASK 8: UNSETTLED Try again / Stop routing from .bkit/core/engine/commands/workflow/decisions.ts:1516-1580
SOURCE — TASK 8: CHECK_HARM Run check / Skip check / Stop routing from .bkit/core/engine/commands/workflow/decisions.ts:1582-1615
WROTE — TASK 8: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Step 11 routes validate, bounds second validate to Failure Path, and uses bkit review open on round 2`
WROTE — TASK 8: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Step 15 opens UNSETTLED hard-blocker pause with Try again and Stop and skips only on open or post-latest-challenge UNSETTLED`
WROTE — TASK 8: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Decision Pause names finding id after Task N for CHALLENGE items and id before location for overflow items`
WROTE — TASK 8: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Step 11 opens CHECK_HARM pause before harmful check and Resume maps UNSETTLED to build.challenge`
