Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1135-keep-next-labels-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/issues.test.ts` "bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira" | taken-over | taken over from TASK 1 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/issues.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/issues.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/issues.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/issues.test.ts


 RUN  v5.1.0 .

 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (111 tests) 4591ms
   ✓ orthogonal workflow queues (3)
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 531ms
   ✓ bkit issues labels --write (5)
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 398ms

 Test Files  1 passed (1)
      Tests  111 passed (111)
   Start at  09:24:44
   Duration  4.99s (tests 95%, import 3%, transform 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-zjnc1n/junit.xml
```
