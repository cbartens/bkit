# Brief: group 1 — Gates inside a run compare against the run's start commit

Plan: Local Build Quality Base Implementation Plan

## Why and what

### Context & Goals

Gates started inside a workflow run use its recorded start commit as the default slop comparison base when that commit is a valid ancestor of HEAD. This removes the need to supply a local build's starting commit manually while preserving explicit overrides and existing fallbacks.

The three issue tasks fit one group. The `bkit.workflows.tasks` caps supplied for this run are 5 tasks and 25 `TEST FIRST` tests per group, and 10 tests across at most 3 files per task.

### Narrative

A feature started from local `dev` inherits work that has yet to reach `origin/dev`. With no explicit base, the build's `bkit ci slop` quality check compares the feature against the older remote merge base. Unrelated changes already present when the worker started enter its comparison. A manager has to supply the feature's starting commit to each build.

In the reproduction, `origin/dev` remains at A, local `dev` advances to B, and a feature starts at B and advances to C. Both gate runners will supply B through `SLOP_BASE_REF`, so the comparison is B to C. Advancing local `dev` again without merging it into the feature does not move this recorded base.

`activeRunStart(file, workflow)` already reads the latest matching `workflow-started` row. Its `parentSha` records the run's start. The two gate runners already pass extra environment entries to `runGateUnderLock`; extending those entries preserves the scanner's existing base resolution. Current `tests run` code uses invocation-private execution logs and reports before publishing sealed evidence, and its full-gate path wraps `runGate` with `runWithReceipt`. Keep those paths intact.

### Success Criteria

- A gate that `bkit tests run --file` starts inside a workflow run gets `SLOP_BASE_REF` set to that run's start commit, so `bkit ci slop` compares B to C in the reproduction, not A to C.
- A gate that `bkit tests changed` starts inside an active run gets the same `SLOP_BASE_REF`.
- `--base` (or the bare argument) still wins over `$SLOP_BASE_REF`, and a `$SLOP_BASE_REF` already set in the environment (a manager's value, or the `dev` pre-push export at `.husky/pre-push:390`) still wins over the run's start commit.
- A finding the feature itself adds still fails the gate against the run's start commit.
- With no active run, a start commit that is not an ancestor of HEAD, or a start row with no `parentSha`, the gate's environment is as today.
- CI (`pnpm bkit:slop:delta "$BASE_SHA"`, `.github/workflows/bkit-ci.yml:493`) and the `.husky/pre-push` gate (`bkit ci push-gate`) are unchanged, because neither runs through `bkit tests run` or `bkit tests changed`.
- `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/templates.md`, their `.bkit/` mirrors and `docs/testing.md` describe the new base.

### Out of Scope

- The pre-push base for a feature branch push, which [#653 — Feature: Pre-push slop scan uses the same base as CI](https://github.com/cbartens/bkit/issues/653) settled for `dev` pushes.
- Branch and publishing behaviour for local builds, in [#936 — Publish mode and local start base](https://github.com/cbartens/bkit/issues/936) (v6.5). This fix works with today's manually managed builds.

This build changes no CI workflow or unrelated documentation. It preserves hook, receipt, lock, sealed-evidence and existing fallback contracts.

## Where it fits

- Group 1: Gates inside a run compare against the run's start commit — this group
  - TASK 1: `bkit tests run` passes the run's start commit to its gate as `SLOP_BASE_REF` — open
  - TASK 2: `bkit tests changed` passes the active run's start commit to its gate as `SLOP_BASE_REF` — open
  - TASK 3: Describe the run-start slop base in the docs — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `bkit tests run` passes the run's start commit to its gate as `SLOP_BASE_REF`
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

- [ ] **TASK 2:** `bkit tests changed` passes the active run's start commit to its gate as `SLOP_BASE_REF`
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

- [ ] **TASK 3:** Describe the run-start slop base in the docs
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

Reuse Inventory rows left out: 9; Architecture entries left out: 0 — read them in docs/plans/202612/1148-local-build-quality-plan.md § Reuse Inventory and § Architecture & Component Changes.

## Deviations

Read .agents/rules.md then tmp/manage-1094/worker-rules.md v9. Run bkit-build #1148 publish=false [skills=false] — Local build quality check uses stale origin/dev as its base (https://github.com/cbartens/bkit/issues/1148). Use the three-task change spec on the issue and its existing TypeScript/Vitest tooling. Starting point is clean local dev cfb0ab2b8 in the real main checkout. The manager verified 0 blockers, the Ready→In progress transition, and no pre-existing edits on dev. Create the normal bkit issue worktree and merge local dev --no-edit before the next step. The issue's defaults are manager assumptions under the recorded decision order: use a valid ancestor run-start parentSha, pass it from the two gate runners, preserve explicit --base and SLOP_BASE_REF precedence and all existing fallbacks. Cover the real stale-base regression and a feature-introduced finding in ordinary quality-check fixtures. Preserve the CI, hook and receipt contracts, and report any conflict with those goals before edits that alter them. Removes the need for a manager to manually supply a local build's starting commit. The existing machine lock has two test slots; start tests at load <10. Use explicit SLOP_BASE_REF=dev for managing local-only gates where appropriate, keep override variables isolated from default-behavior test fixtures. Carry no changes to CI workflows or unrelated docs. Before Failure Path/nonshrinking challenge report the actual stop. Stop after Step 16 held local close --ending=held --publish=false with immutable SHA, evidence and any issues. No push, PR or merge to dev. Use the same chat for retries and report to the local manager chat 01a25824-4267-7262-a3a8-25729310f0ba per the owner's authorization.
