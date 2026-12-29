Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202612/1234-owner-answer-chat-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 14 | `.bkit/core/engine/install/shell-permissions.test.ts` "writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner" | taken-over | taken over from TASK 2 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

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

 ✓ .bkit/core/engine/install/shell-permissions.test.ts (27 tests) 6247ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 1035ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 910ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 1513ms
   ✓ shell-permissions — delimited home-root globs (3)
     ✓ shell-permissions — delimited home-root globs › generated Claude and OpenCode rows deny rm -rf on the root followed by another operand 305ms
   ✓ writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner 402ms
   ✓ verifyShellPermissionParity reports an ask row that matches a command the guard leaves silent 377ms

 Test Files  1 passed (1)
      Tests  27 passed (27)
   Start at  20:50:14
   Duration  6.44s (tests 99%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-SeJTCG/junit.xml
```
