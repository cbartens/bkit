Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1240-chat-compaction-recommendation-plan.md
Group: 1
Verify attempt: 1

**Q1 — Task 3:** The planned test checking that step-recording and gate commands stay silent on an over-window chat fails because its test setup passes a step name that the step-recording command intentionally refuses. Because a code-fix step cannot edit a recorded test directly, fixing it requires adding a takeover task that rewrites the test to use an allowed step name (`build-plan-tasks` instead of `build-plan-verify`). Should we rewrite the test in a fix round? (`TASK 3`: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish advises on an over-window fixture while steps done and steps gate stay silent` — `not-green`, `Fixable: true`; last `BLOCKED` reason: the test calls `bkit steps done --workflow=build --step=build-plan-verify` expecting exit 0, which `steps.ts:2503-2509` intentionally refuses.)
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: leaving the test failing would leave the silence requirement unproven, and rewriting the test fixture to use an allowed step name fixes the setup error without loosening any contract
Default if unanswered: the run waits for you; taken as B when nobody can be asked
