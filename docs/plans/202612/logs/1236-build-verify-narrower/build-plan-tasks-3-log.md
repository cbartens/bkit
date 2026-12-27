Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 10: steps finish --commit=auto clears pendingFull handover sections before writeStepRow commits with rollback on error or non-OK exit (.bkit/core/engine/commands/workflow/steps.ts)
BLOCKED — TASK 11: test `.bkit/core/engine/commands/workflow/review.integration.test.ts` `restarted full review clears uncertain handover and survives build-decision commit` — fixture calls `steps finish --step=build-decision --field=route=continue` on an unanswered Q1 (options Fix now / Stop, no decision-answer row), which `skipProblem` rejects with `Q1 is undecided, not Accept`; source fix is implemented in context.ts and steps.ts (uncertain-handover part of test passes) and requires a takeover test rewrite to use a valid route (e.g. `route=fix` or a recorded `Accept` answer)
DONE — TASK 12: candidate section parsing, removal, coverage checks, and handover persistence ignore code fences and untrusted blocks and place Pending Full Review before the untrusted fence (.bkit/core/engine/commands/workflow/context.ts)
DONE — TASK 13: selectCandidateReview validates ticks against the verified Tasks header of sourceReport, normalizes [xX] checkboxes, and rejects unbacked unticks (.bkit/core/engine/commands/workflow/context.ts)
BLOCKED — TASK 14: test `.bkit/core/engine/commands/workflow/review.integration.test.ts` `planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full` — test commits `src/b.ts` = `export const b = 3;` at line 1333 and then calls `candidateFixture()` at line 1366 in the same repo, so `candidateFixture()` fails at line 249 expecting `+export const b = 3;` in the diff when `src/b.ts` is already `3`; source fix is implemented in context.ts (parts 1 and 2 of the test pass) and requires a takeover test rewrite to reset `src/b.ts` to `export const b = 2;` before calling `candidateFixture()`
