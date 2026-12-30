Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1321-commit-lint-staged-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 3 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a staged engine file with a lint error" | taken-over | taken over from TASK 1 and passing after its rewrite: changed hands, not proven failing |
| 3 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a badly formatted hook source and leaves it unchanged" | taken-over | taken over from TASK 1 and passing after its rewrite: changed hands, not proven failing |
| 3 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "ignores a lint error in an unstaged file" | taken-over | taken over from TASK 1 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/repo/lint-staged.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/repo/lint-staged.integration.test.ts


 RUN  v5.1.2 /home/user/bkit

 ✓ .bkit/core/engine/audits/repo/lint-staged.integration.test.ts (3 tests) 1539ms
   ✓ the commit checks of this repo's lint-staged config (3)
     ✓ refuses a staged engine file with a lint error 656ms
     ✓ ignores a lint error in an unstaged file 622ms

 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  02:54:19
   Duration  1.68s (tests 98%, setup 1%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-7nbQmJ/junit.xml
```
