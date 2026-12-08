Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 4: Read(./**/*.pem) and Read(./.env) from .bkit/shared/.claude/settings.json:60
SOURCE — TASK 4: base permission.bash keys ["*", "curl *", "wget *"] from .bkit/shared/.opencode/opencode.json:21
SOURCE — TASK 4: runClaudeModule from .bkit/core/engine/install/modules/claude.ts:74
SOURCE — TASK 4: runOpencodeModule from .bkit/core/engine/install/modules/opencode.ts:485
WROTE — TASK 4: `.bkit/core/engine/install/shell-permissions.test.ts` `shared settings templates contain no hand-written destructive or ask shell globs`
WROTE — TASK 4: `.bkit/core/engine/install/shell-permissions.test.ts` `generated Claude and OpenCode shell patterns match classifyShell and fail on table drift`
WROTE — TASK 4: `.bkit/core/engine/install/modules/index.integration.test.ts` `permissions-parity`
WROTE — TASK 4: `.bkit/core/engine/install/modules/opencode.integration.test.ts` `claude settings gate every bash class opencode gates (reverse-direction parity)`
SOURCE — TASK 5: Bash(rm -rf ~/*) from .bkit/shared/.claude/settings.json:19
SOURCE — TASK 5: "rm -rf ~/*": "deny" from .bkit/shared/.opencode/opencode.json:61
SOURCE — TASK 5: pruneRetiredSettingsEntries from .bkit/core/engine/install/write.ts:657
SOURCE — TASK 5: v6.2.0 Claude driver sha256 e53df0b2169709f9598e32bf669285565fa1b0d972f5e9f0872360261ecc4a2c from .bkit/core/engine/install/write.ts:867
WROTE — TASK 5: `.bkit/core/engine/install/write.test.ts` `prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules`
WROTE — TASK 5: `.bkit/core/engine/install/modules/opencode.integration.test.ts` `prunes retired bkit-shipped permission.bash keys during reconcileOpencodeJson and keeps consumer keys`
WROTE — TASK 5: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `upgrades a v6.2.0 install by pruning retired shell settings rows and refreshing the Claude guardrails driver`
SOURCE — TASK 6: HOOK_SOURCES from .bkit/core/engine/tools/instructions-sources.ts:304
SOURCE — TASK 6: OC_RETRY_SUFFIX from .bkit/core/.opencode/plugin/bkit-guardrails.js:42
SOURCE — TASK 6: checkPermissions from .bkit/core/engine/tools/instructions-sources.ts:538
WROTE — TASK 6: `.bkit/core/engine/tools/instructions-sources.test.ts` `every hook message has an entry and every entry is still emitted`
WROTE — TASK 6: `.bkit/core/engine/tools/instructions-sources.test.ts` `shipped permission patterns and store groups match exactly`

