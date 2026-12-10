# Local Build Quality Base Implementation Plan

## Context & Goals

Gates started inside a workflow run use its recorded start commit as the default slop comparison base when that commit is a valid ancestor of HEAD. This removes the need to supply a local build's starting commit manually while preserving explicit overrides and existing fallbacks.

The three issue tasks fit one group. The `bkit.workflows.tasks` caps supplied for this run are 5 tasks and 25 `TEST FIRST` tests per group, and 10 tests across at most 3 files per task.

## Narrative

A feature started from local `dev` inherits work that has yet to reach `origin/dev`. With no explicit base, the build's `bkit ci slop` quality check compares the feature against the older remote merge base. Unrelated changes already present when the worker started enter its comparison. A manager has to supply the feature's starting commit to each build.

In the reproduction, `origin/dev` remains at A, local `dev` advances to B, and a feature starts at B and advances to C. Both gate runners will supply B through `SLOP_BASE_REF`, so the comparison is B to C. Advancing local `dev` again without merging it into the feature does not move this recorded base.

`activeRunStart(file, workflow)` already reads the latest matching `workflow-started` row. Its `parentSha` records the run's start. The two gate runners already pass extra environment entries to `runGateUnderLock`; extending those entries preserves the scanner's existing base resolution. Current `tests run` code uses invocation-private execution logs and reports before publishing sealed evidence, and its full-gate path wraps `runGate` with `runWithReceipt`. Keep those paths intact.

## Success Criteria

