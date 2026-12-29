Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1155-ask-owner-change-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 10 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "whoMayAnswer and decisions apply refuse worker and manager on a generic PLAN_REVIEW for a plan with unticked Sensitive-file changes" | red | passed |
| 12 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions" | red | not passed |
| 13 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes" | red | passed |

## Gaps

- Task 12 `not-green` — "build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions" failure: bkit-build.md invokes @bkit-build-plan-tests once: expected [ …(2) ] to have a length of 1 but got 2 — Fixable: true — log: TASK 12: `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`

```
     ✓ build sensitive-file Fix now opt-out covers only the change the decision file approved 1ms
   ✓ the Sensitive files rule after holistic verification, group 12 (2)
     ✓ TESTS_LOOP and Step 14 read the latest remediation and diagnosis logs across attempt increments 3ms
     ✓ build Step 14 computes APPROVED_SENSITIVE unconditionally outside the resume-only TEST_ATTEMPT guard 1ms
   ❯ the Sensitive files rule with PLAN_REVIEW owner approval (5)
     ✓ build PLAN_REVIEW carries listed sensitive-file changes to steps 7, 9, 10 and 14 on owner Accept only 3ms
     ✓ build execution prompts require confirmed Sensitive-file changes or owner decision approval 1ms
     ✓ build Open decision resume restores sensitiveChanges and sensitiveConfirmed via plans summary before rewriting PLAN_REVIEW 1ms
     ✓ build prompts require owner confirmation before trusting the plan Sensitive-file changes line 1ms
     × build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions 7ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/sensitive-files.test.ts > the Sensitive files rule with PLAN_REVIEW owner approval > build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions
AssertionError: bkit-build.md invokes @bkit-build-plan-tests once: expected [ …(2) ] to have a length of 1 but got 2

- Expected
+ Received

- 1
+ 2

 ❯ .bkit/core/engine/audits/workflows/sensitive-files.test.ts:867:81
    865|     const build = read("workflows/bkit-build.md");
    866|     const planTestsReads = invokeReadLines(build, "bkit-build-plan-tes…
    867|     expect(planTestsReads, "bkit-build.md invokes @bkit-build-plan-tes…
       |                                                                                 ^
    868|     const readLine = planTestsReads[0]!;
    869|     expect(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 31 passed (32)
   Start at  21:11:38
   Duration  372ms (tests 49%, setup 31%, transform 11%, import 6%, worker 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Sg8jip/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
