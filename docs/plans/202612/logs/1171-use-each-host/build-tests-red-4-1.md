Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1171-use-each-host-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/install/shell-permissions.test.ts` "cursor deny › every entry denies its own sample under Cursor's matcher, where * is any text and a backslash is literal" | red | failure: Shell(rm -rf $\{HOME\}) holds a backslash: expected 'Shell(rm -rf $\{HOME\})' not to contain '\' |
| 12 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions — delimited home-root globs › generated Claude and OpenCode rows deny rm -rf on the root followed by another operand" | red | failure: claude: rm -rf / --no-preserve-root: expected 'allow' to be 'deny' // Object.is equality |
| 13 | `.bkit/core/engine/install/shell-permissions.test.ts` "cursor deny › the entries leave a commit whose quoted message ends in -n or --no-verify alone" | red | failure: model: git commit -m "drop -n": expected 'deny' to be 'allow' // Object.is equality |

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

 ❯ .bkit/core/engine/install/shell-permissions.test.ts (20 tests | 3 failed) 2128ms
   ✓ shell-permissions (6)
     ✓ shared settings templates contain no hand-written destructive or ask shell globs 6ms
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 483ms
     ✓ shell-permissions › generated Claude and OpenCode rows deny git stash drop and git stash clear, with and without global git options 87ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 412ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 609ms
     ✓ shell-permissions › the four host surfaces agree with classifyShell on every canonical command, with each host's gaps declared 131ms
   ✓ codex rules (2)
     ✓ codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples 5ms
     ✓ codex rules › every match example is denied by classifyShell and every not_match example is not 7ms
   ❯ cursor deny (4)
     × cursor deny › every entry denies its own sample under Cursor's matcher, where * is any text and a backslash is literal 10ms
     × cursor deny › the entries leave a commit whose quoted message ends in -n or --no-verify alone 7ms
     ✓ cursor deny › every entry denies its own sample, and classifyShell denies that sample too 26ms
     ✓ cursor deny › the entries leave rm -rf /tmp/x, git push origin HEAD and git stash list alone 7ms
   ✓ shell-permissions — short-flag force push ordering (1)
     ✓ generated OpenCode permission.bash denies git push -fu combined with --force-with-lease 101ms
   ❯ shell-permissions — delimited home-root globs (3)
     ✓ shell-permissions — delimited home-root globs › generated Claude and OpenCode rows allow rm -rf and chmod -R 777 below the root or home folder 82ms
     × shell-permissions — delimited home-root globs › generated Claude and OpenCode rows deny rm -rf on the root followed by another operand 4ms
     ✓ shell-permissions — delimited home-root globs › generated Claude and OpenCode rows still deny the bare root and home forms 72ms
   ✓ shell-permissions › the shipped Claude settings carry no ask rule 1ms
   ✓ shell-permissions › the shipped OpenCode config carries no ask entry 1ms
   ✓ shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool 2ms
   ✓ shell-permissions › the generated permissions carry no ask row and OpenCode bash keys hold only deny globs 72ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/shell-permissions.test.ts > cursor deny > cursor deny › every entry denies its own sample under Cursor's matcher, where * is any text and a backslash is literal
AssertionError: Shell(rm -rf $\{HOME\}) holds a backslash: expected 'Shell(rm -rf $\{HOME\})' not to contain '\'

Expected: "\"
Received: "Shell(rm -rf $\{HOME\})"

 ❯ .bkit/core/engine/install/shell-permissions.test.ts:460:55
    458|     // A backslash is literal to Cursor, so no entry may escape anythi…
    459|     for (const entry of deny) {
    460|       expect(entry, `${entry} holds a backslash`).not.toContain("\\");
       |                                                       ^
    461|     }
    462|     for (const entry of [

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/install/shell-permissions.test.ts > cursor deny > cursor deny › the entries leave a commit whose quoted message ends in -n or --no-verify alone
AssertionError: model: git commit -m "drop -n": expected 'deny' to be 'allow' // Object.is equality

Expected: "allow"
Received: "deny"

 ❯ .bkit/core/engine/install/shell-permissions.test.ts:498:76
    496|     for (const cmd of ['git commit -m "drop -n"', 'git commit -m "docs…
    497|       expect(hookVerdict(cmd), `hook: ${cmd}`).toBe("allow");
    498|       expect(perms.evaluateCursorShellVerdict(deny, cmd), `model: ${cm…
       |                                                                            ^
    499|       expect(cursorDenies(deny, cmd), `cursor matcher: ${cmd}`).toBe(f…
    500|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/install/shell-permissions.test.ts > shell-permissions — delimited home-root globs > shell-permissions — delimited home-root globs › generated Claude and OpenCode rows deny rm -rf on the root followed by another operand
AssertionError: claude: rm -rf / --no-preserve-root: expected 'allow' to be 'deny' // Object.is equality

Expected: "deny"
Received: "allow"

 ❯ .bkit/core/engine/install/shell-permissions.test.ts:638:65
    636|     for (const cmd of ["rm -rf / --no-preserve-root", "rm -fr / --no-p…
    637|       expect(hookVerdict(cmd), `hook: ${cmd}`).toBe("deny");
    638|       expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("…
       |                                                                 ^
    639|       expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd…
    640|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 17 passed (20)
   Start at  11:00:31
   Duration  2.48s (tests 96%, setup 3%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-yBVsRR/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
