Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/1257-feature-unblock-bkit-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 21 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout" | taken-over | taken over from TASK 18 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/status.test.ts

Found 0 warnings and 0 errors.
Finished in 370ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/status.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit

 ✓ .bkit/core/engine/commands/workflow/status.test.ts (132 tests) 5299ms
   ✓ bkit status route (23)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 1065ms
   ✓ bkit status resume with an unticked takeover task (5)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 941ms

 Test Files  1 passed (1)
      Tests  132 passed (132)
   Start at  23:11:11
   Duration  6.06s (tests 90%, import 5%, transform 4%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-aVT2j5/junit.xml
```
