Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202611/894-show-progress-line-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/workflow/step-table.test.ts` "status progress follows a resumed build after another workflow ran in between" | red | failure: expected { Object (progressLine) } to deeply equal { Object (progressLine) } |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/step-table.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/step-table.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/step-table.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/step-table.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/step-table.test.ts (65 tests | 1 failed) 602ms
   ✓ resumePoint places holistic retry decisions at Step 9 Plan Gaps Remediate and runProgress keeps holistic fixes ungrouped after all groups 16ms
   ✓ workflow progress (9)
     ✓ workflow progress runProgress flat workflow 1ms
     ✓ runProgress build groups 0ms
     ✓ runProgress groups added 0ms
     ✓ runProgress loop back 0ms
     ✓ runProgress bar width 2ms
     ✓ workflow progress runProgress all workflow numbers 2ms
     ✓ runProgress missing plan fallback 1ms
     ✓ workflow progress runProgress attempt suffix 0ms
     ✓ runProgress final completion only 1ms
   ✓ bkit status resume (50)
     ✓ a build stopped after build-challenge resumes at the challenge merge (Step 11) 5ms
     ✓ a build that stopped after Plan Convert resumes at Plan Convert (Step 4) 8ms
     ✓ a build that stopped after Plan Current resumes at Install Skills (Step 6) 5ms
     ✓ a build that stopped after Plan Verify resumes at Plan Verify (Step 8) 5ms
     ✓ a passing build-group-gate after a PASS verify resumes at Plan Execute (Step 7) with no group 14ms
     ✓ a failed build-group-gate or a non-PASS verify resumes at Plan Verify (Step 8) for the same group 24ms
     ✓ the challenge round comes from status.jsonl, not the plan files 32ms
     ✓ a build-decision row's route places the resume point 18ms
     ✓ a retry decision after build-plan-verify resumes at that loop's fix step 5ms
     ✓ a retry decision after build-group-gate resumes at that loop's fix step 5ms
     ✓ a retry decision after build-plan-gaps-remediate resumes at that loop's fix step 5ms
     ✓ a retry decision after build-run-tests resumes at that loop's fix step 5ms
     ✓ a design summary with verdict FAIL resumes at design-summary (Step 10) 5ms
     ✓ a design summary with verdict CONCERNS resumes at design-workstream-suggest (Step 11) 5ms
     ✓ a design summary with verdict PASS resumes at design-workstream-suggest (Step 11) 4ms
     ✓ bkit status resume ignores ship rows for the removed failure steps 5ms
     ✓ a ship stopped after ship-switch-to-dev resumes at Close Workflow (Step 11) 4ms
     ✓ a retry decision with no loop row before it places no resume point 5ms
     ✓ a holistic verify PASS row with no gate row resumes at Plan Verify Holistic 4ms
     ✓ a holistic verify CONCERNS row with no gate row resumes at Plan Verify Holistic 4ms
     ✓ a holistic verify FAIL row with no gate row resumes at Plan Verify Holistic 4ms
     ✓ a holistic gaps fix resumes at Plan Execute, which runs a takeover group the fix added 4ms
     ✓ a decision after build-plan-verify-holistic with route retry resumes at build-plan-gaps-remediate-holistic 5ms
     ✓ a decision after build-plan-gaps-remediate-holistic with route retry resumes at build-plan-gaps-remediate-holistic 5ms
     ✓ a decision after build-plan-verify-holistic with route holistic resumes at build-plan-verify-holistic 6ms
     ✓ a continue decision after a holistic round resumes at Build Challenge 8ms
     ✓ a run stopped after a build-holistic-gate row resumes at Plan Verify Holistic 9ms
     ✓ retry after a holistic gate pause goes to the holistic fix round 5ms
     ✓ continue after a holistic gate pause goes to Build Challenge 6ms
     ✓ a continue decision after a group verify resumes at Plan Execute 12ms
     ✓ challengeDone is true once a round-2 challenge has merged 26ms
     ✓ old reconcile, remediate or tests rows resume at Run Tests (Step 12) 14ms
     ✓ ignores plan rows for steps the plan workflow no longer has 6ms
     ✓ a plan run stopped after the old complexity steps resumes at Summary, Step 7 4ms
     ✓ ignores rows that are not steps of the table (a red-test row, the decision) 6ms
     ✓ a run stopped right after a build-takeover row resumes where the row before it places 10ms
     ✓ build-plan-tests is step 7 Plan Execute resuming at build-plan-tests 4ms
     ✓ a HANDOVER execute resumes at Plan Execute with the same group; PASS goes on to verify 9ms
     ✓ plan: a completed step resumes at the next one 30ms
     ✓ plan: no rows resumes at Step 1; setup rows alone at Step 3 12ms
     ✓ design: a completed step resumes at the next one 38ms
     ✓ design: no rows resumes at Step 1; setup rows alone at Step 3 11ms
     ✓ build: a completed step resumes at the next one 40ms
     ✓ build: no rows resumes at Step 1; setup rows alone at Step 3 10ms
     ✓ debug: a completed step resumes at the next one 28ms
     ✓ debug: no rows resumes at Step 1; setup rows alone at Step 3 12ms
     ✓ ship: a completed step resumes at the next one 25ms
     ✓ ship: no rows resumes at Step 1; setup rows alone at Step 3 11ms
     ✓ a finished run, or another workflow's run, resumes at Step 1 8ms
     ✓ refuses an unknown workflow, and a malformed log (exit 3) 6ms
   ✓ Decision Pause routing table (2)
     ✓ DECISION_ROUTES and resolveDecisionTarget resolve summary and route holistic, holistic continue, and holistic resume to build-plan-tasks when openTakeover is true 1ms
     ✓ resolves build decision route plan to build-plan-current 1ms
   ✓ bkit status progress (1)
     ✓ status progress prints the line from before the stop, not the repeated setup steps 7ms
   ✓ bkit status progress on a repeated debug fix step (1)
     ✓ status progress takes the newer of two debug-failure-remediate rows and counts it as attempt 2 4ms
   ❯ bkit status progress after another workflow ran in between (1)
     × status progress follows a resumed build after another workflow ran in between 18ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/step-table.test.ts > bkit status progress after another workflow ran in between > status progress follows a resumed build after another workflow ran in between
AssertionError: expected { Object (progressLine) } to deeply equal { Object (progressLine) }

- Expected
+ Received

  {
-   "progressLine": "Progress: ████░░░░░░ 44% · Step 7/16 Plan Execute · Group 1 of 1",
+   "progressLine": "Progress: ██████████ 100% · Step 8/8 Close Workflow",
  }

 ❯ .bkit/core/engine/commands/workflow/step-table.test.ts:991:39
    989|       done("build", "build-worktree-setup"),
    990|     ];
    991|     expect(await progressOf(resumed)).toEqual({
       |                                       ^
    992|       progressLine: "Progress: ████░░░░░░ 44% · Step 7/16 Plan Execute…
    993|     });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 64 passed (65)
   Start at  23:14:12
   Duration  1.26s (tests 53%, import 22%, transform 22%, setup 2%)

JUNIT report written to /tmp/bkit-test-report-mt8Bao/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
