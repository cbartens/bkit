Verdict: PASS
Failures: 0
Fixable: false
Tasks: 6, 7, 8, 9, 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

All five Group 2 tasks (Tasks 6, 7, 8, 9, 10) are satisfied in `build-diff-2-1.md` and the current checkout (`ddf8c570f`):

- **Task 6:** `detachedLinked` in `.bkit/core/engine/commands/workflow/worktrees.ts` is scoped to `worktrees`, `sessionCheckout(ctx.cwd)` outside `path.join(root, ".worktrees")` (via `real()`), and `!rebaseInProgress(checkout)`, with `worktreeHolding(root, target) === null` checked before dirty refusal; `sentinelPath`'s parent directory is created before writing `.rebase-failed`; `dist/commands/workflow/worktrees.js` is rebuilt.
- **Task 7:** `failState` in `.bkit/core/engine/commands/workflow/workflows.ts` resolves the registered linked worktree via `resolveFeatureWorktree(root, fid)` and uses its `status.jsonl` (when `workflow !== "ship"` and the file exists) before falling back to `statusLocation`, keeping `.bkit/core/engine/commands/lib.ts` free of `commands/workflow/*` imports; `dist/commands/workflow/workflows.js` is rebuilt.
- **Task 8:** `worktreesCommand` `setup` in `.bkit/core/engine/commands/workflow/worktrees.ts` sets `wtDir = resolveFeatureWorktree(root, fid, target)` after `git worktree prune`, resuming an existing external linked worktree holding `target` (`mode: "resumed"`); `dist/commands/workflow/worktrees.js` is rebuilt.
- **Task 9:** `parseWorktreeHolding` in `.bkit/core/engine/commands/workflow/runtime.ts` parses complete porcelain stanzas first (`parseWorktreeStanzas`), skips `prunable` stanzas, and `resolveFeatureWorktree` validates existence, non-symlink, `.git` pointer under `rootCommon`, `--show-toplevel`, `--git-dir !== --git-common-dir`, and shared `--git-common-dir` before returning or spawning `git` in detached directories, falling back to `<root>/.worktrees/<fid>`; `dist/commands/workflow/runtime.js` is rebuilt.
- **Task 10:** Executed per `build-decision-1-1.md` Q1 (owner chose B, `assumed: false`): `.git/config` stays writable in `[permissions.bkit]` without editing `bkit-guardrails.cjs`, the `.git/hooks` OS-sandbox overclaim is removed, and the `.git/config` writability and guardrail caveat is documented in `.bkit/core/.bkit/providers.md`, `CODEX_WORKTREE_GUIDANCE` in `.bkit/core/engine/commands/workflow/worktrees.ts`, and both Codex advisories in `.bkit/core/engine/checks/after/host-permissions.ts`. Mirrors are refreshed (`.bkit/providers.md`, `.bkit/version`) and `dist/` is rebuilt.
- **Checks & Audit:** `build-tests-green-2-1.md` reports `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (all 8 `TEST FIRST` tests went red then passed; no taken-over, updated, or already-landed entries). `bkit-text-ceiling.json` is unchanged. Direct verification: `node dist/cli.js check` reported `0 write(s) would occur` (0 blockers), and `pnpm bkit:test:file` on the four affected Vitest unit files (`runtime.test.ts`, `host-permissions.test.ts`, `worktrees.test.ts`, `workflows.test.ts`) passed (4 files, 457 tests).

## Identified Gaps Log

None
