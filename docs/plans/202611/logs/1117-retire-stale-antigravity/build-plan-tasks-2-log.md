Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 4: Crafted `hooks["__proto__"]` in `hooks.json` or `.claude/settings.json` pollutes `nextHooksMap` in `pruneMovedBkitHooks`, wiping all security hooks to `{}` on upgrade or promoting dormant hooks into live `PreToolUse` — defined own JSON properties via `Object.defineProperty` and replaced prototype-chain lookups with `Object.hasOwn` across `pruneMovedBkitHooks`, `mergeManagedJson`, `deepMergeJson`, and `deepContains` (.bkit/core/engine/install/write.ts, dist/install/write.js)
DONE — TASK 5: `pruneMovedBkitHooks` deletes consumer hooks whose filenames embed a bkit hook name — anchored `bkitHookFile` against filename characters (`/(?<![A-Za-z0-9_.-])bkit-[a-z0-9-]+\.(?:cjs|js|sh)(?![A-Za-z0-9_./\\-])/`) so hyphenated and suffixed consumer hooks stay intact (.bkit/core/engine/install/write.ts, dist/install/write.js)
DONE — TASK 6: Loose `\b` boundary in `bkitHookFile` lets `pruneMovedBkitHooks` silently strip consumer security hooks named `*-bkit-*.cjs`, `*.bkit-*.cjs`, or `bkit-*.cjs.*` across all hook events — matched `bkit-*` hook filenames only as standalone basenames across all hook events while preserving shipped bkit hook matches (.bkit/core/engine/install/write.ts, dist/install/write.js)
