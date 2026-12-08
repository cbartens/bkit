Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: rm -rf /tmp/x and ~/x verdicts from .bkit/core/engine/install/shell-permissions.ts:408 (CANONICAL_REPRESENTATIVES) and guardrails-deny.js root-delete row
SOURCE — TASK 3: hook verdict (table hard or tier deny, host cursor) from .bkit/core/engine/install/shell-permissions.ts:486
SOURCE — TASK 4: .cursor/cli.json shape (permissions.allow, permissions.deny) from .bkit/core/engine/install/cloud-env.test.ts:1105
SOURCE — TASK 3: install/check/uninstall CLI exit codes (check exits 1 on drift) from .bkit/core/engine/commands/install/check.integration.test.ts:133
WROTE — TASK 1: `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions — delimited home-root globs › generated Claude and OpenCode rows allow rm -rf and chmod -R 777 below the root or home folder`
WROTE — TASK 2: `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › generated Claude and OpenCode rows deny git stash drop and git stash clear, with and without global git options`
WROTE — TASK 3: `.bkit/core/engine/install/shell-permissions.test.ts` `codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples`
WROTE — TASK 3: `.bkit/core/engine/install/shell-permissions.test.ts` `codex rules › every match example is denied by classifyShell and every not_match example is not`
WROTE — TASK 3: `.bkit/core/engine/install/modules/index.integration.test.ts` `codex rules › install writes .codex/rules/bkit.rules, bkit check reports a hand edit as drift, and uninstall removes it while keeping another file in .codex/rules/`
WROTE — TASK 4: `.bkit/core/engine/install/cloud-env.test.ts` `writeCursorCliPermissionsArtifact — .cursor/cli.json writer › writes the generated Shell deny entries, with and without MCP servers`
WROTE — TASK 4: `.bkit/core/engine/install/shell-permissions.test.ts` `cursor deny › every entry denies its own sample, and classifyShell denies that sample too`
WROTE — TASK 4: `.bkit/core/engine/install/shell-permissions.test.ts` `cursor deny › the entries leave rm -rf /tmp/x, git push origin HEAD and git stash list alone`
WROTE — TASK 5: `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list`
WROTE — TASK 5: `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › generated host patterns match classifyShell on every host and fail on table drift`
WROTE — TASK 5: `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the four host surfaces agree with classifyShell on every canonical command, with each host's gaps declared`
WROTE — TASK 1: `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions — delimited home-root globs › generated Claude and OpenCode rows allow rm -rf and chmod -R 777 below the root or home folder`
WROTE — TASK 2: `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › generated Claude and OpenCode rows deny git stash drop and git stash clear, with and without global git options`
WROTE — TASK 3: `.bkit/core/engine/install/shell-permissions.test.ts` `codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples`
WROTE — TASK 3: `.bkit/core/engine/install/shell-permissions.test.ts` `codex rules › every match example is denied by classifyShell and every not_match example is not`
WROTE — TASK 3: `.bkit/core/engine/install/modules/index.integration.test.ts` `codex rules › install writes .codex/rules/bkit.rules, bkit check reports a hand edit as drift, and uninstall removes it while keeping another file in .codex/rules/`
WROTE — TASK 4: `.bkit/core/engine/install/cloud-env.test.ts` `writeCursorCliPermissionsArtifact — .cursor/cli.json writer › writes the generated Shell deny entries, with and without MCP servers`
WROTE — TASK 4: `.bkit/core/engine/install/shell-permissions.test.ts` `cursor deny › every entry denies its own sample, and classifyShell denies that sample too`
WROTE — TASK 4: `.bkit/core/engine/install/shell-permissions.test.ts` `cursor deny › the entries leave rm -rf /tmp/x, git push origin HEAD and git stash list alone`
WROTE — TASK 5: `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list`
WROTE — TASK 5: `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › generated host patterns match classifyShell on every host and fail on table drift`
WROTE — TASK 5: `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the four host surfaces agree with classifyShell on every canonical command, with each host's gaps declared`
