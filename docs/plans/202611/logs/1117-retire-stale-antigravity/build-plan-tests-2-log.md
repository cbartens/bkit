Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 4: `SessionStart` (`bkit-rules.cjs`) and `PreToolUse` groups from .bkit/shared/.agents/plugins/bkit/hooks.json:3
SOURCE — TASK 4: `nextHooksMap` and `event in template.hooks` in `pruneMovedBkitHooks` from .bkit/core/engine/install/write.ts:315
SOURCE — TASK 4: `deepContains(template, pruned)` and `{ path: dstPath, action: "update" }` from .bkit/core/engine/install/write.ts:729
WROTE — TASK 4: `.bkit/core/engine/install/write.test.ts` `does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained`
SOURCE — TASK 4: `key in baseObj` in `mergeManagedJson` from .bkit/core/engine/install/write.ts:382
WROTE — TASK 4: `.bkit/core/engine/install/write.test.ts` `does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson`
SOURCE — TASK 5: `bkitHookFile` (`/\bbkit-[a-z0-9-]+\.(?:cjs|js|sh)\b/`) from .bkit/core/engine/install/write.ts:228
SOURCE — TASK 5: `SessionStart` (`bkit-rules.cjs`) and `PreToolUse` (`bkit-guardrails.cjs`) groups from .bkit/shared/.agents/plugins/bkit/hooks.json:3
WROTE — TASK 5: `.bkit/core/engine/install/write.test.ts` `preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name`
SOURCE — TASK 6: `bkitHookFile` (`/\bbkit-[a-z0-9-]+\.(?:cjs|js|sh)\b/`) and `isMovedCommand` from .bkit/core/engine/install/write.ts:229
SOURCE — TASK 6: `SessionStart` (`bkit-rules.cjs`) and `PreToolUse` (`bkit-guardrails.cjs`) groups from .bkit/shared/.agents/plugins/bkit/hooks.json:3
WROTE — TASK 6: `.bkit/core/engine/install/write.test.ts` `keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks`
