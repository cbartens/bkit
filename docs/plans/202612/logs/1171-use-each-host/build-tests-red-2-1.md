Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1171-use-each-host-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 10 | `.bkit/core/engine/install/shell-permissions.test.ts` "codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples" | taken-over | taken over from TASK 3 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/install/shell-permissions.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1171-use-each-host
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/install/shell-permissions.test.ts

```

## Runner output — `.bkit/core/engine/install/shell-permissions.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1171-use-each-host
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/install/shell-permissions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1171-use-each-host

 ✓ .bkit/core/engine/install/shell-permissions.test.ts (17 tests) 508ms

 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  07:57:31
   Duration  602ms (tests 95%, setup 4%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-LYR4QQ/junit.xml
```
