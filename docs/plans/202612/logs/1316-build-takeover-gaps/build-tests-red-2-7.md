Enforced: true
Red: 0
Accepted: 1
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 7

Plan: `docs/plans/202612/1316-build-takeover-gaps-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check says it could not read an input whose criteria heading the parser misses" | passed-accepted | passes; accepted by the tests step: the safety rule (`unreadLine` in `.bkit/core/engine/commands/workflow/tests.ts`, commit 1d5ed231a) already satisfies it; recorded red before that code in build-tests-red-2-4.md with the same block hash f0bc96eb as today |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.2 /home/user/bkit

 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (330 tests) 19376ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 607ms
   ✓ bkit tests plan-check (63)
     ✓ plan-check ignores a comment block in every container and hides no condition after it 1822ms
     ✓ plan-check ends a code fence with the quote or list item it opens in 468ms

 Test Files  1 passed (1)
      Tests  330 passed (330)
   Start at  10:35:18
   Duration  20.03s (tests 98%, import 1%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-enWopE/junit.xml
```
