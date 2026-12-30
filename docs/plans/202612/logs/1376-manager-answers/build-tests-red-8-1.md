Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 8, attempt 1

Plan: `docs/plans/202612/1376-manager-answers-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 23 | `.bkit/core/engine/commands/workflow/summary.test.ts` "workflows summary keeps the guard FAIL after the build is started again" | taken-over | taken over from TASK 11 and passing after its rewrite: changed hands, not proven failing |
| 24 | `.bkit/core/engine/commands/workflow/summary.test.ts` "an earlier manager answer whose reason alone names a guard file does not fail the next summary" | taken-over | taken over from TASK 21 and passing after its rewrite: changed hands, not proven failing |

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

 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (166 tests) 1981ms
   ✓ buildSummary (61)
     ✓ a guard fix that names only a case file or the hook folder gives FAIL when a case went 348ms
     ✓ a guard fix approved before a restart is still checked when workflows start moved its question away 705ms

 Test Files  1 passed (1)
      Tests  166 passed (166)
   Start at  06:56:31
   Duration  2.43s (tests 85%, import 8%, transform 6%, setup 1%)

JUNIT report written to /tmp/bkit-test-report-7ohp5F/junit.xml
```
