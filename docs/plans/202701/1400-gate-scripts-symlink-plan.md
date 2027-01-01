# Gate scripts pass without running when called through a symlink Implementation Plan

## Context

[#1400](https://github.com/cbartens/bkit/issues/1400), managed run [#1147](https://github.com/cbartens/bkit/issues/1147). It fixes audit findings friction-7, friction-48 and friction-54 (`docs/audits/202612/friction.md`): ledger keys `symlink-entrypoint-noop`, `gate-runs-tests-twice` and `spike-code-reds-gates` in `docs/failures.jsonl`.

**Decided (owner, 2026-12-30):** the priority is `High`, although the count alone would give `Low`.

## Narrative

Three faults in the check scripts and settings bkit ships as templates.

1. **A gate can pass without running (`HIGH`).** Each script runs its main part only when the path it was called by equals its own path. Node resolves symlinks in one of the two and not in the other. So a script called by its full path through a symlinked folder does nothing and exits 0, and the gate reads as passed. Calls by relative path work.
2. **The changed-files gate runs some tests twice.** `bkit-gate-changed.mjs` first runs the tests that import a changed file (`related`), then the tests that name one (`named`). A test that does both runs in both.
3. **Throwaway spike code reaches the gates.** A design spike keeps its probe code under the plan's log folder. The slop and dead-code checks read it there and refuse the push.

## Success Criteria

- Every shipped script with this start check runs its main part when it is called through a symlinked folder, by full or relative path.
- A test file that a passing `related` run has already reported does not run again in `named`.
- The shipped slop settings ignore `docs/plans/**/spike/**`, and the template guide says to add the same folder to the dead-code tool.
- A gate never checks less than today: a test file runs at least once in every case, also when `related` passes for only some of its files.
- A start check that cannot resolve its path does not turn into a silent pass.
- Each of the 17 start checks runs the main part through a symlinked folder also when Node is started with `--preserve-symlinks-main`.
- `bkit upgrade` replaces an unedited `bkit-test-awake.mjs` of releases 6.3.0 and 6.4.0 with the corrected one.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The script is imported by a test or another script | The main part does not run, as today |
| The `related` run fails or reports no file list | `named` runs every file it found, as today |
| The `related` report is missing, empty or incomplete | Every file the report does not show as passed runs in `named` |
| `related` passes for only some of the files `named` found | The files it did not report run in `named` |
| The start check cannot resolve its path (the file was removed while it ran) | The script ends with an error, not exit 0 |
| Node is started with `--preserve-symlinks-main` (or `NODE_PRESERVE_SYMLINKS_MAIN=1`) and the script is called through a symlinked folder | The main part runs, as today |
| `bkit upgrade` finds an edited `bkit-test-awake.mjs` | The copy stays as it is, as today |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Each template script with a start check runs its main part through a symlinked folder, also with `--preserve-symlinks-main` | Unit | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` | 1 |
| Each of bkit's own scripts with a start check runs its main part through a symlinked folder, also with `--preserve-symlinks-main` | Unit | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` | 1 |
| A start check that cannot resolve its path ends with an error | Unit | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` | 1 |
| A test that both imports and names a changed file runs once, with the installed Vitest | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 2 |
| Only a file that a passing `related` run reported is left out of `named`, in both gates | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 2 |
| The shipped slop settings ignore the spike folder | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 3 |
| The upgrade replaces an unedited 6.4.0 `bkit-test-awake.mjs` with the current template | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 4 |
| the template gate keeps the reporters the project configures | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 5 |
| both gates run a file again that one of its projects has not run | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 6 |
| both gates leave a file out only when every project passed it | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 6 |
| the template gate leaves out only what a passing related run reported | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 7 |
| both gates leave a file out only when every project passed it | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 7 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Edge Cases and Derived Test Matrix above. They correctly describe what "done" looks like.

## Out of Scope

From the session prompt of this build:

- "Every other place that already compares real paths stays as it is, and so do `tests/experiments/` and `tests/fixtures/`." One exception, from the owner's answer ["Q103 A"](https://github.com/cbartens/bkit/issues/1400#issuecomment-8269979247): `tests/fixtures/machine-lock/` gains one new file. Every existing file there stays as it is.

From the owner's answer "Q57 A":

- "Your decision to move that code to `tmp/bkit/` is built later with [#1382 — Keep run logs out of Git; save what resume, stats and harvest need](https://github.com/cbartens/bkit/issues/1382). Until then it still lies in this folder."

## Breaking Changes & Naming Review

No database, route or API contract changes. One new file: the fixture `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt`. The extra `.txt` keeps the slop check from reading it as code.

**Behaviour that reaches projects**, when they copy the templates again (`bkit upgrade` does not rewrite these copies, except an unedited `bkit-test-awake.mjs`):

- A gate called through a symlinked folder now runs, so it can fail where it passed without running.
- The changed-files gate no longer runs a test twice.
- The slop check no longer reads spike folders.

The owner approved these edits on 30 December 2026: ["Q57 A"](https://github.com/cbartens/bkit/issues/1400#issuecomment-8213239547) and, for `scripts/ci/bkit-test-powers.mjs`, ["Q73 A"](https://github.com/cbartens/bkit/issues/1400#issuecomment-8220365047). On 1 January 2027 the owner added the script's own real path in the 17 start checks and the five files of TASK 4: ["Q102 A, Q103 A"](https://github.com/cbartens/bkit/issues/1400#issuecomment-8269979247). The list below is complete. It gives each start check on one line; Prettier breaks the ones longer than 100 characters over several lines.

**Sensitive-file changes:**

- `.bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`.
- `.bkit/templates/scripts/ci/bkit-check-capstone.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`; `import path from "node:path"`, used nowhere else, becomes `import fs from "node:fs"`.
- `.bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`.
- `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`. A test file that a passing `related` run has reported is left out of `named`; if `related` fails or reports no file list, `named` runs everything, as today.
- `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: the start check becomes `if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {`; `realpathSync` joins the existing `node:fs` import; in the `node:url` import, `pathToFileURL`, used nowhere else, becomes `fileURLToPath`.
- `.bkit/templates/scripts/ci/bkit-unit-budget.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`; `import fs from "node:fs"` is added; in the `node:url` import, `pathToFileURL`, used nowhere else, becomes `fileURLToPath`.
- `.bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs`: the start check becomes `if (fs.realpathSync(process.argv[1] ?? "") === fs.realpathSync(fileURLToPath(import.meta.url))) {`; in the `node:url` import, `pathToFileURL`, used nowhere else, becomes `fileURLToPath`.
- `.bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`.
- `scripts/ci/bkit-check-capstone.mjs`: the same bytes as its template.
- `scripts/ci/bkit-check-dependency-audit.mjs`: the same bytes as its template.
- `scripts/ci/bkit-test-awake.mjs`: the same bytes as its template.
- `scripts/ci/bkit-test-file.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`.
- `scripts/ci/bkit-test-powers.mjs`: the start check (line 49) becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`.
- `scripts/ci/lanes/bkit-resolve-push-base.mjs`: the same bytes as its template.
- `scripts/cleanup/bkit-tmp-prune.mjs`: the same bytes as its template.
- `scripts/gate/bkit-gate-changed.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`. A test file that a passing `related` run has reported is left out of `named`; if `related` fails or reports no file list, `named` runs everything, as today.
- `scripts/harvest/bkit-harvest.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`.
- `.bkit/templates/slop-scan.config.json`: `ignores` gains `docs/plans/**/spike/**`.
- `slop-scan.config.json`: `ignores` gains `docs/plans/**/spike/**`.
- `.bkit/core/engine/install/modules/core.ts`: `SHIPPED_AWAKE_HASHES` gains the entry `"4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8"`, the text of releases 6.3.0 and 6.4.0.
- `dist/install/modules/core.js`: rebuilt by `pnpm build` from that change, with the same entry.
- `.bkit/core/engine/install/modules/core.integration.test.ts`: one new test, `replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, once`. No existing test changes.
- `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt`: new, byte for byte `.bkit/templates/scripts/ci/bkit-test-awake.mjs` of tag `v6.4.0`.
- `docs/migrations.md`: in the row `Machine-lock copies without the hold limit`, the versions `6.1.0-6.2.x` become `6.1.0-6.4.x`.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Open Questions & Assumptions

From the issue:

- **Sensitive files:** these scripts and settings are gates, so the owner approves the exact edits before they are made. Task 2 changes which checks run.

Found while planning:

- **Assumption:** whatever imports one of these scripts has an existing file or no path in `process.argv[1]`. [check this first] With any other value, such as a plain argument after `node -e`, `fs.realpathSync` throws `ENOENT`, so the import fails instead of skipping the main part.
- **Assumption:** a file path in the Vitest report can be matched to the test name Git lists. A path that does not match only makes that file run twice.
- **Q1 — Compare real paths on one side or both:** decided by the owner on 1 January 2027, ["Q102 A"](https://github.com/cbartens/bkit/issues/1400#issuecomment-8269979247): both sides. Each of the 17 start checks also resolves the script's own path, `fs.realpathSync(fileURLToPath(import.meta.url))`, as `scripts/gate/bkit-text-ceiling.mjs` does. With `--preserve-symlinks-main`, Node keeps the link path as the script's own path, so resolving only the called path would skip the main part with exit 0.
- **Q2 — The hash of the replaced wrapper:** decided by the owner on 1 January 2027, ["Q103 A"](https://github.com/cbartens/bkit/issues/1400#issuecomment-8269979247): add it. TASK 1 makes today's text of `bkit-test-awake.mjs` (releases 6.3.0 and 6.4.0) an older one, and `SHIPPED_AWAKE_HASHES` must hold it for `bkit upgrade` to replace an unedited copy. This extends a migration and rewrites 0 files in this repository.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

## Alternative Approaches & Recommendations

- **Smallest approach:** correct only the start check. It leaves out the `named` filter and the spike pattern, and gives up the success criteria on double test runs and spike code. Not taken: the owner chose all three with "Q57 A" (`Decision order` step 4, goal "Quality code out").
  - Suggestion, "Smallest fix", word for word: "Task 1 alone removes the false pass. Tasks 2 and 3 touch the same files and settings."
  - Suggestion, "How it was found", word for word: "The December 2026 friction audit. The false pass was reproduced with a two-line copy of the start check. The other two come from recorded runs and reading the code."
- **Reading the JUnit report to learn what `related` ran:** not recommended. The template gate writes one only when `BKIT_TEST_REPORT_DIR` is set, and the engine's parser is not available to a copied script. Vitest's built-in JSON reporter lists each file with its status (step 6).
- **One shared start-check helper:** rejected. Each template is copied on its own, and the approval allows only the line change (`Scope discipline`).

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes | `docs/architecture.md` § File placement | covered | None |
| Technology | `docs/technology.md` | yes | `docs/technology.md` § Conventions | covered | None |
| Security | `docs/security.md` | yes | `docs/security.md` § Shell Injection | partial | Nothing on start checks. The issue and the owner's answers are the evidence. No task passes input to a shell |
| Testing | `docs/testing.md` | yes | `docs/testing.md` § Where tests live, § Test first, § Local test sleep prevention, § Runner configuration | partial | TASK 2 rewrites the `Changed files` bullet of § Runner configuration |
| Data schema | `docs/data-schema.md` | no: no database | none | none | None |
| Design | `docs/design.md` | no: no UI | none | none | None |
| Observability | `docs/observability.md` | no: no log names change | none | none | None |
| Deployments | `docs/deployments.md` | no: CI and release are unchanged | none | none | None |
| Setup | `docs/setup.md` | no: no command changes | none | none | None |
| Noise | `docs/noise.md` | no: no signal is lowered | none | none | None |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Start a script's main part through a symlinked folder | `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` and the 16 other start-check files under `Sensitive-file changes` | `git grep -n "process\.argv\[1\]" -- '*.mjs' '*.js' '*.cjs' '*.ts' ':!dist'` | `scripts/gate/bkit-text-ceiling.mjs` already resolves both paths | EXTEND | Each start check takes the same two calls |
| Prove a script runs through a symlinked folder | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` | `ls .bkit/core/engine/audits/templates/`; `grep -n` of the file's tests | The file already runs every shipped `.test.mjs` as its own process | EXTEND | Add tests in a block of their own |
| Know which test files `related` ran | `scripts/gate/bkit-gate-changed.mjs` and `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` | `grep -n "related\|named"` on both gates; `git grep -n "testResults\|parseJunit"`; `class JsonReporter` in the installed Vitest; `grep -niE "gate-changed\|spike\|realpath" docs/capabilities.md` (no owner) | Vitest's built-in JSON reporter; `parseJunit` in the engine, which a copied script cannot import | EXTEND | Both gates ask `related` for the JSON report and filter `named` by it |
| Keep spike code out of the slop check | `.bkit/templates/slop-scan.config.json` and `slop-scan.config.json` | `cat` of both files; `grep -n "slop\|knip\|dead-code" .bkit/core/.bkit/templates.md` | The `ignores` list of each file | EXTEND | One pattern in each |
| Replace an unedited older wrapper on upgrade | `.bkit/core/engine/install/modules/core.ts` | `grep -n "SHIPPED_AWAKE_HASHES" -A22` of the file; `grep -n "machine-lock/"` of `core.integration.test.ts` | `migrateHoldSupervisor` replaces each copy whose hash is in `SHIPPED_AWAKE_HASHES` | EXTEND | One more entry in the list |
| Hold the 6.4.0 wrapper text for the upgrade test | `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt` | `ls tests/fixtures/machine-lock/`; `sha256sum` of the wrapper template at each tag from `v6.1.0` to `v6.4.0` | `bkit-test-awake-6.1.1.mjs` holds another text | NEW | The test needs the exact bytes of that release |

## Architecture & Component Changes

**Ledger rows:** None

### Gate scripts

#### [MODIFY] `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`

- **Existence Check:** the file exists, as do `scripts/gate/bkit-gate-changed.mjs` and the other start-check files.
- Start check (all 17 files) and, in the two gates, the `named` filter.

### Settings and guide

#### [MODIFY] `.bkit/templates/slop-scan.config.json`

- **Existence Check:** the file exists, as does `slop-scan.config.json`.
- One `ignores` pattern, and one line in `.bkit/core/.bkit/templates.md`.

### Upgrade

#### [MODIFY] `.bkit/core/engine/install/modules/core.ts`

- **Existence Check:** the file exists, as do `core.integration.test.ts`, `docs/migrations.md` and `dist/install/modules/core.js`.
- One entry in `SHIPPED_AWAKE_HASHES`.

#### [NEW] `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt`

- **Existence Check:** the folder holds only the 6.1.1 text of this wrapper.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Shipped gate scripts and settings

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Compare real paths in every start check
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs`: start check, exactly as listed under `Sensitive-file changes`
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-check-capstone.mjs`: the same, with its import swap
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs`: the same
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: the same
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: the same, with its imports
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-unit-budget.mjs`: the same, with its imports
  - **UPDATE:** `.bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs`: the same, with its import, keeping `?? ""`
  - **UPDATE:** `.bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs`: the same
  - **UPDATE:** `scripts/ci/bkit-check-capstone.mjs`: the same bytes as its template
  - **UPDATE:** `scripts/ci/bkit-check-dependency-audit.mjs`: the same bytes as its template
  - **UPDATE:** `scripts/ci/bkit-test-awake.mjs`: the same bytes as its template
  - **UPDATE:** `scripts/ci/bkit-test-file.mjs`: start check
  - **UPDATE:** `scripts/ci/bkit-test-powers.mjs`: start check
  - **UPDATE:** `scripts/ci/lanes/bkit-resolve-push-base.mjs`: the same bytes as its template
  - **UPDATE:** `scripts/cleanup/bkit-tmp-prune.mjs`: the same bytes as its template
  - **UPDATE:** `scripts/gate/bkit-gate-changed.mjs`: start check
  - **UPDATE:** `scripts/harvest/bkit-harvest.mjs`: start check
  - **UPDATE:** `.bkit/core/engine/audits/templates/ci-scripts.test.ts`: the three tests below, in a block of their own
  - **READ:** `scripts/gate/bkit-text-ceiling.mjs`: its start check already resolves both paths
  - **READ:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: which own copies must match their template byte for byte
  - **DONE WHEN:** `git grep -nE 'path\.resolve\(process\.argv\[1\]\)|pathToFileURL\(process\.argv\[1\]' -- .bkit/templates/scripts scripts` prints nothing, so no template or own copy compares an unresolved `process.argv[1]`; each of the 17 start checks also resolves the script's own path, exactly as listed; no start check catches a failure of `fs.realpathSync`; the symlink tests call each script by full and by relative path, and each of the 17 also by full path with `--preserve-symlinks-main`, from a scratch folder so no script acts on this checkout (`bkit-harvest.mjs` under `tsx`); importing a script still runs no main part; `dogfood-templates.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every template script with a start check runs through a symlinked folder` fails on a script that exits 0 without output, in a normal start or with `--preserve-symlinks-main`
    - `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every bkit-own script with a start check runs through a symlinked folder` fails on a script that exits 0 without output, in a normal start or with `--preserve-symlinks-main`
    - `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `a start check that cannot resolve its path does not pass` fails on a script that runs or ends without the resolve error when `fs.realpathSync` throws for its called path

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Run each test file once in the changed-files gate
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: `related` writes a Vitest JSON report to a fresh temporary path, and `named` leaves out the files it shows as passed, only when `related` exited 0
  - **UPDATE:** `scripts/gate/bkit-gate-changed.mjs`: the same
  - **UPDATE:** `scripts/gate/bkit-gate-changed.test.mjs`: the three tests below, as new `test()` blocks
  - **UPDATE:** `docs/testing.md`: the `Changed files` bullet says `named` leaves out what a passing `related` run reported
  - **READ:** `runnerCommand` in `scripts/ci/bkit-test-file.mjs`: how the `named` batch starts Vitest
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a test that imports and names a changed file runs once; a failed `related` run, or a missing, empty, truncated or partial report, leaves every unreported file in `named`; no Vitest run starts with an empty file list; `node` and `bats` files are never left out; the `related` run keeps every reporter it has today (a `--reporter` argument replaces the configured ones, so the console and JUnit reporters are named too); the report is removed afterwards
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `a test reported by related is left out of named` fails on the second run of a test that imports and names a changed file, with the installed Vitest in a scratch repository
    - `scripts/gate/bkit-gate-changed.test.mjs` `the gate leaves out only what a passing related run reported` fails on a reported file running again in `named`; it also holds that an unreported file, a failed run and a missing, empty or truncated report keep their files in `named`
    - `scripts/gate/bkit-gate-changed.test.mjs` `the template gate leaves out only what a passing related run reported` fails on a reported file running again in `named`; it holds the same cases for the template copy

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Keep spike code out of the slop and dead-code checks
  - **UPDATE:** `.bkit/templates/slop-scan.config.json`: ignore `docs/plans/**/spike/**`
  - **UPDATE:** `slop-scan.config.json`: the same
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: say to add the same folder to the dead-code tool's ignore list
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: the test below, in a block of its own
  - **READ:** `.bkit/authoring.md`: the sections its `Which Sections Apply` table lists for `.bkit/*.md`
  - **DONE WHEN:** probe code in a spike folder raises no slop finding; `pnpm tsx .bkit/core/engine/cli.ts upgrade` has re-rendered the installed guide and `pnpm bkit check` reports no drift; `pnpm bkit:lint:prose` and `dogfood-templates.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `slop settings ignore the spike folder` fails on the missing pattern

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Let the upgrade replace the older wrapper
  - **UPDATE:** `.bkit/core/engine/install/modules/core.ts`: the `SHIPPED_AWAKE_HASHES` entry, exactly as listed under `Sensitive-file changes`
  - **CREATE:** `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt`: byte for byte `git show v6.4.0:.bkit/templates/scripts/ci/bkit-test-awake.mjs`
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: the test below, beside the 6.1.1 one; it reads the fixture inside the test, so a missing file fails only this test
  - **UPDATE:** `docs/migrations.md`: the versions of the row `Machine-lock copies without the hold limit`, as listed
  - **UPDATE:** `dist/install/modules/core.js`: rebuilt by `pnpm build`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the SHA-256 of the fixture is the new entry; an unedited copy of that text becomes the current template, and an edited copy stays as it is; `pnpm build` leaves no further change in `dist/`
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, once` fails on the older wrapper staying in place

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** A project's own Vitest reporter refuses a run, and the copied changed-files gate now passes it, because `related` drops that reporter and `named` then leaves the file out
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs:579` · **Round:** 1
  - **DONE WHEN:** without `BKIT_TEST_REPORT_DIR`, the template's `related` run also runs the reporters the project's Vitest config sets, so a reporter that fails the run fails the gate; one comment line at the reporter list for `BKIT_TEST_REPORT_DIR` says that a repo whose own Vitest config names other reporters must name them there too, because `--reporter` replaces them; the way to do it is TASK 7, as the owner decided (`docs/decisions.jsonl`, key `1400-shipped-gate-skips-nothing-without-a-report-folder`)
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: the `related` reporters, and the comment line
  - **UPDATE:** `scripts/gate/bkit-gate-changed.test.mjs`: the test below, as a new `test()` block
  - **READ:** `reportingGate` in `scripts/gate/bkit-gate-changed.test.mjs`: its scratch repository holds no `vitest` package today
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `the template gate keeps the reporters the project configures` fails on the template gate exiting 0, with the installed Vitest in a scratch repository whose configured reporter sets exit code 1 for a file that ran no test

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [ ] **TASK 6:** The changed-files gate leaves a test file out after one Vitest project passed it, so a failure of the same file in another project is never seen
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-gate-changed.mjs:748` · **Round:** 1
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: leave a file out only when `related` reported it as passed in every project that includes it
  - **UPDATE:** `scripts/gate/bkit-gate-changed.mjs`: the same; the `named` line of its header names the exception
  - **UPDATE:** `scripts/gate/bkit-gate-changed.test.mjs`: the two tests below, as new `test()` blocks; the fake tool of `reportingGate` also answers `list`, with no existing assertion changed
  - **UPDATE:** `docs/testing.md`: the `Changed files` bullet says that every project must have passed the file
  - **DEPENDS ON:** 5
  - **DONE WHEN:** in both gates, `named` leaves a file out only when the `related` report holds at least as many passed entries for it as `vitest list --filesOnly {files} --json` prints, the list prints at least one, and the report holds no entry for it that is not passed; `--json` is the last argument, because Vitest reads a path after it as an output file; the list is called only when a file could be left out; when the call fails or prints something unreadable, nothing is left out and one line says so; neither script reads the Vitest config for the word `projects`
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `both gates run a file again that one of its projects has not run` fails on a gate exiting 0, with the installed Vitest and two projects `a` and `b` that both include `two.test.ts`, which names `impl.a.js`, is related to it only in `a`, passes in `a` and fails in `b`
    - `scripts/gate/bkit-gate-changed.test.mjs` `both gates leave a file out only when every project passed it` fails on a file left out with fewer passed entries than the list prints, with an entry that is not passed, or after a list that failed, was unreadable or was empty; it also holds that a file with a passed entry for every project is left out, and that no list is called without a file to leave out

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Without a report folder, the shipped changed-files gate names no reporter and leaves no test file out
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: without `BKIT_TEST_REPORT_DIR`, `related` runs without any `--reporter` and without the JSON report, and `named` runs every file; `READ_REPORTERS`, `configuredReporterArgs` and everything only they need go
  - **UPDATE:** `scripts/gate/bkit-gate-changed.mjs`: only the spacing of the `lint` line in its header; its several-projects check stays as it is
  - **UPDATE:** `scripts/gate/bkit-gate-changed.test.mjs`: the two tests below; the cases that expect the template gate to leave a file out get a report folder, and one new assertion in each shows that the template gate without one runs every file and calls no list; no other assertion gets looser, and `the template gate keeps the reporters the project configures` stays as it is
  - **UPDATE:** `docs/testing.md`: where it describes the shipped gate
  - **UPDATE:** `docs/knowledge.jsonl`: the row `vitest-reporter-flag-replaces-config-and-list-json-takes-an-output-path`, where it describes the shipped gate
  - **READ:** `docs/decisions.jsonl`: key `1400-shipped-gate-skips-nothing-without-a-report-folder`, the owner's decision, and the reason the expectation of the two tests changes
  - **DEPENDS ON:** 5, 6
  - **DONE WHEN:** without `BKIT_TEST_REPORT_DIR`, the template gate calls `vitest related` with no `--reporter` and no `--outputFile` argument, calls no `vitest list`, and `named` runs every file it finds; with it, the JUnit reporters, the JSON report and the check that every project passed the file stay as TASK 6 made them; the template holds no code that reads the Vitest config; the comments and the header say what the code does
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `the template gate leaves out only what a passing related run reported` fails on the template gate leaving a file out, or naming a reporter, without a report folder; its other cases run with a report folder
    - `scripts/gate/bkit-gate-changed.test.mjs` `both gates leave a file out only when every project passed it` fails on the template gate calling the list, or leaving a file out, without a report folder; the cases of its template half run with a report folder

<!-- bkit:task 7 end -->
<!-- bkit:group 2 end -->
