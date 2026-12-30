Verdict: PASS
Failures: 0
Fixable: false
Tasks: 9, 10, 11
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

- `build-plan-verify-6-1.md`: `CONCERNS`, one gap (a leftover ship Step 12 in the `bkit:failed` row, `.bkit/core/.bkit/workflows.md:1594`). Closed: the row reads Step 11.
- `build-plan-verify-6-2.md`: `CONCERNS`, one gap (`12 (post-merge close)`, line 1777 of the same file). Closed: the cell reads `11 (post-merge close)`. The same fix corrected line 1269, "canonical 14 step keys" → 11, which matches `CANONICAL_SHIP_STEP_KEYS`.

## Notes

Tasks 9, 10 and 11 meet their `DONE WHEN`.

**Leftover step numbers:** every standalone `12` and `13` in `.bkit/core/.bkit/workflows.md` was listed again, and none means a ship step. The installed copy is the same apart from its marker line. A second search covered every tracked Markdown, TypeScript, script, YAML and JSON line outside the plans, audits, changelog and host copies that names ship with a bare 12, 13 or 14. It found no stale ship step number apart from the two pre-push files left as instructed. `docs/capabilities.md` was not searched.

**Checks run here:**

- Passed: the 7 planned tests, every test file directly in `audits/workflows` and `render`, `status-holes.test.ts`, `step-table.test.ts`, `progress.integration.test.ts` and `instructions-coverage.test.ts`. That is 40 files, with 10 tests skipped.
- Exit 0: `bkit:check:dist`, `bkit:text:ceiling check`, the read-only `instructions.ts` report (nothing to change), `bkit check` (0 writes would occur), and each part of `bkit:gate:static` run on its own: `tsc --noEmit`, `bkit:typecheck:tests`, `lint`, `format:check`, `format:tables:check`, `bkit:lint:prose` (3 warnings) and `bkit:slop:delta`.
- Both superseded decision keys show `SUPERSEDED`. The `DONE WHEN` searches of `bkit-ship.md` and its installed copies find nothing.
- Not run here: `pnpm instructions:sync` and `pnpm build`, which write. The execution log reports exit 0 for the sync, and `bkit:check:dist` passes on the committed `dist/`.

**Test-first audit:** Task 10 `delete-still-referenced` is no gap. The task deletes a section of `bkit-ship.md`, not the file, and that section is gone.

**Protected files:** the edits match the list in `build-decision-1-1.md` (`PLAN_REVIEW`, owner answer `Q36 A`), and no protected source changed since attempt 1. As both earlier attempts noted, `SHIP_STEP_ORDER` in `status-holes.ts` also changed its type from `as const` to `readonly string[]`, which the list does not name and which has no effect at run time. The execution log's table of changed assertions leaves out `ship-invariants.test.ts:324`, `step(ship, 12)` → `step(ship, 11)`, a pure renumbering. `bkit-text-ceiling.json` is unchanged.

**Observation, no gap:** in `bkit-debug.md`, the `branches push --mode=dev` route has a plain "exit 0" branch above two narrower "exit 0" branches. All of them are meant to apply, but the block does not say so.

**Left as instructed:** `.husky/pre-push` and its template keep "12 steps". `docs/capabilities.md` was not refreshed. Tasks 14 and 15 are not part of this group.

## Identified Gaps Log

None

