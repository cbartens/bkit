Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 8, attempt 1

Plan: `docs/plans/202612/952-stats-split-build-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 29 | `.bkit/core/engine/commands/workflow/junit.test.ts` "underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files" | taken-over | taken over from TASK 25 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/junit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/junit.test.ts

Found 0 warnings and 0 errors.
Finished in 236ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/junit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/junit.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (21 tests) 987ms

 Test Files  1 passed (1)
      Tests  21 passed (21)
   Start at  11:44:38
   Duration  1.36s (tests 87%, setup 5%, import 3%, transform 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-bM98qo/junit.xml
```
