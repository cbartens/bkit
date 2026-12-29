Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202612/1238-plan-design-reviews-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 22 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings" | taken-over | taken over from TASK 6 and passing after its rewrite: changed hands, not proven failing |
| 23 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts" | taken-over | taken over from TASK 6 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews

 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (418 tests) 1151ms

 Test Files  1 passed (1)
      Tests  418 passed (418)
   Start at  21:31:00
   Duration  2.19s (tests 58%, transform 22%, import 17%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Wstn5d/junit.xml
```
