Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 8, attempt 1

Plan: `docs/plans/202612/1143-guard-refuse-instead-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 26 | `.bkit/core/engine/shared/settings.test.ts` "readBkitConfig › reads bkit.guard and reports a malformed value" | taken-over | taken over from TASK 12 and passing after its rewrite: changed hands, not proven failing |
| 27 | `.bkit/core/engine/checks/before/repo.test.ts` "detectInvalidGuardConfig › reports bkit-guard-invalid with its fix" | taken-over | taken over from TASK 12 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/shared/settings.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/shared/settings.test.ts

```

## Runner output — `.bkit/core/engine/shared/settings.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/shared/settings.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead

 ✓ .bkit/core/engine/shared/settings.test.ts (40 tests) 70ms

 Test Files  1 passed (1)
      Tests  40 passed (40)
   Start at  12:12:05
   Duration  236ms (tests 53%, setup 24%, transform 12%, import 10%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-dwkJIX/junit.xml
```

## Lint output — `.bkit/core/engine/checks/before/repo.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/before/repo.test.ts

```

## Runner output — `.bkit/core/engine/checks/before/repo.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/before/repo.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead

 ✓ .bkit/core/engine/checks/before/repo.test.ts (30 tests) 52ms

 Test Files  1 passed (1)
      Tests  30 passed (30)
   Start at  12:12:07
   Duration  229ms (tests 42%, setup 29%, transform 14%, import 13%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-hF3tzu/junit.xml
```
