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

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The script is imported by a test or another script | The main part does not run, as today |
| The `related` run fails or reports no file list | `named` runs every file it found, as today |
| The `related` report is missing, empty or incomplete | Every file the report does not show as passed runs in `named` |
| `related` passes for only some of the files `named` found | The files it did not report run in `named` |
| The start check cannot resolve its path (the file was removed while it ran) | The script ends with an error, not exit 0 |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Each template script with a start check runs its main part through a symlinked folder | Unit | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` | 1 |
| Each of bkit's own scripts with a start check runs its main part through a symlinked folder | Unit | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` | 1 |
| A start check that cannot resolve its path ends with an error | Unit | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` | 1 |
| A test that both imports and names a changed file runs once, with the installed Vitest | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 2 |
| Only a file that a passing `related` run reported is left out of `named`, in both gates | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 2 |
| The shipped slop settings ignore the spike folder | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 3 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Edge Cases and Derived Test Matrix above. They correctly describe what "done" looks like.

## Out of Scope

From the session prompt of this build:

- "Every other place that already compares real paths stays as it is, and so do `tests/experiments/` and `tests/fixtures/`."

From the owner's answer "Q57 A":

- "Your decision to move that code to `tmp/bkit/` is built later with [#1382 — Keep run logs out of Git; save what resume, stats and harvest need](https://github.com/cbartens/bkit/issues/1382). Until then it still lies in this folder."

## Breaking Changes & Naming Review

No database, route or API contract changes, and no new file or name.

**Behaviour that reaches projects**, when they copy the templates again (`bkit upgrade` does not rewrite these copies):

- A gate called through a symlinked folder now runs, so it can fail where it passed without running.
- The changed-files gate no longer runs a test twice.
- The slop check no longer reads spike folders.

The owner approved these edits on 30 December 2026: ["Q57 A"](https://github.com/cbartens/bkit/issues/1400#issuecomment-8213239547) and, for `scripts/ci/bkit-test-powers.mjs`, ["Q73 A"](https://github.com/cbartens/bkit/issues/1400#issuecomment-8220365047). The list below is the session prompt's complete list.

**Sensitive-file changes:**

- `.bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs`: in the start check, `path.resolve(process.argv[1])` becomes `fs.realpathSync(process.argv[1])`.
- `.bkit/templates/scripts/ci/bkit-check-capstone.mjs`: in the start check, `path.resolve(process.argv[1])` becomes `fs.realpathSync(process.argv[1])`; `import path from "node:path"`, used nowhere else, becomes `import fs from "node:fs"`.
- `.bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs`: in the start check, `path.resolve(process.argv[1])` becomes `fs.realpathSync(process.argv[1])`.
- `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: in the start check, `path.resolve(process.argv[1])` becomes `fs.realpathSync(process.argv[1])`. A test file that a passing `related` run has reported is left out of `named`; if `related` fails or reports no file list, `named` runs everything, as today.
- `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: in the start check, `pathToFileURL(process.argv[1])` becomes `pathToFileURL(realpathSync(process.argv[1]))`; `realpathSync` joins the existing `node:fs` import.
- `.bkit/templates/scripts/ci/bkit-unit-budget.mjs`: in the start check, `pathToFileURL(process.argv[1])` becomes `pathToFileURL(fs.realpathSync(process.argv[1]))`; `import fs from "node:fs"` is added.
- `.bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs`: in the start check, `pathToFileURL(process.argv[1] ?? "")` becomes `pathToFileURL(fs.realpathSync(process.argv[1] ?? ""))`.
- `.bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs`: in the start check, `path.resolve(process.argv[1])` becomes `fs.realpathSync(process.argv[1])`.
- `scripts/ci/bkit-check-capstone.mjs`: the same bytes as its template.
- `scripts/ci/bkit-check-dependency-audit.mjs`: the same bytes as its template.
- `scripts/ci/bkit-test-awake.mjs`: the same bytes as its template.
- `scripts/ci/bkit-test-file.mjs`: in the start check, `path.resolve(process.argv[1])` becomes `fs.realpathSync(process.argv[1])`.
- `scripts/ci/bkit-test-powers.mjs`: in the start check (line 49), `path.resolve(process.argv[1])` becomes `fs.realpathSync(process.argv[1])`.
- `scripts/ci/lanes/bkit-resolve-push-base.mjs`: the same bytes as its template.
- `scripts/cleanup/bkit-tmp-prune.mjs`: the same bytes as its template.
- `scripts/gate/bkit-gate-changed.mjs`: in the start check, `path.resolve(process.argv[1])` becomes `fs.realpathSync(process.argv[1])`. A test file that a passing `related` run has reported is left out of `named`; if `related` fails or reports no file list, `named` runs everything, as today.
- `scripts/harvest/bkit-harvest.mjs`: in the start check, `path.resolve(process.argv[1])` becomes `fs.realpathSync(process.argv[1])`.
- `.bkit/templates/slop-scan.config.json`: `ignores` gains `docs/plans/**/spike/**`.
- `slop-scan.config.json`: `ignores` gains `docs/plans/**/spike/**`.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Open Questions & Assumptions

From the issue:

- **Sensitive files:** these scripts and settings are gates, so the owner approves the exact edits before they are made. Task 2 changes which checks run.

Found while planning:

- **Assumption:** nobody starts these scripts with `--preserve-symlinks-main` (or `NODE_PRESERVE_SYMLINKS_MAIN=1`). [check this first] Under that flag Node keeps the link path as the script's own path. A call through a symlinked folder then runs the main part today and would skip it with exit 0 after the approved line. A run on Node 24.22.2 showed both results. See Q1.
- **Assumption:** whatever imports one of these scripts has an existing file or no path in `process.argv[1]`. [check this first] With any other value, such as a plain argument after `node -e`, `fs.realpathSync` throws `ENOENT`, so the import fails instead of skipping the main part.
- **Assumption:** a file path in the Vitest report can be matched to the test name Git lists. A path that does not match only makes that file run twice.
- **Q1 — Compare real paths on one side or both:** the approved line resolves only the called path → the owner decides, through the manager, before the plan is approved.
  - A) The approved line, as listed above — fixes the fault in a normal start, and leaves the flag case above as a new silent pass.
  - B) Also resolve the script's own path, `fs.realpathSync(fileURLToPath(import.meta.url))`, in the 17 start checks — holds with and without the flag, as `scripts/gate/bkit-text-ceiling.mjs` does. It changes more than "Q57 A" lists, so `Sensitive-file changes` must say so before approval.
  - Recommended: B) — a gate must never check less than today.
  - Default if unanswered: the plan assumes A.
- **Q2 — The hash of the replaced wrapper:** `SHIPPED_AWAKE_HASHES` in `.bkit/core/engine/install/modules/core.ts` holds every older template text of `bkit-test-awake.mjs`. Task 1 makes today's text (releases 6.3.0 and 6.4.0, `4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8`) an older one → the owner decides, through the manager, before the plan is approved.
  - A) Leave `core.ts` unchanged — `bkit upgrade` does not replace an unedited copy of that text, so it keeps the fault until the project copies the template again.
  - B) Add that hash to the list, with its upgrade test, a fixture under `tests/fixtures/machine-lock/`, `docs/migrations.md` and the rebuilt `dist/` — files outside the approved list, and an extended migration (`.agents/rules.md`, `bkit migrations`). It rewrites 0 files in this repository.
  - Recommended: B) — the upgrade that already keeps unedited copies of this wrapper current would then carry the fix.
  - Default if unanswered: the plan assumes A.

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
| Security | `docs/security.md` | yes | `docs/security.md` § Shell Injection | partial | Nothing on start checks. The issue and the two owner answers are the evidence. No task passes input to a shell |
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
| Start a script's main part through a symlinked folder | `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` and the 16 other start-check files under `Sensitive-file changes` | `git grep -n "process\.argv\[1\]" -- '*.mjs' '*.js' '*.cjs' '*.ts' ':!dist'` | `.bkit/templates/scripts/secrets/bkit-secrets.mjs` already resolves the called path | EXTEND | Each start check takes the same call |
| Prove a script runs through a symlinked folder | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` | `ls .bkit/core/engine/audits/templates/`; `grep -n` of the file's tests | The file already runs every shipped `.test.mjs` as its own process | EXTEND | Add tests in a block of their own |
| Know which test files `related` ran | `scripts/gate/bkit-gate-changed.mjs` and `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` | `grep -n "related\|named"` on both gates; `git grep -n "testResults\|parseJunit"`; `class JsonReporter` in the installed Vitest; `grep -niE "gate-changed\|spike\|realpath" docs/capabilities.md` (no owner) | Vitest's built-in JSON reporter; `parseJunit` in the engine, which a copied script cannot import | EXTEND | Both gates ask `related` for the JSON report and filter `named` by it |
| Keep spike code out of the slop check | `.bkit/templates/slop-scan.config.json` and `slop-scan.config.json` | `cat` of both files; `grep -n "slop\|knip\|dead-code" .bkit/core/.bkit/templates.md` | The `ignores` list of each file | EXTEND | One pattern in each |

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

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Shipped gate scripts and settings

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Compare real paths in every start check
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs`: start check, exactly as listed under `Sensitive-file changes`
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-check-capstone.mjs`: the same, with its import swap
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs`: the same
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: the same
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: the same, with its import
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-unit-budget.mjs`: the same, with its import
  - **UPDATE:** `.bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs`: the same, keeping `?? ""`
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
  - **READ:** `.bkit/templates/scripts/secrets/bkit-secrets.mjs`: its start check already does this
  - **READ:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: which own copies must match their template byte for byte
  - **DONE WHEN:** `git grep -nE 'path\.resolve\(process\.argv\[1\]\)|pathToFileURL\(process\.argv\[1\]' -- .bkit/templates/scripts scripts` prints nothing, so no template or own copy compares an unresolved `process.argv[1]`; no start check catches a failure of `fs.realpathSync`; the symlink tests call each script by full and by relative path, from a scratch folder so no script acts on this checkout (`bkit-harvest.mjs` under `tsx`); importing a script still runs no main part; `dogfood-templates.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every template script with a start check runs through a symlinked folder` fails on a script that exits 0 without output
    - `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every bkit-own script with a start check runs through a symlinked folder` fails on a script that exits 0 without output
    - `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `a start check that cannot resolve its path does not pass` fails on a script that runs or ends without the resolve error when `fs.realpathSync` throws for its called path

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Run each test file once in the changed-files gate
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

- [ ] **TASK 3:** Keep spike code out of the slop and dead-code checks
  - **UPDATE:** `.bkit/templates/slop-scan.config.json`: ignore `docs/plans/**/spike/**`
  - **UPDATE:** `slop-scan.config.json`: the same
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: say to add the same folder to the dead-code tool's ignore list
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: the test below, in a block of its own
  - **READ:** `.bkit/authoring.md`: the sections its `Which Sections Apply` table lists for `.bkit/*.md`
  - **DONE WHEN:** probe code in a spike folder raises no slop finding; `pnpm tsx .bkit/core/engine/cli.ts upgrade` has re-rendered the installed guide and `pnpm bkit check` reports no drift; `pnpm bkit:lint:prose` and `dogfood-templates.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `slop settings ignore the spike folder` fails on the missing pattern

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->
