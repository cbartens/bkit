Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1013-tests-workflows-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish derives verdict, scope, and failures from the matching test-run row across build-group-gate, build-holistic-gate, and build-run-tests" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish derives verdict, scope, and failures from local and CI test-run rows on debug-run-tests including null failure counts" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish refuses build and debug test steps with exit 2 when no test-run row matches the active run, step, and attempt" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish refuses --verdict, --scope, and --failures on build and debug test steps with exit 2" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish refuses missing group and malformed or non-result test-run rows before completing test steps" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/steps.test.ts` "workflowRowFields recognizes engine-derived scope on build and debug test steps without --scope flags" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/counters.test.ts` "loopProgress marks A fixed and B exposed as closing when at least one prior failing test now passes and code changed" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/counters.test.ts` "loopProgress compares against the immediately preceding comparable round rather than round 1" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/counters.test.ts` "loopProgress marks unnamed-to-named compile recovery as closing on code change, and named-to-unnamed failures and truncated sets as unknown" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/counters.test.ts` "loopProgress marks unchanged failing sets and zero-diff passes as stuck and superset failing sets as worse" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters progress keeps the normal fixer when a prior failing test now passes and raises it when none does" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/counters.test.ts` "loopProgress judges gated verify and holistic rounds by the gate's failing tests before the verify-gap count" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build.md and bkit-debug.md omit --verdict, --scope, and --failures on test-step finishes and bkit-build.md omits Decide TEST_VERDICT" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build test blocks preserve result and command-error exit routing without deciding a verdict" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` "multi-round debug simulation finishes local and CI test rounds without --verdict or --scope" | red | passed |

## Gaps

None.
