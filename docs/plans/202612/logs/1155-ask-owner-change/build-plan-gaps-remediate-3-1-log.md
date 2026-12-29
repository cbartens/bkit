Verdict: FAIL
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
DONE — Gap 1: TASK 10 readReferencedPlanText checkout-root resolution and decisions answers reader — resolved repo-relative Plan:/workflow-started.plan paths against checkoutOf(anchor, "") in readReferencedPlanText and switched decisions answers to readAtCheckout(file, ctx.cwd) with regression tests and dist rebuilt (.bkit/core/engine/commands/workflow/open-decision.ts, .bkit/core/engine/commands/workflow/decisions.ts, .bkit/core/engine/commands/workflow/open-decision.test.ts, .bkit/core/engine/commands/workflow/decisions.test.ts)
DONE — Gap 2: TASK 11 checkout-root reader in decisions check/apply/route, relabelled From: plan in applyRecommendations, and flat plan.md fallback — switched decisions check, apply and route to readAtCheckout, honored planHasUntickedSensitive and from: "plan" in applyRecommendations, added flat plan.md fallback in readReferencedPlanText, with regression tests and dist rebuilt (.bkit/core/engine/commands/workflow/open-decision.ts, .bkit/core/engine/commands/workflow/decisions.ts, .bkit/core/engine/commands/workflow/open-decision.test.ts, .bkit/core/engine/commands/workflow/decisions.test.ts)
BLOCKED — Gap 3: TASK 12 locked planned test in .bkit/core/engine/audits/workflows/sensitive-files.test.ts — planned test "build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions" asserts expect(planTestsReads).toHaveLength(1) while bkit-build.md legitimately invokes @bkit-build-plan-tests twice (Step 7 sub-step 4 and Step 9 sub-step 2.1); locked planned test cannot be edited by remediation and requires a takeover task rewrite
