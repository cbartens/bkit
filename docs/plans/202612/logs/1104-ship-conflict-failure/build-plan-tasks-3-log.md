Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 8: resolveSentinelPath crashes with an unhandled ENOTDIR / ELOOP exception instead of EXIT.USAGE when --sentinel traverses a regular-file ancestor or symlink loop — validated sentinel segments top-down from realTop and rebuilt dist/ (.bkit/core/engine/commands/workflow/branches.ts)
DONE — TASK 9: resolveSentinelPath rejects valid relative --sentinel paths with EXIT.USAGE when bkit branches sync runs from a symlinked checkout root or its subdirectory — resolved relative --sentinel against fs.realpathSync(cwd) and mapped symlinked checkout prefixes to realTop (.bkit/core/engine/commands/workflow/branches.ts)
DONE — TASK 10: Step 11 of bkit-ship-conflict-resolve.md runs raw mkdir -p and touch on "$(dirname "{STATUS}")/.rebase-failed", letting a merge-target symlink create or touch arbitrary writable files outside the repository — guarded Step 11 against out-of-repo paths and ancestor/leaf symlinks or non-regular files within the 79619 word ceiling and synced instructions and mirrors (.bkit/core/prompts/bkit-ship-conflict-resolve.md)
