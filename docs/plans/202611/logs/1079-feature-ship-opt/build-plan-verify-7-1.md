Verdict: PASS
Failures: 0
Fixable: false
Tasks: 24, 25
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 7

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Group diff empty: `build-diff-7-1.md` reports no change in `dee761d99...HEAD` outside `docs/plans/**`. The fixture edits landed in the group 7 tests step, commit `40f40a834` (`plan-tests group 7 attempt 1`), before the group start was recorded, and the code step (`build-plan-tasks-7-log.md`) made no source edit. `git log 40f40a834..HEAD` on both test files is empty, and the working tree has no change to either file. Judged from that commit, the tests-step log and the current files.
- Fixture-only check: `git show 40f40a834` changes one fixture string in each file. In `upgrade.integration.test.ts` it inserts `A purpose-based view of what the repository does, its responsibilities and how they work together.` after `# Components` in the `docs/components.md` fixture. In `install.integration.test.ts` it replaces the `customMap` title `# Areas` with `# Components` plus the same purpose line, keeping `Our own responsibility map, written by the team.`. No `it(...)` name, no `expect` line and no other body line changed. Both fixtures meet the owner's legacy-map rule in `build-decision-1-5.md` Q1 = B (`# Components` title plus the purpose line; `Owner (2026-12-03)`, not assumed). Without the rewrite, the Task 25 fixture (`# Areas` title) would no longer qualify as a legacy map and would be left in place, so the rewrite is required by Task 20, not a loosening.
- TASK 24: `resolved migration repeats with identical repository bytes` exists at `upgrade.integration.test.ts:3753` under its exact planned name; first upgrade migrates to `docs/areas.md` and removes `docs/components.md`, the repeat upgrade leaves repository bytes identical. Passes. Satisfied.
- TASK 25: `built package upgrade preserves customised maps and form copies` exists at `install.integration.test.ts:1829` under its exact planned name; upgrade keeps the team's map text in `docs/areas.md`, the custom form copy byte-identical and the three form starters. Passes. Satisfied.
- Group 5 cases confirmed in `upgrade.integration.test.ts`: `install and upgrade converge old new both and fresh map shapes` at line 3543 and `area migration runs with no tracker and with adoption declined` at line 3630, both plain `it(...)`; their old-map fixtures (lines 3457, 3495, 3577, 3592) carry the purpose line.
- Test run: `pnpm bkit:test:file .bkit/core/engine/commands/install/upgrade.integration.test.ts .bkit/core/engine/commands/install/install.integration.test.ts` exited 0 on the first entry (no exit 75), output `Test Files  2 passed (2)` and `Tests  165 passed (165)`, `Duration  103.47s`. No skipped count was reported; 165 equals the 93 + 72 per-file counts in `build-tests-red-7-1.md`, and all four named tests are plain `it(...)`, so all ran.
- Test-first audit `build-tests-green-7-1.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, no `Updated tests` section. `build-tests-red-7-1.md`: `Gaps: 0`, lint clean on both files.
- Taken over: Task 24's test is Task 8's planned test and Task 25's test is Task 12's planned test, each rewritten only in its old-map fixture; each matches its task's `DONE WHEN` and passes. Judged as planned tests of Tasks 24 and 25. No gap.
- Decision records: `build-decision-1-1.md` to `build-decision-1-4.md` and `build-decision-1-6.md` are `VERIFY_GAPS` records for earlier groups; none accepts a group 7 gap, and none was needed. `build-decision-1-5.md` supplies the fixture rule above.
- Mandatory-task checks: Tasks 24 and 25 own no `Derived Test Matrix` row and no `Documentation Updates` row, and change no logging code. No source file changed, so no `tsc` run was made.

## Identified Gaps Log

None
