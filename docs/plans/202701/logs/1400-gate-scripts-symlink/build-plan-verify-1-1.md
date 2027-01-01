Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 2, 3, 4
Loosened: `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every template script with a start check runs through a symlinked folder`, `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every bkit-own script with a start check runs through a symlinked folder`

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Tasks 2, 3 and 4 are satisfied. Task 1 stays open only because two of its three planned tests fail; its source changes meet `DONE WHEN`.

- **Task 1, source:**
  - The `git grep` in `DONE WHEN` prints nothing at `HEAD`, and the same pattern hits all 17 files at `e07ee275d`.
  - All 17 start checks match the approved text, as Prettier breaks it, and none catches a failure of `realpathSync`. The five copied scripts are byte-equal to their templates.
  - A scratch probe started each of the 17 through a symlinked folder by full path, by relative path and with `--preserve-symlinks-main`: every main part ran. Importing each one ran no main part.
- **Task 1, tests:** both failures stop at the list comparison, before the symlink starts are checked.
  - The search finds 8 template and 9 own scripts at `e07ee275d`, and 1 and 1 at `HEAD`.
  - The execution log's proposed pattern (`\s*` after `if (`) and the wider `/^\s*if \([^{]*process\.argv\[1\]/m` both find 8 and 9 at both revisions. Both match the old start check on one line and split with `process.argv[1] &&` first. Only the wider one matches a split check that names `process.argv[1]` on a later line.
- **Task 2:** the 35 gate tests pass. Run by hand in a scratch project, the installed Vitest wrote both the JUnit file set in the config and the JSON report with the gate's `--outputFile.json` argument.
- **Task 3:** `slop-scan` with each of the two configs reports nothing for probe code in a spike folder, and does report the same code in `src/`. `bkit check` reports 0 writes, and the prose lint has 0 errors.
- **Task 4:** the fixture's SHA-256 is the new entry and equals the template at `v6.3.0` and `v6.4.0`. The hash lists in `core.ts` and `dist/` are equal. `pnpm build` was not run, because this step may not build.
- **Test runs:** `ci-scripts.test.ts` 31 passed and 2 failed; `templates-content.test.ts` 156, `dogfood-templates.test.ts` 90, `core.integration.test.ts` 185 and `bkit-gate-changed.test.mjs` 35, all passed.
- **Decision record:** `build-decision-1-2.md`, Q1 Accept by the manager, lists each sensitive edit in this diff (assumed, not the owner's acceptance).
- **Not gaps:** the symbol counts in `DETAILS.md` and `docs/capabilities.md` wait for the next step commit, by the manager's limit. The `.husky/pre-push` change on this branch comes from the earlier commit `e259d11a2`, outside this group's diff.

## Identified Gaps Log

TASK 1: `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every template script with a start check runs through a symlinked folder` — test-wrong: its helper `scriptsWithStartCheck` (line 571) reads `if (` and `process.argv[1]` on one line only, so it finds 1 of the 8 template scripts after Prettier split the approved start check; it should find a start check on one line or split over several, such as with `/^\s*if \([^{]*process\.argv\[1\]/m`, which finds the same 8 before and after the change — Fixable: true
TASK 1: `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every bkit-own script with a start check runs through a symlinked folder` — test-wrong: the same helper finds 1 of the 9 own scripts; it should find a start check on one line or split over several, and the same pattern finds the same 9 before and after the change — Fixable: true

