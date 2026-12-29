Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1001-build-engine-routes-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "settledPause and isPauseSettled enforce one shared rule across missing Source changed, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide, and verify Fix now tasks" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions skip refuses continue when a decision header says no source change while git diff shows modified source" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route overrides a header claiming no source change when git diff shows a source change since verify" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/step-table.test.ts` "DECISION_ROUTES and resolveDecisionTarget resolve summary and route holistic, holistic continue, and holistic resume to build-plan-tasks when openTakeover is true" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/status.test.ts` "status resume routes gateRerun=true rerunFrom=holistic to Step 7 when a takeover task is unticked including after build-tests-red" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/status.test.ts` "status resume routes a recorded build-decision row with route=continue or holistic to Step 7 while a takeover task is unticked" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route restarts full applicable verification without grants or ticks when its commit is missing" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/status.test.ts` "status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary delegates pause resolution to settledPause and refuses all-Accept pauses missing Source changed, carrying Gate FAIL, or holding rejected items" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build resumes missing verification commits through full verification and fresh verdicts" | red | passed |

## Gaps

None.
