Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 1: Add retired driver hashes and edited-driver warnings for Antigravity `bkit-readguard.cjs` and `bkit-rules.cjs` — added retired sha256 entries and `EDITED_DRIVER_FIXES` warnings while keeping `a8923b16…` unretired (.bkit/core/engine/install/write.ts)
DONE — TASK 2: Prune retired `PreToolUse` `bkit-rules.cjs` entry from `.agents/plugins/bkit/hooks.json` on upgrade — added `pruneMovedBkitHooks` before `deepContains` in `writeTier2JsonContained` and inside `mergeManagedJson` (.bkit/core/engine/install/write.ts)
DONE — TASK 3: Record the migrations, rebuild `dist/`, and refresh this repo's Antigravity hooks — updated `docs/migrations.md`, rebuilt `dist/`, upgraded `.agents/plugins/bkit/hooks/bkit-readguard.cjs` and `.bkit/version`, and verified 0 drift (`docs/migrations.md`, `dist/install/write.js`, `.agents/plugins/bkit/hooks/bkit-readguard.cjs`, `.bkit/version`)
