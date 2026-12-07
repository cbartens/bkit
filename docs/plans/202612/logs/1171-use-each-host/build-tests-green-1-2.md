Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1171-use-each-host-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions — delimited home-root globs › generated Claude and OpenCode rows allow rm -rf and chmod -R 777 below the root or home folder" | red | passed |
| 2 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › generated Claude and OpenCode rows deny git stash drop and git stash clear, with and without global git options" | red | passed |
| 3 | `.bkit/core/engine/install/shell-permissions.test.ts` "codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples" | red | not passed |
| 3 | `.bkit/core/engine/install/shell-permissions.test.ts` "codex rules › every match example is denied by classifyShell and every not_match example is not" | red | passed |
| 3 | `.bkit/core/engine/install/modules/index.integration.test.ts` "codex rules › install writes .codex/rules/bkit.rules, bkit check reports a hand edit as drift, and uninstall removes it while keeping another file in .codex/rules/" | red | passed |
| 4 | `.bkit/core/engine/install/cloud-env.test.ts` "writeCursorCliPermissionsArtifact — .cursor/cli.json writer › writes the generated Shell deny entries, with and without MCP servers" | red | passed |
| 4 | `.bkit/core/engine/install/shell-permissions.test.ts` "cursor deny › every entry denies its own sample, and classifyShell denies that sample too" | red | passed |
| 4 | `.bkit/core/engine/install/shell-permissions.test.ts` "cursor deny › the entries leave rm -rf /tmp/x, git push origin HEAD and git stash list alone" | red | passed |
| 5 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list" | red | passed |
| 5 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › generated host patterns match classifyShell on every host and fail on table drift" | red | passed |
| 5 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › the four host surfaces agree with classifyShell on every canonical command, with each host's gaps declared" | red | passed |

## Gaps

- Task 3 `not-green` — "codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples" failure: expected '["rm",["-rf","-fr"],["/","~","~/","$H…' not to contain '/*' — Fixable: true — log: TASK 3: `.bkit/core/engine/install/shell-permissions.test.ts` `codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/install/shell-permissions.test.ts`

```
     ✓ codex rules › every match example is denied by classifyShell and every not_match example is not 2ms
   ✓ cursor deny (2)
     ✓ cursor deny › every entry denies its own sample, and classifyShell denies that sample too 7ms
     ✓ cursor deny › the entries leave rm -rf /tmp/x, git push origin HEAD and git stash list alone 2ms
   ✓ shell-permissions — short-flag force push ordering (1)
     ✓ generated OpenCode permission.bash denies git push -fu combined with --force-with-lease 20ms
   ✓ shell-permissions — delimited home-root globs (2)
     ✓ shell-permissions — delimited home-root globs › generated Claude and OpenCode rows allow rm -rf and chmod -R 777 below the root or home folder 19ms
     ✓ shell-permissions — delimited home-root globs › generated Claude and OpenCode rows still deny the bare root and home forms 19ms
   ✓ shell-permissions › the shipped Claude settings carry no ask rule 0ms
   ✓ shell-permissions › the shipped OpenCode config carries no ask entry 0ms
   ✓ shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool 1ms
   ✓ shell-permissions › the generated permissions carry no ask row and OpenCode bash keys hold only deny globs 20ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/shell-permissions.test.ts > codex rules > codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples
AssertionError: expected '["rm",["-rf","-fr"],["/","~","~/","$H…' not to contain '/*'

Expected: "/*"
Received: "["rm",["-rf","-fr"],["/","~","~/","$HOME","$HOME/","${HOME}","${HOME}/","/*","~/*","$HOME/*","${HOME}/*"]]"

 ❯ .bkit/core/engine/install/shell-permissions.test.ts:379:44
    377|       expect.arrayContaining(["/", "~", "~/", "$HOME", "${HOME}"]),
    378|     ]);
    379|     expect(JSON.stringify(rmRoots[0])).not.toContain("/*");
       |                                            ^
    380|
    381|     expect(perms.evaluateCodexShellVerdict(text, "git push --force ori…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 16 passed (17)
   Start at  23:03:41
   Duration  602ms (tests 95%, setup 3%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-QipyLr/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
