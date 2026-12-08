Verdict: FAIL
Failures: 1
Fixable: false
Tasks: 11, 12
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

- `docs/plans/202612/logs/1171-use-each-host/build-plan-verify-4-1.md` (attempt 1: `FAIL`, 2 gaps; the TASK 11 plan-prose gap was fixed in `build-plan-gaps-remediate-4-1-log.md`, the TASK 13 gap was `Fixable: false` and is still open).

## Notes

- Judged against `build-diff-4-2.md` (changes since group 4 started); the brief has no `Deviations` section. The code in the diff is the same as in attempt 1; the only change since then is the plan prose from gaps-remediate attempt 1.
- Test run: worktree `/Users/christian/Documents/GitHub/bkit/.worktrees/1171-use-each-host`, `pnpm exec vitest run .bkit/core/engine/install/shell-permissions.test.ts`, started 12:16:05 (after waiting for the 1-minute load to fall from 21.19 to 9.79), exit 0, 1 file, 20 tests passed, the three planned group 4 tests included.
- Probe of the built `dist/install/shell-permissions.js`: `evaluateCursorShellVerdict` returns `deny` for `rm -rf ${HOME}`, `git push origin feature/x --force` and `git commit -n -m x`; `allow` for `git commit -m "drop -n"`, `git commit --allow-empty --no-verify -m x` and `git commit --allow-empty -n -m x`; `verifyShellPermissionParity()` returns 0 findings.
- Test-first audit (`build-tests-green-4-2.md`): `Enforced: true`, `Gaps: 0`, `Unproven: 0`; all three planned tests red then passed; no `Taken over`, `Updated tests` or `Already landed` section.
- TASK 11 satisfied: no Cursor entry escapes anything, the four `${HOME}` entries read as planned, `cursorGlobSource` treats `*` as any text, and the comment and both `providers.md` copies are updated. The plan's Narrative Cursor row (`docs/plans/202612/1171-use-each-host-plan.md:41`) and its Edge Cases row for `git push origin feature/x --force` (`:83`) now say `*` crosses `/` and that `.cursor/cli.json` denies the command. A text search finds no remaining "does not cross" or `escapeCursorGlob` in the engine, `dist/`, either `providers.md` or the plan, outside the DONE WHEN text and task 4's done-task text.
- TASK 12 satisfied (already ticked `[x]` in the plan): the rm-root branches emit `<program> <flags> <root> *`, and the planned test passes.
- TASK 13 is still open and is `Fixable: false` (see the log). Gaps-remediate attempt 1 also reworded the plan's Narrative Cursor `no-verify` cell to list "a `--no-verify` or `-n` flag with more arguments after it" as hook-only. That edit was not part of the gap it was fixing, and no owner answer backs it. It is not counted as a separate gap, but the owner should confirm or revert it when answering TASK 13.
- Decision records `build-decision-1-1.md` and `build-decision-1-2.md` cover groups 1 and 3 only; none accepts a group 4 gap.

## Identified Gaps Log

TASK 13: DONE WHEN part unmet, unchanged since attempt 1 — `cursorEntriesForDenyRule` (`.bkit/core/engine/install/shell-permissions.ts:901-909`, built `dist/install/shell-permissions.js`) emits `git commit -n*`, `git:commit* -n` and `git:<sub>* --no-verify` but not the `git commit * -n *` / `git * --no-verify *` shapes the DONE WHEN lists, so `evaluateCursorShellVerdict` returns `allow` for `git commit --allow-empty --no-verify -m x` and `git commit --allow-empty -n -m x` (the hook denies both; group 1's `git:commit* --no-verify*` denied them on Cursor); adding those shapes fails task 11's planned test (`Shell(git:commit* -n *)` cannot deny its own sample `git commit -n`) and the DONE WHEN's own "No host rule denies a command the hook allows" (`git commit -m "drop -n now"`); no `build-decision-4-*` record answers the attempt 1 question, and the plan now disagrees with itself (the Narrative Cursor `no-verify` cell, reworded in gaps-remediate attempt 1, lists the mid-argument flag as hook-only while the TASK 13 DONE WHEN still requires the `* -n *` entries), so the owner chooses between accepting the hook-only gap and rewording the DONE WHEN, or a different entry shape with a changed test — Fixable: false
