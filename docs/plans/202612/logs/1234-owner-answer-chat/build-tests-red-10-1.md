Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 10, attempt 1

Plan: `docs/plans/202612/1234-owner-answer-chat-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 24 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory" | taken-over | taken over from TASK 10 and passing after its rewrite: changed hands, not proven failing |
| 25 | `.bkit/core/engine/install/shell-permissions.test.ts` "the rendered OpenCode config denies sudo bkit decisions apply --by=owner" | taken-over | taken over from TASK 22 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/checks/after/host-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/after/host-permissions.test.ts

```

## Runner output — `.bkit/core/engine/checks/after/host-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/after/host-permissions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat

 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (19 tests) 42ms

 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  13:29:37
   Duration  316ms (tests 33%, setup 28%, import 20%, transform 15%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-7SBAM2/junit.xml
```

## Lint output — `.bkit/core/engine/install/shell-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/install/shell-permissions.test.ts

```

## Runner output — `.bkit/core/engine/install/shell-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/install/shell-permissions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat

 ✓ .bkit/core/engine/install/shell-permissions.test.ts (33 tests) 2071ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 317ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 416ms

 Test Files  1 passed (1)
      Tests  33 passed (33)
   Start at  13:29:39
   Duration  2.32s (tests 97%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-blWgV0/junit.xml
```