- A gate that `bkit tests run --file` starts inside a workflow run gets `SLOP_BASE_REF` set to that run's start commit, so `bkit ci slop` compares B to C in the reproduction, not A to C.
- A gate that `bkit tests changed` starts inside an active run gets the same `SLOP_BASE_REF`.
- `--base` (or the bare argument) still wins over `$SLOP_BASE_REF`, and a `$SLOP_BASE_REF` already set in the environment (a manager's value, or the `dev` pre-push export at `.husky/pre-push:390`) still wins over the run's start commit.
- A finding the feature itself adds still fails the gate against the run's start commit.
- With no active run, a start commit that is not an ancestor of HEAD, or a start row with no `parentSha`, the gate's environment is as today.
- CI (`pnpm bkit:slop:delta "$BASE_SHA"`, `.github/workflows/bkit-ci.yml:493`) and the `.husky/pre-push` gate (`bkit ci push-gate`) are unchanged, because neither runs through `bkit tests run` or `bkit tests changed`.
- `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/templates.md`, their `.bkit/` mirrors and `docs/testing.md` describe the new base.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `origin/dev` at A, local `dev` and the run start at B, feature at C | `SLOP_BASE_REF` is B; the comparison is B to C. |
| Local `dev` advances again after the run started, without being merged into the feature | Still B; the feature's own change is still checked. |
| `$SLOP_BASE_REF` set before the call | Kept as set. |
| The gate script passes `--base` | `--base` wins, as now. |
| `bkit tests run` without `--file` | Not set; today's order. |
| `bkit tests changed` with no active run | Not set; today's order. |
| The run's start commit is not an ancestor of HEAD (the branch was rebased) | Not set; today's order. |
| The start row has no `parentSha`, or it is empty | Not set; today's order. |
| The feature merges a newer `dev` or `origin/dev` after the run started | The run start is still an ancestor, so the merged commits count as the feature's own. |
| A full gate run that leaves a push receipt (`runWithReceipt`) | The receipt is written as now. |
| A debug run's `bkit tests run --file ... --workflow=debug` | Gets its own run's start commit, by the same rule. |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins | Unit, real Git and gate subprocess | `.bkit/core/engine/commands/workflow/tests.test.ts` | 1 |
| a run start that is not an ancestor of HEAD, a start row with no parentSha, or a call without --file leaves SLOP_BASE_REF unset | Unit, real Git and gate subprocess | `.bkit/core/engine/commands/workflow/tests.test.ts` | 1 |
| tests changed passes the active run's start commit to the gate as SLOP_BASE_REF | Unit, real Git and gate subprocess | `.bkit/core/engine/commands/workflow/tests-changed.test.ts` | 2 |
| against a run's start commit, a finding inherited from local dev is not reported and the feature's own finding fails the gate | Unit + real `slop-scan` | `.bkit/core/engine/commands/ci/ci.test.ts` | 1 |
| reads $SLOP_BASE_REF when --base is not given, and --base wins over it | Unit | `.bkit/core/engine/commands/ci/ci.test.ts` | 1 |
| a local build excludes inherited findings against stale origin/dev and still rejects a feature finding | Integration, real Git, gate subprocess and `slop-scan` in existing quality-check fixtures | `.bkit/core/engine/commands/ci/ci.test.ts` | 1 |
| a genuinely new finding fails the gate | Unit + real `slop-scan` | `.bkit/core/engine/commands/ci/ci.test.ts` | 1 |
| run-start gates reject an uncommitted feature finding while HEAD still equals the start | Unit | `.bkit/core/engine/commands/ci/ci.test.ts` | 4 |
| closed workflow runs do not supply a slop base to the full gate | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 5 |
| a newer debug run prevents a completed build from supplying its slop base | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 5 |
| a feature without an active run does not inherit the sole foreign run slop base | Unit | `.bkit/core/engine/commands/workflow/tests-changed.test.ts` | 6 |

The fallback guard, explicit-base guard and explicit-run-start scanner guard requested by the issue already pass with the old behavior. Land and run them with their owning task, without presenting them as failing-first evidence. The new ordinary quality-check regression exercises the default gate environment without a supplied base and provides failing-first evidence at the real scanner boundary.

## Out of Scope

- The pre-push base for a feature branch push, which [#653 — Feature: Pre-push slop scan uses the same base as CI](https://github.com/cbartens/bkit/issues/653) settled for `dev` pushes.
- Branch and publishing behaviour for local builds, in [#936 — Publish mode and local start base](https://github.com/cbartens/bkit/issues/936) (v6.5). This fix works with today's manually managed builds.

This build changes no CI workflow or unrelated documentation. It preserves hook, receipt, lock, sealed-evidence and existing fallback contracts.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes — CLI-to-gate environment boundary and generated output | `docs/architecture.md` § Containers, Package boundaries, File placement | Covered | None. Extend existing engine modules and rebuild their output. |
| Technology | `docs/technology.md` | Yes — existing TypeScript, Node, pnpm and Vitest tooling | `docs/technology.md` § Stack, Build & Output, Conventions | Covered | None. Add no dependency or framework. |
| Security | `docs/security.md` | Yes — status-derived Git argument and inherited environment | `docs/security.md` § Trust boundaries, Input validation, Public repo content, Shell Injection | Covered | Use existing argv-based Git helpers and validate the non-empty string through the real ancestor check. Keep private identifiers out of tracked artifacts. |
| Testing | `docs/testing.md` | Yes — default-base regression, scanner boundary and environment isolation | `docs/testing.md` § Stack, Where tests live, Test data, Which tier does a behaviour need?, Tests lock; test-file rows for workflow tests and CI | Covered | Update the existing environment bullet and three test-file rows in task 3. Use real Git and scanner fixtures for the affected boundary. |
| Data schema | `docs/data-schema.md` | Yes — reads existing workflow status; no schema change | `docs/data-schema.md` § Overview, Checkout records; `counters.ts` `activeRunStart` | Partial | The project table does not enumerate `parentSha`; the existing reader and supplied issue establish its shape. Read only, with no migration or schema edit. |
| Observability | `docs/observability.md` | Yes — one informational base diagnostic in each runner | `docs/observability.md` § Signal pipeline, Signals, Correlation | Covered | None. Keep existing command-result and sealed-evidence fields unchanged. |
| Deployments | `docs/deployments.md` | Yes — preserve local versus CI separation | `docs/deployments.md` § Environments, Release path; `ci.ts` `resolveBaseRef` and `slop` | Covered | None. No CI workflow or release changes. |
| Design | `docs/design.md` | No — no UI or design-system change | None | Not applicable | No action. |
| Setup and noise | `docs/setup.md`, `docs/noise.md` | No — no setup or intentional signal downgrade | None | Not applicable | No action. |

The index `.agents/docs.md`, `docs/areas.md` § Primary workflows and Delivery and ownership, and the workflow-module map in `docs/capabilities.md` were consulted. Existing source and test fixtures confirm the capabilities below.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Resolve and validate a run-start slop environment | `.bkit/core/engine/commands/workflow/tests-changed.ts` | `rg -l --glob '*.ts' 'runGateUnderLock\|activeRunStart\|resolveBaseRef\|slop-scan'` in workflow and CI commands; capped symbol matches and source reads; `docs/capabilities.md` workflow map; Node `process.env` and existing argv-based `runGit` practice | `activeRunStart` in `counters.ts`, `runGit` imported by `tests-changed.ts`, `logEnv` in `junit.ts` | EXTEND | Add the issue's shared helper in the existing gate-runner module. Existing Git and environment primitives supply the framework-level operations. |
| Pass the default base through the full gate runner | `.bkit/core/engine/commands/workflow/tests.ts` | Capped `runGateUnderLock`, `activeRunStart`, `runWithReceipt` matches and current `runGate` body; `docs/architecture.md` package boundaries | The existing `runGate` closure and environment argument | EXTEND | Spread the helper result into the existing environment; preserve private execution outputs, receipt flow and emitted fields. |
| Pass the default base through the changed-file gate runner | `.bkit/core/engine/commands/workflow/tests-changed.ts` | Capped `testsChangedVerb`, `stepRun`, `runGateUnderLock` matches and runner body; current default-base test suite | Existing active-run selection and environment argument | EXTEND | Reuse the shared helper without changing changed-file selection or `--base` semantics. |
| Prove full-gate environment precedence and fallback safety | `.bkit/core/engine/commands/workflow/tests.test.ts` | Read existing `checkout`, fake package-runner `beforeEach`, `run` and `readLog` fixtures; `docs/testing.md` test-file row | Existing real temporary Git and package-runner subprocess fixtures | EXTEND | Echo the received variable and add the issue's cases with fixture-scoped environment isolation. |
| Prove changed-gate propagation | `.bkit/core/engine/commands/workflow/tests-changed.test.ts` | Read `beforeEach`, `changed` and `tests changed default base`; `docs/testing.md` test-file row | Existing real Git, status-row and fake runner fixtures | EXTEND | Add the active-run case to the current suite and observe the subprocess environment. |
| Prove real stale-base exclusion and feature finding detection | `.bkit/core/engine/commands/ci/ci.test.ts` | Capped `SLOP_BASE_REF`, `real slop-scan`, `genuinely new finding` matches; read `realRepo`, scanner cases and override case; installed tool choice in `docs/technology.md` | Existing `bkit ci slop — real slop-scan` fixtures, real scanner and command helpers | EXTEND | Extend ordinary quality-check fixtures for the default gate flow and explicit-base guard. No parallel regression harness. |
| Document gate environment behavior | `.bkit/core/.bkit/workflows.md` | Read § Tests lock environment bullet and matching installed mirror | Existing gate environment bullet | EXTEND | Add the run-start default to its current home and regenerate the mirror. |
| Document scanner base precedence | `.bkit/core/.bkit/templates.md` | Read § slop-scan and matching installed mirror; capped `SLOP_BASE_REF` matches | Existing scanner-base paragraph | EXTEND | Explain the injected default without changing scanner, hook or CI precedence. |
| Document regression coverage | `docs/testing.md` | Read § Tests lock and the existing workflow/CI test-file rows | Existing environment bullet and test inventory | EXTEND | Update only the issue's environment explanation and three affected test rows. |

## Architecture & Component Changes

**Ledger rows:** None.

### Engine and verification

- [MODIFY] `.bkit/core/engine/commands/workflow/tests-changed.ts`: export the shared run-start environment helper and use it in the changed-gate environment.
- [MODIFY] `.bkit/core/engine/commands/workflow/tests.ts`: use that helper in the existing `runGate` closure.
- [MODIFY] `.bkit/core/engine/commands/workflow/tests.test.ts`, `.bkit/core/engine/commands/workflow/tests-changed.test.ts`, `.bkit/core/engine/commands/ci/ci.test.ts`: extend existing fixtures for propagation, fallbacks, precedence and real findings.
- [MODIFY] `dist/commands/workflow/tests.js`, `dist/commands/workflow/tests-changed.js`: regenerate from TypeScript during the owning implementation tasks.

### Documentation

- [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/templates.md`, `docs/testing.md`: make the issue's targeted documentation updates.
- [MODIFY] `.bkit/workflows.md`, `.bkit/templates.md`: regenerate the installed catalogs through upgrade.

## Open Questions & Assumptions

The session adopts the issue's defaults under the manager's recorded decision order: read the active run's `parentSha`, use it only while it is an ancestor of HEAD, and pass it from the two runners. A non-empty inherited `SLOP_BASE_REF` wins; an unset or empty value permits the run-start default. `--base` and the scanner's bare-argument handling retain priority. Calls without a usable run-start base retain every current fallback.

Merged commits after the run start count in its delta while the start remains an ancestor. A rebase that removes that ancestry disables injection. A full required gate continues writing its existing push receipt, and a debug run receives its own start by its supplied file and workflow. No conflict with CI, hook or receipt contracts was found during conversion. Report a concrete conflict before making an edit that would change those contracts.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Gates inside a run compare against the run's start commit

<!-- bkit:task 1 start -->

- [x] **TASK 1:** `bkit tests run` passes the run's start commit to its gate as `SLOP_BASE_REF`
  - **READ:** `docs/architecture.md`: CLI boundaries, source ownership and generated output.
  - **READ:** `docs/technology.md`: existing TypeScript, Vitest and pnpm conventions.
  - **READ:** `docs/security.md`: argv-based Git calls, input validation and public artifact privacy.
  - **READ:** `docs/testing.md`: real-boundary fixtures and environment isolation.
  - **READ:** `docs/data-schema.md`: existing status records without a shape change.
  - **READ:** `docs/observability.md`: preserve formal results and sealed gate evidence while logging the selected base.
  - **READ:** `docs/deployments.md`: preserve CI and release behavior.
  - **READ:** `activeRunStart` in `.bkit/core/engine/commands/workflow/counters.ts`: select the latest matching run-start row.
  - **READ:** `runGateUnderLock` in `.bkit/core/engine/commands/workflow/junit.ts`: existing inherited and extra environment merge.
  - **READ:** `resolveBaseRef` in `.bkit/core/engine/commands/ci/ci.ts`: preserve explicit, environment and remote/parent fallbacks.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-changed.ts`: add exported `runStartSlopEnv(top, run)`, accepting `{ file, workflow }` or undefined. Return `{ SLOP_BASE_REF: sha }` only when the inherited value is unset or empty, a run exists, `activeRunStart(run.file, run.workflow)?.parentSha` is a non-empty string and the argv-based `git merge-base --is-ancestor {sha} HEAD` succeeds in `top`; otherwise return `{}`. Import the existing `activeRunStart` reader.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: import the helper and spread `runStartSlopEnv(top, status === undefined ? undefined : { file: status, workflow })` into the existing `runGateUnderLock` environment in `runGate`. Log `slop base: {sha} — the run's start commit` once when injected. Preserve `REPORT_DIR_ENV`, execution-private outputs, sealed evidence, receipt wrapping, lock handling and command fields.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: extend the existing fake runner to print `slop-base={value}` only when set. Isolate inherited `SLOP_BASE_REF` in fixtures and restore it afterward. Add the issue's propagation/override and fallback tests using real Git ancestry; include empty values, a debug workflow, advancing local `dev` without merging, and an ancestor retained after a merge in their cases. Keep the no-file, missing/empty parent and non-ancestor guard in this task's passing suite.
  - **UPDATE:** `.bkit/core/engine/commands/ci/ci.test.ts`: extend ordinary real-scanner fixtures with the default gate regression: A is clean, `origin/dev` stays at A, B adds `EMPTY_CATCH` in `y.ts`, and a workflow begins at B. With inherited base overrides cleared and no explicit base, run the real quality check through `tests run --file`; inherited-only changes pass with base B. Add the feature's `EMPTY_CATCH` in `z.ts` at C and verify failure names `z.ts` and excludes `y.ts`. Advance local `dev` without merging and retain B. Also add the issue's explicitly supplied B scanner guard named in the matrix, and retain the existing explicit `--base` and genuinely-new-finding tests. Restore each override after its case and fix affected tests in this task.
  - **UPDATE:** `dist/commands/workflow/tests.js`: regenerate with `pnpm build` after the source change.
  - **UPDATE:** `dist/commands/workflow/tests-changed.js`: regenerate with the same build.
  - **DONE WHEN:** `pnpm vitest run .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/ci/ci.test.ts` passes, including `reads $SLOP_BASE_REF when --base is not given, and --base wins over it` and `a genuinely new finding fails the gate`; real stale-base coverage passes for inherited-only changes and rejects the feature finding, and `pnpm build` refreshes the affected dist files.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins` fails on the log holding no `slop-base=` line. A repo has A, B and C, `origin/dev` at A and a `workflow-started` row with `parentSha` B; `tests run --file ... --workflow=build` must pass B, and an inherited override A must still pass A.
    - `.bkit/core/engine/commands/ci/ci.test.ts` `a local build excludes inherited findings against stale origin/dev and still rejects a feature finding` fails on the ordinary workflow gate choosing remote A and reporting the inherited `y.ts` finding instead of passing at run start B. Real Git, the gate subprocess and installed `slop-scan` remain unmocked.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** `bkit tests changed` passes the active run's start commit to its gate as `SLOP_BASE_REF`
  - **READ:** `docs/testing.md`: existing changed-gate fixture conventions and environment isolation.
  - **READ:** `runGateUnderLock` in `.bkit/core/engine/commands/workflow/junit.ts`: preserve lock and environment behavior.
  - **UPDATE:** `testsChangedVerb` in `.bkit/core/engine/commands/workflow/tests-changed.ts`: spread `runStartSlopEnv(top, stepRun({ cwd: top }))` into its current gate environment, and log the same `slop base:` line once when injected. Preserve file selection, the existing changed-file `--base`, fallback scripts, lock outcomes and result fields.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-changed.test.ts`: extend the fake package runner to print `slop-base={value}` when set. In `tests changed default base`, use a real run-start commit and its `parentSha` to exercise `tests changed --fallback=...`. Keep inherited variables isolated, include an existing override and no-active-run case in the matrix test, restore the environment afterward and fix affected tests in this task.
  - **UPDATE:** `dist/commands/workflow/tests-changed.js`: regenerate with `pnpm build` after the source change.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `pnpm vitest run .bkit/core/engine/commands/workflow/tests-changed.test.ts` passes and `pnpm build` refreshes the affected dist output.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-changed.test.ts` `tests changed passes the active run's start commit to the gate as SLOP_BASE_REF` fails on the gate output holding no `slop-base=` line. In `tests changed default base`, a real run whose `workflow-started` row has `parentSha` set to its start commit must pass that start to `tests changed --fallback=...`.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Describe the run-start slop base in the docs
  - **READ:** `.bkit/authoring.md`: source-first catalog edits, agent-read wording and Before You Save.
  - **READ:** `docs/architecture.md`: canonical catalog sources and generated mirrors.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: extend the `bkit tests run` and `bkit tests changed` environment bullet to describe the run-start default: inherited `SLOP_BASE_REF` unset or empty, `parentSha` non-empty and an ancestor of HEAD.
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: extend the `bkit:slop:delta` base paragraph to explain the gate runners' injected run-start default, retaining explicit/bare base priority, inherited overrides and existing scanner fallbacks.
  - **UPDATE:** `.bkit/workflows.md`: regenerate from the canonical source with `pnpm tsx .bkit/core/engine/cli.ts upgrade` once after both catalog edits.
  - **UPDATE:** `.bkit/templates.md`: regenerate with that same upgrade.
  - **UPDATE:** `docs/testing.md`: update the existing environment bullet and rows for `commands/workflow/tests.test.ts`, `commands/workflow/tests-changed.test.ts` and `commands/ci/ci.test.ts` to name the new propagation, stale-base and feature-finding cases.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `bkit check` reports no mirror drift for `.bkit/workflows.md` and `.bkit/templates.md`, and the environment bullet and three test rows describe the implemented behavior.
  - **TEST FIRST:** n/a — docs and regenerated catalog mirrors only.

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Uncommitted feature findings pass when the run's start commit still equals HEAD
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-changed.ts:30` · **Round:** 1
  - **DONE WHEN:** Both gate runners check uncommitted feature changes against the recorded start even when it equals HEAD, while retaining explicit overrides, existing fallbacks and the clean no-delta behavior. This satisfies the plan's feature-finding success criterion and `docs/testing.md` § Tests lock and § Which tier does a behaviour need?. The new ancestry check accepts equality and injects HEAD; `.bkit/core/engine/commands/ci/ci.ts:301` then returns `passed: true`, `skipped: "base-is-head"` before scanning the working tree. `workflows start` records HEAD without committing. Both test verbs support calls by hand, so a call before the next commit reaches this path. The standard build and debug workflows commit setup before their downstream gates; this finding concerns the supported direct calls. The existing regression commits the feature before either gate call and misses it.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/ci/ci.test.ts` `run-start gates reject an uncommitted feature finding while HEAD still equals the start` fails because the gate reports PASS with no findings. Extend the ordinary real-scanner fixture: leave origin/dev at A, commit the inherited finding at B, record B as the run start, then add the feature finding in `z.ts` without committing. With overrides cleared, exercise `tests run --file` and `tests changed --fallback=bkit:gate:static`; each must fail on `z.ts` and exclude inherited `y.ts`. The current path skips both scans. This conclusion is from source tracing; this additional case was not executed during review.

<!-- bkit:task 4 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Rerunning a completed build injects its obsolete base even after a newer debug run owns the journal
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-changed.ts:28` · **Round:** 2
  - **DONE WHEN:** The full gate infers a base only from the supplied journal's latest folded run when it is still `IN_PROGRESS` and its workflow matches the requested workflow. Completed, failed and superseded runs leave the scanner environment unchanged; eligible build/debug runs and explicit overrides retain their behavior. This enforces the plan's no-active-run fallback and `docs/testing.md` § Tests lock, with run identity matching `docs/observability.md` § Correlation.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `closed workflow runs do not supply a slop base to the full gate` fails when a real ancestor B is recorded in a build-start row followed by `workflow-done` or `workflow-failed`: invoke `tests run --file ... --workflow=build` with inherited overrides cleared and assert the child prints no `slop-base=` line. The current helper still returns B.
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a newer debug run prevents a completed build from supplying its slop base` fails when build B closes and debug C starts in the same journal: a build invocation must leave the base unset, while a debug invocation must receive C. The current build invocation receives B.

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** A feature with no active run borrows another feature's comparison base
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-changed.ts:297` · **Round:** 2
  - **DONE WHEN:** On `feat/{FID}`, slop-base inference considers only that feature's active run and leaves the environment unchanged when none exists. Keep the existing changed-file selection behavior, non-feature attribution and explicit override precedence. This enforces the plan's active-run and fallback success criteria, `docs/testing.md` § Tests lock and the feature/run attribution described in `docs/observability.md` § Correlation.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-changed.test.ts` `a feature without an active run does not inherit the sole foreign run slop base` fails with real ancestor commits A/B, branch `feat/current`, a completed current journal at B and exactly one active foreign journal at A. Clear inherited overrides, invoke `tests changed --fallback=bkit:gate:static`, observe the child environment and require no `slop-base=` line. Repeat with the current journal absent. The current implementation injects A in both cases. Keep a same-feature active-run control and assert the selected files separately so the repair does not change file selection.

<!-- bkit:task 6 end -->
<!-- bkit:group 3 end -->
