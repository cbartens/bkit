Verdict: PASS
Failures: 0
Fixable: false
Tasks: 3, 4, 5, 6, 7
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

All five Group 2 tasks (Tasks 3, 4, 5, 6, and 7) satisfy their `DONE WHEN` conditions in `build-brief-2-1.md` and `build-diff-2-1.md` (complete diff, `partial: false`), and `build-tests-green-2-1.md` reports `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (all 8/8 `TEST FIRST` tests proven red → passed). Non-lock spot checks passed: `pnpm bkit:check:dist` exited 0, `pnpm bkit:text:ceiling check` reported `ok — prompts 79619, workflows 56706`, and `BKIT_ENGINE_JOURNAL=off node dist/cli.js check` reported `0 write(s) would occur`.

- **TASK 3:** Step 11 of `.bkit/core/prompts/bkit-ship-conflict-resolve.md` writes `"$(dirname "{STATUS}")/.rebase-failed"` via `mkdir -p` and `touch`, `.bkit/core/prompts` stays at the 79619 word ceiling, `.bkit/instructions.md` and all host mirrors (`.agents/`, `.claude/`, `.codex/`, `.cursor/`, `.opencode/`, `.bkit/version`) are synced, and the new `ship-invariants.test.ts` test passes.
- **TASK 4:** Both `reconcileFeature` and `syncVerb --merge` in `.bkit/core/engine/commands/workflow/branches.ts` write `--sentinel` and emit `sentinel: <path>` on any `m.code !== EXIT.OK` outcome (`pending`, `refused`, and `EXIT_GENERATE_FAILED` 25); flag/output help text, `.bkit/core/.bkit/workflows.md`, `.bkit/workflows.md`, and `dist/commands/workflow/branches.js` match; both `branches.test.ts` tests pass.
- **TASK 5:** `reconcileFeature` imports `EXIT_REFUSED as EXIT_SHIP_INELIGIBLE` from `./worktrees.js` and calls `writeSentinel(top, sentinelPath)` before rethrowing when `assertShipEligible` refuses local `HEAD` or fetched `origin/feat/{FID}` (and post-merge `HEAD`) with code 7; `dist/commands/workflow/branches.js` matches; the `branches.test.ts` test passes.
- **TASK 6:** `syncVerb` resolves `topLevel` and validates `--sentinel`, `--target`, branch/shared-branch state, and `fetchDev` (and `reconcileFeature` validates branch, feature fetch, and `--head`) before calling `clearSentinel`, preserving an existing sentinel when preflight or fetch fails during a pending merge; `dist/commands/workflow/branches.js` matches; the `branches.test.ts` test passes.
- **TASK 7:** `resolveSentinelPath` rejects empty/NUL `--sentinel`, paths equal to or resolving outside `fs.realpathSync(top)`, and any symlink or non-directory/non-file segment from `top` to `sentinelPath` with `EXIT.USAGE` before touching the filesystem; `clearSentinel` validates containment and regular non-symlink files before `unlinkSync`; `writeSentinel` re-verifies parent containment against `fs.realpathSync(top)` with no symlinked ancestors and writes via `fs.lstatSync`, `O_NOFOLLOW`, `fstatSync` (`isFile() && nlink === 1`), and `ftruncateSync` without modifying symlink targets; `dist/commands/workflow/branches.js` matches; all three `branches.test.ts` tests pass.

## Identified Gaps Log

None
