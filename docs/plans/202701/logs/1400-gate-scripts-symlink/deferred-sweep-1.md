Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

The plan is `docs/plans/202701/1400-gate-scripts-symlink-plan.md` (written 2027-01-01). The branch is read at `41e2d202e` against `dev` at `f98e074e3`, which is fully merged. Every item below is `Delivered`.

**Checked in this step, on `41e2d202e`**

- Vitest by name: the three start-check tests, the slop-settings test, the six wrapper upgrade tests and the wrapper's own test file, 11 passed, exit 0.
- `node --test` by name: the six planned tests of `scripts/gate/bkit-gate-changed.test.mjs`, 6 passed, exit 0.
- `dogfood-templates.test.ts`: 90 passed, exit 0.
- `bkit check`: `0 write(s) would occur`, exit 0.
- The searches, byte comparisons and hashes named below.

**Reused evidence**

- The last changed-files gate ran on the content of `6dbe63a4e` (`run-tests-1.md`: exit 0, 7983 Vitest tests passed and 3 skipped, `every stage passed`). The full suite was not run here.
- Since that commit, five files outside `docs/plans/` changed, all through the merge of `dev` and the cut of the friction ledger: `machine-lock.integration.test.ts`, `.bkit/friction.jsonl`, `docs/decisions.jsonl`, `docs/deferrals.jsonl` and `docs/failures.jsonl`. The plan delivers none of them.
- `machine-lock.integration.test.ts` passed 118 of 118 after the last commit (`tmp/mlock-test.log`, read, not repeated).
- `build-tests-green-final.md` lists all 13 planned tests as red first and then passed, with 0 gaps.

**Success criteria (plan lines 17 to 26)**

- **Each script with this start check runs through a symlinked folder, by full or relative path** — `Delivered`.
  - The 8 template scripts and 9 own scripts resolve both paths, for example `.bkit/templates/scripts/ci/bkit-gate-changed.mjs:750` and `scripts/gate/bkit-gate-changed.mjs:976`.
  - Tests: `.bkit/core/engine/audits/templates/ci-scripts.test.ts:687` and `:698`.
- **A file that a passing `related` run reported does not run again in `named`** — `Delivered`, as the newer TASK 7 (plan line 315) narrows it for the shipped gate.
  - bkit's own gate always applies it: `passedInEveryProject` in `scripts/gate/bkit-gate-changed.mjs`.
  - The shipped gate applies it only with `BKIT_TEST_REPORT_DIR`: `passedInEveryProject` in `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`.
  - Test: `scripts/gate/bkit-gate-changed.test.mjs:1029`, with the installed Vitest.
  - The case without a report folder is listed under `Exempt Deferrals`.
- **The slop settings ignore the spike folder, and the guide names the dead-code tool** — `Delivered`: `.bkit/templates/slop-scan.config.json:13`, `slop-scan.config.json:13`, `.bkit/core/.bkit/templates.md:436`. Test: `.bkit/core/engine/audits/templates/templates-content.test.ts:2606`.
- **A gate never checks less than before** — `Delivered`: a failed run, or a missing, empty or truncated report, leaves every file in `named`. Tests: `scripts/gate/bkit-gate-changed.test.mjs:1263`, `:1290` and `:1417`.
- **A start check that cannot resolve its path is no silent pass** — `Delivered`: no check among the 17 catches the failure. Test: `ci-scripts.test.ts:707`.
- **The 17 start checks also work with `--preserve-symlinks-main`** — `Delivered`: the same tests at `ci-scripts.test.ts:687` and `:698`.
- **`bkit upgrade` replaces an unedited 6.3.0 or 6.4.0 `bkit-test-awake.mjs`** — `Delivered`: `.bkit/core/engine/install/modules/core.ts:1041`, `dist/install/modules/core.js:866`. Test: `.bkit/core/engine/install/modules/core.integration.test.ts:353`.

**Edge cases (plan lines 30 to 39)**

- **Importing a script runs no main part** — `Delivered`, reused: the probe of all 17 scripts in `build-plan-verify-1-1.md`. Only the two gates changed after it, and their start checks did not.
- **An edited `bkit-test-awake.mjs` stays as it is** — `Delivered`: `core.integration.test.ts:366`.
- **The other five cases** are covered by the success criteria above.

**`DONE WHEN` lines**

