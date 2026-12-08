Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 7: Claude bare root deny rows (`Bash(rm -rf /)` ... `Bash(rm -fr ${HOME}/)`, `Bash(chmod -R 777 /:*)`) from .bkit/core/engine/install/shell-permissions.ts:317 (buildClaudeShellPermissions, run live)
SOURCE — TASK 7: old Claude `/*` root deny rows from `git show main:.claude/settings.json` lines 184-197
SOURCE — TASK 7: OpenCode bare root keys and `chmod -R 777 /`, `chmod -R 777 / *` from .bkit/core/engine/install/shell-permissions.ts:395 (buildOpencodeShellPermissions, run live)
SOURCE — TASK 7: old OpenCode `/*` root and `chmod -R 777 /*` keys from `git show main:.opencode/opencode.json` lines 134-148
SOURCE — TASK 7: prune behaviour from .bkit/core/engine/install/write.ts:792 (pruneRetiredSettingsEntries) and .bkit/core/engine/install/modules/opencode.ts:497 (retired bash map)
WROTE — TASK 7: `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune › upgrade prunes the over-broad Claude root rows and keeps the bare root rows`
WROTE — TASK 7: `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired permission.bash keys › prunes the over-broad root and chmod deny keys and keeps consumer keys`
