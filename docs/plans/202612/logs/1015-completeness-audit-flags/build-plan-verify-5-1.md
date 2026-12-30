Verdict: PASS
Failures: 0
Fixable: false
Tasks: 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

`Group 5`

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Task 11, rule:** `lockedRuns` in `.bkit/core/engine/commands/lib.ts` leaves out a locked run when a worktree other than the current checkout has `feat/{FID}` checked out. It reuses the existing `parseWorktreeHolding`.
- **Task 11, journal:** in a scratch repository with a locked run in its `feat/{FID}` worktree and a second unfinished log, `bkit tasks open` ran in the main checkout. The new build wrote no row in any log. The build from before this group (`7de077922`) wrote one row into the main checkout's copy of the locked run's log. A call in the feature worktree still wrote its row there.
- **Task 11, other layouts:** run on the built `dist/commands/lib.js`.
  - Still found by their lock: a run in the main checkout itself, and a run in a linked worktree on an adopted branch.
  - Skipped from the main checkout: a run whose feature worktree is in the middle of a rebase.
  - Found again from the main checkout: a run whose feature worktree folder was deleted.
- **Limit, one unfinished log:** when the locked run's log is the only unfinished one in the main checkout, the last lookup (the only `IN_PROGRESS` run) still picks it, so calls there are still written into it. `DONE WHEN` promises `undefined` only "with a second unfinished log", so this is no gap.
- **Limit, adopted branch:** a locked run in a linked worktree on an adopted branch is still picked from the main checkout too, because no worktree has its `feat/{FID}` branch. `DONE WHEN` names only the `feat/{FID}` case, so this is no gap.
- **Tests:** `lib.test.ts` passes (96 of 96), with the planned test and the existing lock test among them. The group removes no line from that file. Another 235 tests pass in `lib-boundaries`, `junit`, `tests-changed`, `step-base`, `status` and `completeness`.
- **Test-first audit:** `Enforced: true`, `Verdict: PASS`, no gaps, no unproven tests.
- **Static checks:** `tsc --noEmit`, `oxlint` on the two changed source files, and `prettier --check` on those and the four changed docs exit 0.
- **Built copy:** the `dist/commands/lib.js` diff carries the same change as the source. No rebuild was run to compare them byte for byte.
- **Docs:** `docs/observability.md` and `docs/testing.md` describe the new exception. The graph counts in `DETAILS.md` and `docs/capabilities.md` were not checked again here.
- **Sensitive file:** `lib.ts` and its built copy are on the plan's `Sensitive-file changes` list, which the owner accepted in `build-decision-1-1.md`. The change stays inside the active-run lookup that the entry describes.

## Identified Gaps Log

None

