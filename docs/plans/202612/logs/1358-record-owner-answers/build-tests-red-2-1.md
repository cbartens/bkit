Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1358-record-owner-answers-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/install/shell-permissions.test.ts` "no generated permission file holds an owner-answer row" | taken-over | taken over from TASK 2 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/install/shell-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1358-record-owner-answers
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/install/shell-permissions.test.ts

Found 0 warnings and 0 errors.
Finished in 270ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/install/shell-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1358-record-owner-answers
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/install/shell-permissions.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1358-record-owner-answers

 ✓ .bkit/core/engine/install/shell-permissions.test.ts (22 tests) 2679ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 654ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 447ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 641ms

 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  14:25:49
   Duration  3.32s (tests 94%, transform 3%, setup 3%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-EeL7pJ/junit.xml
```
