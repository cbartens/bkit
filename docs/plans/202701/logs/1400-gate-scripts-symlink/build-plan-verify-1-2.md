Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

`build-plan-verify-1-1.md` (CONCERNS, 2 gaps): both `test-wrong` gaps on the helper `scriptsWithStartCheck` of Task 1 are closed by the tests step's restore.

## Notes

All four tasks are satisfied. Since attempt 1, the only source or test change is one line in `ci-scripts.test.ts`.

- **Task 1, restored search, against the manager's limits:**
  - The pattern is now `/^\s*if \((?:.*|[^{]*)process\.argv\[1\]/m`. Its first branch is the old pattern, so it finds everything the old one found.
  - A probe compared the old pattern at `e07ee275d` with the new one at `HEAD`, and found the same files. With the test's exclusion list: 8 template scripts before and 8 after, 9 own scripts before and 9 after. Without the list: 10 and 10, 12 and 12.
  - The probe also held two scripts with the old start check, one on one line and one split with `process.argv[1]` on a later line. The new search finds both, and the old search finds only the first. Started through a symlinked folder, each exits 0 without output, which is what the tests report as a failure.
  - The tests step's log records the same proof on two real scripts in a scratch copy, in three forms. That run was read, not repeated.
  - No assertion changed. The list `ALREADY_RESOLVED` names three scripts that the search skips. It was in the test before the restore and is unchanged; the restore added no name.
- **Task 1, source:** the `git grep` in `DONE WHEN` prints nothing at `HEAD` and hits all 17 files at `e07ee275d`. The five copied scripts are byte-equal to their templates. The import check of attempt 1 still applies, because no script changed since.
- **Task 2, `not-green` in `build-tests-green-1-2.md`: judged resolved, so it is not in the log below.**
  - The report says that "the template gate leaves out only what a passing related run reported" did not run: that run ended after 34 of the file's 35 tests, with none failed.
  - This step ran the file again with `pnpm bkit:test:file`: 35 tests, 35 passed, the named test among them. `tmp/gc1.out` shows the same, and so does attempt 1. Nothing under `scripts/` or `.bkit/templates/` changed in between.
  - The early end is the open fault `gate-changed-test-file-ends-before-its-last-tests` in `docs/failures.jsonl`. Its cause is not proven, so it can happen again.
  - The report itself still says `Gaps: 1`. Only a new `bkit tests green` run changes that.
- **Task 3:** both configs hold the pattern, `bkit check` reports 0 writes, and the prose lint passes. The `slop-scan` probe of attempt 1 was not repeated, because neither config changed since.
- **Task 4:** the fixture's SHA-256 is the new entry and equals the template at `v6.3.0` and `v6.4.0`. `core.ts` and `dist/` hold the same entry. `pnpm build` was not run, because this step may not build.
- **Test runs of this step:** `ci-scripts.test.ts` 33, `templates-content.test.ts` 156, `dogfood-templates.test.ts` 90, `core.integration.test.ts` 185 and `bkit-gate-changed.test.mjs` 35, all passed.
- **Decision record:** `build-decision-1-2.md`, Q1 Accept by the manager, lists each sensitive edit in this diff (assumed, not the owner's acceptance).
- **Not gaps:** the symbol counts in `DETAILS.md` and `docs/capabilities.md` and the hash in `.bkit/version` are generator output, which the manager allowed. No `bkit-text-ceiling.json` changed.

## Identified Gaps Log

None