- **TASK 1** — `Delivered`: its `git grep` prints nothing at `HEAD` and finds 17 files on `dev`. The five copied scripts are byte-equal to their templates.
- **TASK 2** — `Delivered`: the test at `bkit-gate-changed.test.mjs:1029` sees one run. Only Vitest files can be left out, so `node` and `bats` files stay in `named`. Both gates delete the report. `docs/testing.md:738` states the rule.
- **TASK 3** — `Delivered`: `bkit check` reports 0 writes, and `dogfood-templates.test.ts` passes. Reused: the `slop-scan` probe of both configs in `build-plan-verify-1-1.md`, and the prose stage of the last gate. Neither config nor the guide changed since.
- **TASK 4** — `Delivered`: the fixture's SHA-256 is `4bc1c11e…57e8`, equal to the new entry and to the template at `v6.3.0` and `v6.4.0`. `docs/migrations.md` says `6.1.0-6.4.x`. Reused: the earlier sweep compiled the engine into a scratch folder and found it identical to the committed `dist/`. No engine source or `dist/` file changed since.
- **TASK 5** — `Delivered`: a configured reporter that fails the run fails the shipped gate (test at `:1349`). The comment about `--reporter` is at line 602 of the template.
- **TASK 6** — `Delivered`: both gates compare the passed entries with `vitest list --filesOnly {files} --json`, with `--json` last. Tests at `:1385` and `:1417`.
- **TASK 7** — `Delivered`: without a report folder the template adds no reporter and no output file, and calls no `vitest list` (tests at `:1290` and `:1417`). `READ_REPORTERS`, `configuredReporterArgs` and `resolveConfig` are gone from it.

## Blocking Deferrals

None

## Test Coverage Review

None

- `bkit branches scan-diff --disabled-tests --base=dev` exited 0 with `found: false` and an empty `disabled` list.
- The empty result was checked in two ways:
  - The same command from `da7a08d97^`, an older commit that removed assertions, lists hits, so the scanner works.
  - `git diff dev HEAD` over the test files holds no removed line, and the branch deletes or renames no file outside `docs/plans/`.
- `test.runIf(false)` at `scripts/gate/bkit-gate-changed.test.mjs:1372` is text that the test writes into a scratch repository. It disables no test here.

## Exempt Deferrals

`docs/deferrals.jsonl` holds no row of this feature: `bkit ledgers triage` matched 0 rows and wrote 0, and a read of all 1225 current rows (coverage `clean`) found none. The items below come from the plan.

**Declared out of scope**

- **Scripts that already compared real paths stay as they are** — reason `scope-declared`.
  - Declared: plan § Out of Scope, line 66 (2027-01-01), quoting the session prompt.
  - Left uncovered: `bkit-insert-ignore.mjs:293` and `bkit-secrets.mjs:896`, templates and own copies, resolve only the called path. Through a symlinked folder with `--preserve-symlinks-main` they exit 0 without running. Without that option they run. This branch does not change them.
  - Recorded: `docs/failures.jsonl`, key `insert-ignore-and-secrets-start-checks-miss-preserve-symlinks-main` (`LOW`, `OPEN`).
  - Also left: the start check at `scripts/gate/bkit-text-ceiling.mjs:691` catches a path that does not exist and skips its main part.
- **`tests/experiments/` and the existing files of `tests/fixtures/` stay as they are** — reason `scope-declared`.
  - Declared: plan line 66. The branch adds one fixture there and changes no other file.
- **Moving spike code to `tmp/bkit/`** — reason `scope-declared`.
  - Declared: plan line 70 (2027-01-01), from the owner's answer Q57 A. #1382 builds it.
  - Left uncovered: spike code still lies in the plan's log folder. The new ignore pattern covers it until then.
- **The shipped gate without `BKIT_TEST_REPORT_DIR` still runs a test twice when the test both imports and names a changed file** — reason `scope-declared`.
  - Declared: plan TASK 7, line 315, and the owner's answer Q107 B of 2027-01-01 (`docs/decisions.jsonl`, key `1400-shipped-gate-skips-nothing-without-a-report-folder`).
  - Plan line 79, `The changed-files gate no longer runs a test twice`, is therefore too wide for the shipped gate. A release note needs the condition "with a report folder".

**Advisory: process steps and confirmations, not deliverables**

- **Three human confirmation boxes are not ticked** (plan lines 60, 113 and 130). `build-summary.md` records the plan as not reviewed by the owner, and both `build.sensitive-file` answers as the manager's. Only the owner ticks them.
- **The plan's `Sensitive-file changes` list does not name the gate edits of tasks 5 to 7.** The manager settled this, and the list stays unchanged. `build-summary.md` § Sensitive Edits of Tasks 5 to 7 names each edit with the answer behind it.

## Lazy Deferrals

None

## Handover Notes

None
