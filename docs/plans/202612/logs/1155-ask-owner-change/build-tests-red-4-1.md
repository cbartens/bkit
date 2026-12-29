Enforced: true
Red: 0
Accepted: 2
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 2

Plan: `docs/plans/202612/1155-ask-owner-change-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 15 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW" | passed-accepted | passes; accepted by the tests step: already landed in Task 14 via approvedPlanReviewSensitiveChanges coverage check in .bkit/core/engine/commands/workflow/plans.ts:813-825 |
| 16 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary extracts Sensitive-file changes across Breaking Changes heading, casing, comment and inline-bullet variants" | passed-accepted | passes; accepted by the tests step: already landed in Task 7 via unified sensitiveFileChanges and extractSensitiveChanges in .bkit/core/engine/commands/workflow/plan-blocks.ts:878-947 (re-exported by context.ts:2613 and used by plans.ts:432) |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/plans.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/plans.test.ts

Found 0 warnings and 0 errors.
Finished in 120ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/plans.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/plans.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change

 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (31 tests) 518ms

 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  21:38:11
   Duration  760ms (tests 81%, import 9%, transform 8%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Q6AAVO/junit.xml
```
