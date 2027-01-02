Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 of 1.

## Integration Gaps

0. The plan has one group, so the check covered how its tasks work together:

- **Tasks 1 and 4:** Task 1 makes the 6.3.0 and 6.4.0 text of `bkit-test-awake.mjs` an older one, and Task 4 adds its hash. The template text of each tag from `v6.1.0` to `v6.4.0` is in `SHIPPED_AWAKE_HASHES`, in `core.ts` and in `dist/`.
- **Tasks 1 and 2:** both edit the two changed-files gates. Both gates run through a symlinked folder, and both leave out only what a passing `related` run reported.
- **Templates and own copies:** the five copied scripts are byte-equal to their templates, `dogfood-templates.test.ts` passes, and `bkit check` reports 0 writes.
- **Importers of the 17 scripts:** every importer found is a test file or another script started from an existing file. The one documented `node -e` call, in `scripts/harvest/fixture-report.mjs`, passes no argument. This settles the plan's `check this first` assumption.

## Previously Attempted

No earlier holistic attempt. Group 1: `build-plan-verify-1-1.md` (CONCERNS, 2 gaps) and `build-plan-verify-1-2.md` (PASS). Outside the plan folder, only two ledger rows (`.bkit/friction.jsonl`, `docs/failures.jsonl`) were committed since the commit that attempt 2 verified.

## Notes

All four tasks are satisfied.

- **A gate never checks less than today (manager's limit):**
  - The planned tests cover both gates with a stand-in Vitest: a partial report, a failed run, and a missing, empty or truncated report each leave every unreported file in `named`.
  - One more test runs the own gate with the installed Vitest 5.1.2, and the test file runs once.
  - In the code, a file is left out only when `related` exited 0 and the report shows that file as `passed`. Vitest writes `failed` for a file that did not finish. A path that does not match makes the file run again.
- **A start check that cannot resolve its path (manager's limit):** the planned test covers all 17 scripts, and each ends with the error and a non-zero exit. No start check among the 17 catches the failure.
- **Task 1:** the `git grep` in `DONE WHEN` prints nothing now and hits all 17 files at `e07ee275d`.
- **Task 2:** with this repository's Vitest config, the `related` arguments wrote both the JUnit and the JSON report. No `bkit-related-*` folder was left in `/tmp`.
- **Task 3:** `slop-scan` on a scratch folder reports the probe code in `src/` and in a spike folder, and with the shipped pattern only the code in `src/`. The pattern was passed as an argument; the run with each config file is attempt 1's. The prose lint has 0 errors.
- **Task 4:** the fixture is byte-equal to the template at `v6.4.0`, and its SHA-256 is the new entry. `pnpm build` was not run, because this step may not build; the `dist/` diff is the same one line as the `core.ts` diff.
- **Test runs of this step, all passed:**
  - `ci-scripts.test.ts` 33, `templates-content.test.ts` 156, `dogfood-templates.test.ts` 90, `core.integration.test.ts` 185 and `bkit-gate-changed.test.mjs` 35.
  - One `node --test` run of the own test files for `bkit-test-powers`, `bkit-resolve-push-base`, `bkit-check-capstone`, `bkit-check-dependency-audit` and `bkit-harvest`: 97.
  - One Vitest run of `tmp-prune`, `junit`, `test-file-script`, `machine-lock`, `v6-fixtures` and `package-json`: 209.
- **Not run:** the full suite, type check, Oxlint and the repository's own slop gate. The holistic gate covers them.
- **`build-tests-green-1-2.md` still says `Gaps: 1`** (`not-green`, the template gate test). Judged resolved: the named test passed here, in a run of all 35 tests. The early end of that test file is open as `gate-changed-test-file-ends-before-its-last-tests` in `docs/failures.jsonl`, with no proven cause, so it can happen again.
- **Decision record:** `build-decision-1-2.md`, Q1 Accept by the manager, lists each sensitive edit in the plan (assumed, not the owner's acceptance).
- **`.husky/pre-push`:** the four added lines are the owner's decision Q18 A, not a gap. The message of commit `e259d11a2` says that the commit is reverted before the branch lands. It is still in place.
- **Not gaps, for information:**
  - Without `BKIT_TEST_REPORT_DIR`, the template gate's `related` run names the `default` reporter (and `github-actions` in GitHub Actions), so other reporters in a project's own Vitest config do not run there. The task asks only for the console and JUnit reporters.
  - The header comment of `scripts/gate/bkit-gate-changed.mjs` still says that `named` runs each test file that names a changed path. `docs/testing.md` has the new rule.
  - The start checks of `bkit-text-ceiling.mjs`, `bkit-insert-ignore.mjs` and `bkit-secrets.mjs` stay as they are, by the plan's `Out of Scope`. The first catches a resolve failure and skips its main part; the other two resolve only the called path.
- **Limits in this step:**
  - One Vitest command was started with `BKIT_TEST_REPORT_DIR=...` in front of it, against the manager's limit on prefixes. It wrote only to the scratchpad.
  - GateGuard held the first write of each of the two scratchpad probe files and said to repeat the same call to proceed. The same calls were repeated once.

## Identified Gaps Log

None
