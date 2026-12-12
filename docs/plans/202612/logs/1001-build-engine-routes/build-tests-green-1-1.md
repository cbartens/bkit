Enforced: true
Verdict: CONCERNS
Gaps: 4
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
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed" | red | not passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table" | red | not passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options" | red | not passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build resumes missing verification commits through full verification and fresh verdicts" | red | not passed |

## Gaps

- Task 5 `not-green` — "bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed" failure: expected '## 🤖 Decision Pause\n\n1. Derive the…' to contain 'decisions route --file="docs/plans/{Y…' — Fixable: true — log: TASK 5: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed` — not-green — Fixable: true
- Task 5 `not-green` — "bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table" failure: expected 73 to be less than 72 — Fixable: true — log: TASK 5: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table` — not-green — Fixable: true
- Task 5 `not-green` — "bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options" failure: expected '## 🤖 Loop Question\n\n1. Read the lo…' to contain 'decisions counts --loop={LOOP_POINT} …' — Fixable: true — log: TASK 5: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options` — not-green — Fixable: true
- Task 5 `not-green` — "bkit-build resumes missing verification commits through full verification and fresh verdicts" failure: expected '- **Resume:** After Step 2, `"{BKIT}"…' to contain 'verificationRecovery' — Fixable: true — log: TASK 5: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build resumes missing verification commits through full verification and fresh verdicts` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```
+     3. **If** `from` = `challenge` → restore the tasks:
+        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
+        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
+        - NEVER go on to Step 11 sub-step 6: the pause routes.
+     4. Route on `status resume`:
+        - **If** `questions` = 0 → rewrite using **Decision Pause** step 2's question form:
+          - **If** `counted` = false → run step 2's `decisions counts` block, `{COUNT_FLAGS}` empty.
+          - Run step 2's `decisions check`. Exit 6 → fix per `problem` and retry once. Failure → **Failure Path**.
+          - On success → **Decision Pause** step 2's final hold, then step 3.
+        - **If** `gateRerun` = true → the **Gate rerun** steps below.
+        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
+        - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
+   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate, with no `counters grant`:
+     1. Set `DECISION_ROUTE` = `rerunFrom`.
+     2. Run § Pending takeovers.
+     3. Run **Decision Pause** step 6's `steps finish --step=build-decision` block.
+     4. Run `"{BKIT}" decisions apply --by=rerun --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"`. An interruption before it leaves the pause `OPEN`, so the next resume re-runs the gate.
+     5. Route:
+        - **If** `rerunFrom` = `verify` → `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
+        - **If** `rerunFrom` = `holistic` → `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
+        - **Else** → Step 12, the tests gate.

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:3687:20
    3685|     const pause = section(build, /Decision Pause/);
    3686|     // Resume reads the signal before any open-decision branch; the pa…
    3687|     expect(resume).toContain("verificationRecovery");
       |                    ^
    3688|     expect(resume.indexOf("verificationRecovery")).toBeLessThan(
    3689|       resume.indexOf("**Open decision:**"),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 367 passed (371)
   Start at  09:51:28
   Duration  1.69s (tests 56%, import 21%, transform 19%, setup 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-iVxje7/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
