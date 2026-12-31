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

None

## Notes

Tasks 9 and 11 meet their `DONE WHEN`. Task 10 meets all of it except one leftover ship Step 12 reference, logged below.

**Checks run here:**

- Passed: the 7 planned tests, every test file in `audits/workflows` and `render`, `status-holes.test.ts`, `step-table.test.ts`, `progress.integration.test.ts` and `instructions-coverage.test.ts`. The skipped tests in those files are 10.
- Exit 0: `bkit:check:dist`, `bkit:text:ceiling check`, the read-only `instructions.ts` report, `bkit check`, `tsc --noEmit`, `bkit:typecheck:tests` and `bkit:lint:prose`. `prettier --check` on the changed `.ts` and `.md` sources was clean, and `oxlint` on the changed engine files printed no finding (its exit code was not captured).
- Not run here: the whole `bkit:gate:static` script (so not its `format:tables:check` and `bkit:slop:delta` parts) and `pnpm instructions:sync`, which writes. The execution log reports exit 0 for both.

**Test-first audit:** Task 10 `delete-still-referenced` is no gap. The task deletes a section of `bkit-ship.md`, not the file, and that section is gone.

**Protected files:** every edit was checked against `build-decision-1-1.md` (`PLAN_REVIEW`, owner answer `Q36 A`).

- The edits to `status-holes.ts`, `step-table.ts`, the five workflows and `.bkit/instructions.md` match the list.
- `SHIP_STEP_ORDER` in `status-holes.ts` also changed from `as const` to `readonly string[]`, which the list does not name. It has no effect at run time. By reading, the approved tests compare the order with the retired key, which the narrower type would reject in the type check; this was not tried.
- The changed existing assertions state the old step, its number or the `sync-dev` call. The execution log's table leaves out one: `ship-invariants.test.ts:324`, `step(ship, 12)` → `step(ship, 11)`, a pure renumbering.
- `bkit-text-ceiling.json` is unchanged.

**Left as instructed:** `.husky/pre-push` and its template keep "12 steps" (not approved). `docs/capabilities.md` was not refreshed (`graphify` missing). Tasks 14 and 15 are not part of this group.

## Identified Gaps Log

TASK 10: `.bkit/core/.bkit/workflows.md:1594` — the `bkit:failed` label row still reads "`/bkit-ship` Step 12 `bkit:merged`"; the task lists this line (`:1454` in the plan, 1594 in the currency table) and `DONE WHEN` requires no ship Step 12 reference in the file. Change it to Step 11 and refresh the installed copy `.bkit/workflows.md:1594` (and `.bkit/version`) with `upgrade` — Fixable: true
