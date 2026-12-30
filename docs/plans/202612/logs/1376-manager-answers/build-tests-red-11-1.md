Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 11, attempt 1

Plan: `docs/plans/202612/1376-manager-answers-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 32 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a manager-approved guard fix that changed a must-block case gives FAIL" | taken-over | taken over from TASK 4 and passing after its rewrite: changed hands, not proven failing |
| 33 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix that names only a case file or the hook folder gives FAIL when a case went" | taken-over | taken over from TASK 10 and passing after its rewrite: changed hands, not proven failing |
| 34 | `.bkit/core/engine/commands/workflow/summary.test.ts` "an earlier manager answer whose reason alone names a guard file does not fail the next summary" | taken-over | taken over from TASK 24 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/summary.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/summary.test.ts


 RUN  v5.1.2 /home/user/bkit

 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (172 tests) 3040ms
   ✓ buildSummary (67)
     ✓ a guard fix that names only a case file or the hook folder gives FAIL when a case went 359ms
     ✓ a guard fix approved before a restart is still checked when workflows start moved its question away 793ms

 Test Files  1 passed (1)
      Tests  172 passed (172)
   Start at  09:35:54
   Duration  3.53s (tests 89%, import 6%, transform 5%, setup 1%)

JUNIT report written to /tmp/bkit-test-report-J2LawE/junit.xml
```
