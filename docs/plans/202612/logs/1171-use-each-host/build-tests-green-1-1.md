Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1171-use-each-host-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions — delimited home-root globs › generated Claude and OpenCode rows allow rm -rf and chmod -R 777 below the root or home folder" | red | passed |
| 2 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › generated Claude and OpenCode rows deny git stash drop and git stash clear, with and without global git options" | red | passed |
| 3 | `.bkit/core/engine/install/shell-permissions.test.ts` "codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples" | red | passed |
| 3 | `.bkit/core/engine/install/shell-permissions.test.ts` "codex rules › every match example is denied by classifyShell and every not_match example is not" | red | passed |
| 3 | `.bkit/core/engine/install/modules/index.integration.test.ts` "codex rules › install writes .codex/rules/bkit.rules, bkit check reports a hand edit as drift, and uninstall removes it while keeping another file in .codex/rules/" | red | passed |
| 4 | `.bkit/core/engine/install/cloud-env.test.ts` "writeCursorCliPermissionsArtifact — .cursor/cli.json writer › writes the generated Shell deny entries, with and without MCP servers" | red | passed |
| 4 | `.bkit/core/engine/install/shell-permissions.test.ts` "cursor deny › every entry denies its own sample, and classifyShell denies that sample too" | red | passed |
| 4 | `.bkit/core/engine/install/shell-permissions.test.ts` "cursor deny › the entries leave rm -rf /tmp/x, git push origin HEAD and git stash list alone" | red | passed |
| 5 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list" | red | passed |
| 5 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › generated host patterns match classifyShell on every host and fail on table drift" | red | passed |
| 5 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › the four host surfaces agree with classifyShell on every canonical command, with each host's gaps declared" | red | passed |

## Gaps

None.
