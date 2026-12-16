Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 23: EXIT.USAGE = 2 from .bkit/core/engine/commands/lib.ts:42
SOURCE — TASK 23: plans summary --decision-file normalization from .bkit/core/engine/commands/workflow/plans.ts:755-771
SOURCE — TASK 24: stateAtBuild and isOwnerAccepted from .bkit/core/engine/commands/workflow/summary.ts:417-423,475-491
SOURCE — TASK 25: routeProblem and EXIT_BAD_DECISION = 6 from .bkit/core/engine/commands/workflow/open-decision.ts:716-728 and .bkit/core/engine/commands/workflow/decisions.ts:185
WROTE — TASK 23: `.bkit/core/engine/commands/workflow/plans.test.ts` `bkit plans summary rejects out-of-repo or traversal --decision-file paths and normalizes uncreated-parent symlinked paths`
PASSES — TASK 24: `.bkit/core/engine/commands/workflow/summary.test.ts` `stateAtBuild does not report Confirmed by you when owner answers Stop on an assumed build.plan pause`: `stateAtBuild` at `.bkit/core/engine/commands/workflow/summary.ts:475-491` already guards `"Confirmed by you."` with `isOwnerAccepted(item)` (`summary.ts:417-423`, landed in Group 5 Task 18)
WROTE — TASK 25: `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses to route a From: plan pause answered Reject or marked rejected`
