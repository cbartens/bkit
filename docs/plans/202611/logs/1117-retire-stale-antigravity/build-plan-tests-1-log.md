Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: `{ path: dstPath, action: "write" }` from .bkit/core/engine/install/write.ts:825
SOURCE — TASK 1: `{ path: dstPath, action: "update" }` from .bkit/core/engine/install/write.ts:898
SOURCE — TASK 1: `bkitAntigravityReadguard` and `emit(result ?? { decision: "allow" })` from .bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs:53
SOURCE — TASK 1: `bkitAntigravityRules` and `emit(bkitAntigravityRules(parsed) ?? {})` from .bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs:49
SOURCE — TASK 1: `d85c627a954f805a2f218442f7011c92c6d473afb3e4a6ede0844a025db9c5c9` stale `hookSpecificOutput` readguard driver from .agents/plugins/bkit/hooks/bkit-readguard.cjs:505
WROTE — TASK 1: `.bkit/core/engine/install/write.test.ts` `replaces unedited retired antigravity readguard and rules drivers`
SOURCE — TASK 1: `ANTIGRAVITY_DRIVER_FIX` (`hookSpecificOutput` / `Antigravity ignores`) from .bkit/core/engine/install/write.ts:749
SOURCE — TASK 1: `[bkit] ${dstPath}: your driver below \`// bkit:end\` ${edited.fix}` from .bkit/core/engine/install/write.ts:791
WROTE — TASK 1: `.bkit/core/engine/install/write.test.ts` `warns on edited stale antigravity readguard and rules drivers`
SOURCE — TASK 2: `SessionStart` (`bkit-rules.cjs`) and `PreToolUse` groups from .bkit/shared/.agents/plugins/bkit/hooks.json:3
SOURCE — TASK 2: `bkitHookFile` and `mergeManagedJson` from .bkit/core/engine/install/write.ts:228
SOURCE — TASK 2: `RETIRED_SETTINGS_ENTRIES` (`permissions.allow`, length 11) from .bkit/core/engine/install/write.ts:364
WROTE — TASK 2: `.bkit/core/engine/install/write.test.ts` `prunes bkit-rules.cjs from PreToolUse when template moves it to SessionStart`
SOURCE — TASK 2: `deepContains(template, pruned)` and `{ path: dstPath, action: "update" }` from .bkit/core/engine/install/write.ts:639
WROTE — TASK 2: `.bkit/core/engine/install/write.test.ts` `prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained`
SOURCE — TASK 2: `install --antigravity`, `upgrade --auto-apply`, and `check` (`0 write(s) would occur`) from .bkit/core/engine/commands/install/upgrade.integration.test.ts:960
WROTE — TASK 2: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers`
