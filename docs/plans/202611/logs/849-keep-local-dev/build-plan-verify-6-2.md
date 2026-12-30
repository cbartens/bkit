Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 9, 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 6

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-6-1.md`: `CONCERNS`, one gap (a leftover ship Step 12 in the `bkit:failed` row, `.bkit/core/.bkit/workflows.md:1594`).
- `build-plan-gaps-remediate-6-1-log.md`: that gap is closed. The row and its installed copy now read Step 11.

## Notes

Tasks 9 and 11 meet their `DONE WHEN`. Task 10 meets all of it except one more ship Step 12 reference, logged below.

**The new gap is not new text.** Attempt 1 missed it, and the remediation log's "no other ship Step 12 … reference" is wrong for it. The cell says `12 (post-merge close)` without the word "Step", so a search for `Step 12` does not find it. For this attempt every standalone `12` in `.bkit/core/.bkit/workflows.md` was listed and read; line 1777 is the only one that still means ship's step.

**Checks run here:**

- Passed: the 7 planned tests, every test file directly in `audits/workflows` and `render`, `status-holes.test.ts`, `step-table.test.ts`, `progress.integration.test.ts` and `instructions-coverage.test.ts`. 10 tests in those files were skipped.
- Exit 0: `bkit:check:dist`, `bkit:text:ceiling check`, the read-only `instructions.ts` report, `bkit check` (0 writes would occur), `tsc --noEmit`, `bkit:typecheck:tests`, `bkit:lint:prose`, and `prettier --check` on `workflows.md`, its installed copy, `docs/testing.md` and `docs/deployments.md`.
- Both superseded decision keys show `SUPERSEDED`. The `DONE WHEN` searches of `bkit-ship.md` and its two `SKILL.md` copies find nothing.
- Not run here: the whole `bkit:gate:static` script (so not its `lint`, `format:tables:check` and `bkit:slop:delta` parts), and `pnpm instructions:sync` and `pnpm build`, which write. The execution log reports exit 0 for the static gate and the sync.

**Test-first audit:** Task 10 `delete-still-referenced` is no gap. The task deletes a section of `bkit-ship.md`, not the file, and that section is gone.

**Protected files:** the edits match the list in `build-decision-1-1.md` (`PLAN_REVIEW`, owner answer `Q36 A`). No protected file changed since attempt 1. As attempt 1 noted, `SHIP_STEP_ORDER` in `status-holes.ts` also changed its type from `as const` to `readonly string[]`, which the list does not name and which has no effect at run time. `bkit-text-ceiling.json` is unchanged.

**Observation, no gap:** in `bkit-debug.md`, the `branches push --mode=dev` route now has a plain "exit 0" branch above two narrower "exit 0" branches. All of them are meant to apply, but the block does not say so.

**Left as instructed:** `.husky/pre-push` and its template keep "12 steps". `docs/capabilities.md` was not refreshed. Tasks 14 and 15 are not part of this group.

## Identified Gaps Log

TASK 10: `.bkit/core/.bkit/workflows.md:1777` — the `/bkit-ship` row of the table whose columns are `Workflow`, `Step`, `Mechanic` and `Why this form` still reads "`12 (post-merge close)`"; ship's Close Workflow is Step 11, and `DONE WHEN` requires no ship Step 12 reference in the file. Change the cell to `11 (post-merge close)` and refresh the installed copy `.bkit/workflows.md:1777` (and `.bkit/version`) with `upgrade` — Fixable: true
