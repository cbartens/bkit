Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 19: Refuse test-proof promotions on top-level Verdict FAIL — fail-closed in runApplyMode with repairable=false, [bkit-tests] diagnostic, test-proof-apply reviewerErrors=1, and best-effort .bkit/friction.jsonl append; test-proof.test.ts 18/18 green (.bkit/core/engine/commands/workflow/test-proof.ts)
DONE — TASK 20: Scrub and bound reviewer failingAssertion and rationale — applied scrubBound(..., 500) in runApplyMode and scrubSecrets + 500-char cap in summary.ts Test Proofs assertion cell; test-proof.test.ts 18/18 and summary.test.ts 147/147 green (.bkit/core/engine/commands/workflow/test-proof.ts, .bkit/core/engine/commands/workflow/summary.ts)
DONE — TASK 21: Do not consume distinctShas budget for skipped tests — insert preFixSha into distinctShas only after classifyReplaySkip returns null when scheduling a checkout batch; test-proof.test.ts 18/18 green (.bkit/core/engine/commands/workflow/test-proof.ts)
BLOCKED — TASK 22: test `.bkit/core/engine/commands/workflow/tests-base.test.ts` `preserves sibling file replay results when another file in the same preFixSha batch times out` — planned test at line 1518 asserts nonexistent JunitCase field `passed: false` instead of `state: "failure"`; production fix is implemented in tests-base.ts and test-proof.ts and all other assertions in the test pass (requires planned-test takeover to replace `passed: false` with `state: "failure"`)
DONE — TASK 23: Count ownerWaivers from real Question UNPROVEN decision files — resolved decision headers via decisionDir alongside r.question and folded decision-answer rows per (file, q); run-facts.test.ts 146/146 green (.bkit/core/engine/commands/workflow/run-facts.ts)
