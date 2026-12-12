Enforced: true
Red: 0
Accepted: 1
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1001-build-engine-routes-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 7 | `.bkit/core/engine/commands/workflow/status.test.ts` "status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers" | taken-over | taken over from TASK 3 and passing after its rewrite: changed hands, not proven failing |
| 8 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "has no coverage findings" | passed-accepted | passes; accepted by the tests step: owner-approved removal of the no-blank-line assertion and its file read; bkit-build.md already has the blank line restored |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/status.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/status.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes

 ✓ .bkit/core/engine/commands/workflow/status.test.ts (117 tests) 3016ms
   ✓ bkit status resume with an unticked takeover task (3)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 473ms

 Test Files  1 passed (1)
      Tests  117 passed (117)
   Start at  14:10:39
   Duration  3.59s (tests 90%, import 6%, transform 3%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-7z4xMk/junit.xml
```

## Lint output — `.bkit/core/engine/tools/instructions-coverage.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/tools/instructions-coverage.test.ts

```

## Runner output — `.bkit/core/engine/tools/instructions-coverage.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/tools/instructions-coverage.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes

 ✓ .bkit/core/engine/tools/instructions-coverage.test.ts (29 tests) 380ms
   ✓ the repo (7)
     ✓ has no coverage findings 305ms

 Test Files  1 passed (1)
      Tests  29 passed (29)
   Start at  14:10:44
   Duration  586ms (tests 81%, import 11%, setup 5%, transform 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-PoRL7I/junit.xml
```
