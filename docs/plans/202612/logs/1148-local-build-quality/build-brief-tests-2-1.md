# Brief: group 2 — Challenge round 1 findings (tests)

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

- Group 1: Gates inside a run compare against the run's start commit — done
  - TASK 1: `bkit tests run` passes the run's start commit to its gate as `SLOP_BASE_REF` — done
  - TASK 2: `bkit tests changed` passes the active run's start commit to its gate as `SLOP_BASE_REF` — done
  - TASK 3: Describe the run-start slop base in the docs — done
- Group 2: Challenge round 1 findings — this group
  - TASK 4: Uncommitted feature findings pass when the run's start commit still equals HEAD — open

## The work

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Uncommitted feature findings pass when the run's start commit still equals HEAD
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-changed.ts:30` · **Round:** 1
  - **DONE WHEN:** Both gate runners check uncommitted feature changes against the recorded start even when it equals HEAD, while retaining explicit overrides, existing fallbacks and the clean no-delta behavior. This satisfies the plan's feature-finding success criterion and `docs/testing.md` § Tests lock and § Which tier does a behaviour need?. The new ancestry check accepts equality and injects HEAD; `.bkit/core/engine/commands/ci/ci.ts:301` then returns `passed: true`, `skipped: "base-is-head"` before scanning the working tree. `workflows start` records HEAD without committing. Both test verbs support calls by hand, so a call before the next commit reaches this path. The standard build and debug workflows commit setup before their downstream gates; this finding concerns the supported direct calls. The existing regression commits the feature before either gate call and misses it.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/ci/ci.test.ts` `run-start gates reject an uncommitted feature finding while HEAD still equals the start` fails because the gate reports PASS with no findings. Extend the ordinary real-scanner fixture: leave origin/dev at A, commit the inherited finding at B, record B as the run start, then add the feature finding in `z.ts` without committing. With overrides cleared, exercise `tests run --file` and `tests changed --fallback=bkit:gate:static`; each must fail on `z.ts` and exclude inherited `y.ts`. The current path skips both scans. This conclusion is from source tracing; this additional case was not executed during review.
<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| against a run's start commit, a finding inherited from local dev is not reported and the feature's own finding fails the gate | Unit + real `slop-scan` | `.bkit/core/engine/commands/ci/ci.test.ts` | 1 |
| reads $SLOP_BASE_REF when --base is not given, and --base wins over it | Unit | `.bkit/core/engine/commands/ci/ci.test.ts` | 1 |
| a local build excludes inherited findings against stale origin/dev and still rejects a feature finding | Integration, real Git, gate subprocess and `slop-scan` in existing quality-check fixtures | `.bkit/core/engine/commands/ci/ci.test.ts` | 1 |
| a genuinely new finding fails the gate | Unit + real `slop-scan` | `.bkit/core/engine/commands/ci/ci.test.ts` | 1 |
| run-start gates reject an uncommitted feature finding while HEAD still equals the start | Unit | `.bkit/core/engine/commands/ci/ci.test.ts` | 4 |

## Deviations

Read .agents/rules.md then tmp/manage-1094/worker-rules.md v9. Run bkit-build #1148 publish=false [skills=false] — Local build quality check uses stale origin/dev as its base (https://github.com/cbartens/bkit/issues/1148). Use the three-task change spec on the issue and its existing TypeScript/Vitest tooling. Starting point is clean local dev cfb0ab2b8 in the real main checkout. The manager verified 0 blockers, the Ready→In progress transition, and no pre-existing edits on dev. Create the normal bkit issue worktree and merge local dev --no-edit before the next step. The issue's defaults are manager assumptions under the recorded decision order: use a valid ancestor run-start parentSha, pass it from the two gate runners, preserve explicit --base and SLOP_BASE_REF precedence and all existing fallbacks. Cover the real stale-base regression and a feature-introduced finding in ordinary quality-check fixtures. Preserve the CI, hook and receipt contracts, and report any conflict with those goals before edits that alter them. Removes the need for a manager to manually supply a local build's starting commit. The existing machine lock has two test slots; start tests at load <10. Use explicit SLOP_BASE_REF=dev for managing local-only gates where appropriate, keep override variables isolated from default-behavior test fixtures. Carry no changes to CI workflows or unrelated docs. Before Failure Path/nonshrinking challenge report the actual stop. Stop after Step 16 held local close --ending=held --publish=false with immutable SHA, evidence and any issues. No push, PR or merge to dev. Use the same chat for retries and report to the local manager chat 01a25824-4267-7262-a3a8-25729310f0ba per the owner's authorization.
