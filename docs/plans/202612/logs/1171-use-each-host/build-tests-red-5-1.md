Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/1171-use-each-host-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 14 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › codex rules forbid a force cluster that starts with -f, as the hook and the Claude rules do" | red | failure: codex: git push -fu origin dev: expected 'allow' to be 'deny' // Object.is equality |
| 15 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › codex rules forbid git commit -n clustered with a following short flag" | red | failure: codex: git commit -nm x: expected 'allow' to be 'deny' // Object.is equality |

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

 ❯ .bkit/core/engine/install/shell-permissions.test.ts (22 tests | 2 failed) 2117ms
   ✓ shell-permissions (6)
     ✓ shared settings templates contain no hand-written destructive or ask shell globs 6ms
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 465ms
     ✓ shell-permissions › generated Claude and OpenCode rows deny git stash drop and git stash clear, with and without global git options 81ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 324ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 687ms
     ✓ shell-permissions › the four host surfaces agree with classifyShell on every canonical command, with each host's gaps declared 91ms
   ❯ codex rules (4)
     ✓ codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples 7ms
     ✓ codex rules › every match example is denied by classifyShell and every not_match example is not 7ms
     × shell-permissions › codex rules forbid a force cluster that starts with -f, as the hook and the Claude rules do 11ms
     × shell-permissions › codex rules forbid git commit -n clustered with a following short flag 5ms
   ✓ cursor deny (4)
     ✓ cursor deny › every entry denies its own sample under Cursor's matcher, where * is any text and a backslash is literal 8ms
     ✓ cursor deny › the entries leave a commit whose quoted message ends in -n or --no-verify alone 8ms
     ✓ cursor deny › every entry denies its own sample, and classifyShell denies that sample too 20ms
     ✓ cursor deny › the entries leave rm -rf /tmp/x, git push origin HEAD and git stash list alone 7ms
   ✓ shell-permissions — short-flag force push ordering (1)
     ✓ generated OpenCode permission.bash denies git push -fu combined with --force-with-lease 75ms
   ✓ shell-permissions — delimited home-root globs (3)
     ✓ shell-permissions — delimited home-root globs › generated Claude and OpenCode rows allow rm -rf and chmod -R 777 below the root or home folder 67ms
     ✓ shell-permissions — delimited home-root globs › generated Claude and OpenCode rows deny rm -rf on the root followed by another operand 63ms
     ✓ shell-permissions — delimited home-root globs › generated Claude and OpenCode rows still deny the bare root and home forms 104ms
   ✓ shell-permissions › the shipped Claude settings carry no ask rule 1ms
   ✓ shell-permissions › the shipped OpenCode config carries no ask entry 1ms
   ✓ shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool 4ms
   ✓ shell-permissions › the generated permissions carry no ask row and OpenCode bash keys hold only deny globs 73ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/shell-permissions.test.ts > codex rules > shell-permissions › codex rules forbid a force cluster that starts with -f, as the hook and the Claude rules do
AssertionError: codex: git push -fu origin dev: expected 'allow' to be 'deny' // Object.is equality

Expected: "deny"
Received: "allow"

 ❯ .bkit/core/engine/install/shell-permissions.test.ts:420:75
    418|     ]) {
    419|       expect(hookVerdict(cmd), `hook: ${cmd}`).toBe("deny");
    420|       expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd…
       |                                                                           ^
    421|     }
    422|     expect(perms.evaluateCodexShellVerdict(text, "git push origin dev"…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/install/shell-permissions.test.ts > codex rules > shell-permissions › codex rules forbid git commit -n clustered with a following short flag
AssertionError: codex: git commit -nm x: expected 'allow' to be 'deny' // Object.is equality

Expected: "deny"
Received: "allow"

 ❯ .bkit/core/engine/install/shell-permissions.test.ts:441:75
    439|     ]) {
    440|       expect(hookVerdict(cmd), `hook: ${cmd}`).toBe("deny");
    441|       expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd…
       |                                                                           ^
    442|     }
    443|     // `-n` here is the message text, so `-mn` is never forbidden.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 20 passed (22)
   Start at  13:16:34
   Duration  2.47s (tests 96%, setup 3%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-wGy3vQ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
