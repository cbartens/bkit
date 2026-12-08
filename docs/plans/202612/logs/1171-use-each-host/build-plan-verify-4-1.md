Verdict: FAIL
Failures: 2
Fixable: true
Tasks: 12
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Judged against `build-diff-4-1.md` (changes since group 4 started); the brief has no `Deviations` section.
- Test run: worktree `/Users/christian/Documents/GitHub/bkit/.worktrees/1171-use-each-host`, `pnpm exec vitest run .bkit/core/engine/install/shell-permissions.test.ts`, started 12:04:05 (after waiting for the 1-minute load to reach 9.77), exit 0, 1 file, 20 tests passed, the three planned group 4 tests included.
- Test-first audit (`build-tests-green-4-1.md`): `Enforced: true`, `Gaps: 0`, `Unproven: 0`; all three planned tests red then passed; no `Taken over`, `Updated tests` or `Already landed` section.
- TASK 12 satisfied: the rm-root branches of `claudePatternsForDenyRule` and `appendOpencodeDenyEntries` emit `<program> <flags> <root> *`; `OVER_BROAD_ROOT_RM_ARGS` in `.bkit/core/engine/install/write.ts` and `.bkit/core/engine/install/modules/opencode.ts` are unchanged; `.claude/settings.json`, `.opencode/opencode.json`, `.bkit/instructions.md`, `dist/` and `.bkit/version` hashes are re-rendered.
- TASK 11 code is done: no Cursor entry escapes, the four `${HOME}` entries read as planned, `cursorGlobSource` treats `*` as any text, the comment and both `providers.md` copies are updated, and the Cursor `hostSurface` overrides needed no change (no canonical row depends on `*` stopping at `/`). Only the plan prose the DONE WHEN names is stale.
- TASK 13 probe on the built `dist/install/shell-permissions.js`: `evaluateCursorShellVerdict` returns `allow` for `git commit --allow-empty --no-verify -m x` and `git commit --allow-empty -n -m x` (hook denies both), `allow` for `git commit -m "drop -n"`, `deny` for `git push origin feature/x --force`; `verifyShellPermissionParity()` returns 0 findings. `.bkit/core/.bkit/providers.md` declares the mid-argument flag as hook-only on Cursor, which the plan's DONE WHEN does not.
- Decision records `build-decision-1-1.md` and `build-decision-1-2.md` cover groups 1 and 3 only; none accepts a group 4 gap.
- Out of scope, not a gap: the `.bkit/core/.bkit/providers.md` Claude column still lists only the bare root forms of `rm -rf`, not the new `<root> <operand>` rows.

## Identified Gaps Log

TASK 11: DONE WHEN part unmet — the plan's Edge Cases row for `git push origin feature/x --force` (`docs/plans/202612/1171-use-each-host-plan.md:83`) still says "Not matched by `.cursor/cli.json`, because `*` does not cross `/`; the hook denies it", where the code, `.bkit/core/.bkit/providers.md` and the planned test now deny it on Cursor; the Narrative host table (`:41`, "`*` does not cross `/`") and its Cursor `force-push` / `no-verify` cells ("a later flag only when no argument before it holds `/`") carry the same stale model; the build log says the builder left the plan untouched — Fixable: true
TASK 13: DONE WHEN part unmet — `cursorEntriesForDenyRule` (`.bkit/core/engine/install/shell-permissions.ts:901-909`) emits `git commit -n*`, `git:commit* -n` and `git:<sub>* --no-verify` but not the `git commit * -n *` / `git * --no-verify *` shapes the DONE WHEN lists, so on Cursor a no-verify flag followed by more arguments (`git commit --allow-empty --no-verify -m x`, `git commit --allow-empty -n -m x`) is now hook-only, where group 1's `git:commit* --no-verify*` denied it; adding those entries fails the task 11 planned test (`Shell(git:commit* -n *)` cannot deny its own sample `git commit -n` under Cursor's matcher) and the same DONE WHEN's "No host rule denies a command the hook allows" (it would refuse `git commit -m "drop -n now"`), so the owner chooses between accepting the hook-only gap (and rewording the DONE WHEN) or a different entry shape with a changed test — Fixable: false
