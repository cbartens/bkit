## Session Prompt — this run's, newer than everything below

Read .agents/rules.md then tmp/manage-1094/worker-rules.md v9. Run bkit-build #1148 publish=false [skills=false] — Local build quality check uses stale origin/dev as its base (https://github.com/cbartens/bkit/issues/1148). Use the three-task change spec on the issue and its existing TypeScript/Vitest tooling. Starting point is clean local dev cfb0ab2b8 in the real main checkout. The manager verified 0 blockers, the Ready→In progress transition, and no pre-existing edits on dev. Create the normal bkit issue worktree and merge local dev --no-edit before the next step. The issue's defaults are manager assumptions under the recorded decision order: use a valid ancestor run-start parentSha, pass it from the two gate runners, preserve explicit --base and SLOP_BASE_REF precedence and all existing fallbacks. Cover the real stale-base regression and a feature-introduced finding in ordinary quality-check fixtures. Preserve the CI, hook and receipt contracts, and report any conflict with those goals before edits that alter them. Removes the need for a manager to manually supply a local build's starting commit. The existing machine lock has two test slots; start tests at load <10. Use explicit SLOP_BASE_REF=dev for managing local-only gates where appropriate, keep override variables isolated from default-behavior test fixtures. Carry no changes to CI workflows or unrelated docs. Before Failure Path/nonshrinking challenge report the actual stop. Stop after Step 16 held local close --ending=held --publish=false with immutable SHA, evidence and any issues. No push, PR or merge to dev. Use the same chat for retries and report to the local manager chat 01a25824-4267-7262-a3a8-25729310f0ba per the owner's authorization.

## Issue description — oldest

### Narrative

A feature started from local `dev` inherits work that has yet to reach `origin/dev`. With no explicit base, the build's `bkit ci slop` quality check compares the feature against the older remote merge base. Unrelated changes already present when the worker started enter its comparison. A manager has to supply the feature's starting commit to each build. Checked on `dev` at `976b8071b`.

No failing automated test is recorded yet. The v6.3 manager reported setting `SLOP_BASE_REF` by hand on every local build: [#260 — Feature: Coordinate milestone workstreams with /bkit-manage, managed-run field report](https://github.com/cbartens/bkit/issues/260#issuecomment-7360709038).

How the base is chosen today:

- `resolveBaseRef` (`.bkit/core/engine/commands/ci/ci.ts:105-115`) takes `--base` or the bare argument, else the value `slop()` passes from `$SLOP_BASE_REF` (`ci.ts:282`), else the merge-base of HEAD with `origin/dev`, then `origin/main` (`BASE_CANDIDATES`, `ci.ts:75`), then `HEAD~1`.
- A build runs the check inside its gates: `bkit:gate:static-unit` and `bkit:gate:static` include `bkit:slop:delta` (`package.json:58-59`, `"bkit:slop:delta": "bkit ci slop"` at `package.json:79`).
- The build starts those gates through `bkit tests run --file="{STATUS}" --workflow=build` (`.bkit/core/workflows/bkit-build.md:859`, `:1020`, `:1187`) and through `bkit tests changed --fallback=bkit:gate:static` in the task prompt (`.bkit/core/prompts/bkit-build-plan-tasks.md:122`). Neither passes a slop base, so the gate falls back to the `origin/dev` merge-base.

How a run's start commit is found: the `workflow-started` row that `bkit workflows start` appends to the run's `status.jsonl` carries `parentSha: headSha(...)`, HEAD when the run started (`.bkit/core/engine/commands/workflow/workflows.ts:2680-2689`; a resumed run writes no new row). `activeRunStart(file, workflow)` (`.bkit/core/engine/commands/workflow/counters.ts:139-147`) returns the latest such row, and `tests.ts:4240`, `steps.ts:2062` and `context.ts:1706` already read `?.parentSha` from it. `bkit tests run` gets the run's file from `--file` (`tests.ts:3437-3444`); `bkit tests changed` finds the active run with `stepRun({ cwd: top })` (`.bkit/core/engine/commands/workflow/tests-changed.ts:233`).

Both commands start the gate through `runGateUnderLock`, whose extra env entries override the inherited environment (`logEnv` in `.bkit/core/engine/commands/workflow/junit.ts:31-35`): `tests.ts:3708-3719` and `tests-changed.ts:284-287`.

Steps to reproduce:

1. In a scratch repository, leave `origin/dev` at commit A and advance local `dev` to B with an unrelated change.
2. Start a local feature from B and commit its own change at C. Run the normal build check with no base override.
3. Inspect the reported base and delta. Today the remote default selects A. The expected comparison is B to C. Advance local `dev` again and verify that the feature's own change is still checked.

### Success Criteria

- A gate that `bkit tests run --file` starts inside a workflow run gets `SLOP_BASE_REF` set to that run's start commit, so `bkit ci slop` compares B to C in the reproduction, not A to C.
- A gate that `bkit tests changed` starts inside an active run gets the same `SLOP_BASE_REF`.
- `--base` (or the bare argument) still wins over `$SLOP_BASE_REF`, and a `$SLOP_BASE_REF` already set in the environment (a manager's value, or the `dev` pre-push export at `.husky/pre-push:390`) still wins over the run's start commit.
- A finding the feature itself adds still fails the gate against the run's start commit.
- With no active run, a start commit that is not an ancestor of HEAD, or a start row with no `parentSha`, the gate's environment is as today.
- CI (`pnpm bkit:slop:delta "$BASE_SHA"`, `.github/workflows/bkit-ci.yml:493`) and the `.husky/pre-push` gate (`bkit ci push-gate`) are unchanged, because neither runs through `bkit tests run` or `bkit tests changed`.
- `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/templates.md`, their `.bkit/` mirrors and `docs/testing.md` describe the new base.

### Edge Cases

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
| The feature merges a newer `dev` or `origin/dev` after the run started | The run start is still an ancestor, so the merged commits count as the feature's own (see § Open Questions & Assumptions). |
| A full gate run that leaves a push receipt (`runWithReceipt`, `tests.ts:3723-3733`) | The receipt is written as now (see § Open Questions & Assumptions). |
| A `/bkit-debug` run's `bkit tests run --file ... --workflow=debug` (`.bkit/core/workflows/bkit-debug.md:437`) | Gets its own run's start commit, by the same rule. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` |
| a run start that is not an ancestor of HEAD, a start row with no parentSha, or a call without --file leaves SLOP_BASE_REF unset | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` |
| tests changed passes the active run's start commit to the gate as SLOP_BASE_REF | Unit | `.bkit/core/engine/commands/workflow/tests-changed.test.ts` |
| against a run's start commit, a finding inherited from local dev is not reported and the feature's own finding fails the gate | Unit + real `slop-scan` | `.bkit/core/engine/commands/ci/ci.test.ts` |
| reads $SLOP_BASE_REF when --base is not given, and --base wins over it | Unit | `.bkit/core/engine/commands/ci/ci.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Gates inside a run compare against the run's start commit

<!-- bkit:task 1 start -->
- [ ] **TASK 1:** `bkit tests run` passes the run's start commit to its gate as `SLOP_BASE_REF`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-changed.ts`: a new exported `runStartSlopEnv(top, run)`, where `run` is `{ file, workflow }` or undefined. It returns `{ SLOP_BASE_REF: sha }` when `process.env.SLOP_BASE_REF` is unset or empty, `run` is given, `activeRunStart(run.file, run.workflow)?.parentSha` is a non-empty string, and `git merge-base --is-ancestor {sha} HEAD` succeeds in `top`; else `{}`. Imports `activeRunStart` from `./counters.js`, as `tests.ts` does
  - **UPDATE:** `runGate` in `.bkit/core/engine/commands/workflow/tests.ts`: (lines 3708-3719) spreads `runStartSlopEnv(top, status === undefined ? undefined : { file: status, workflow })` into the env passed to `runGateUnderLock`, and logs `slop base: {sha} — the run's start commit` once when it is set
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: the fake package runner (`beforeEach`, line 81) prints `slop-base={value}` when `$SLOP_BASE_REF` is set. Also add the test `a run start that is not an ancestor of HEAD, a start row with no parentSha, or a call without --file leaves SLOP_BASE_REF unset`, which passes before the change and guards the fallbacks
  - **UPDATE:** `.bkit/core/engine/commands/ci/ci.test.ts`: add to `bkit ci slop — real slop-scan` (line 497) the test `against a run's start commit, a finding inherited from local dev is not reported and the feature's own finding fails the gate`: A clean, B adds `EMPTY_CATCH` in `y.ts`, `origin/dev` at A, C adds `EMPTY_CATCH` in `z.ts`; with `SLOP_BASE_REF` at B the gate exits 1 and `findings` names `z.ts` and not `y.ts`. It passes before the change too, and guards that the narrower base still catches a real finding
  - **DONE WHEN:** `pnpm vitest run .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/ci/ci.test.ts` passes, including `reads $SLOP_BASE_REF when --base is not given, and --base wins over it` and `a genuinely new finding fails the gate`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins` fails on the log holding no `slop-base=` line. A repo with commits A, B and C, `refs/remotes/origin/dev` at A, and a `workflow-started` row with `parentSha` B; `bkit tests run --file ... --workflow=build` logs `slop-base={B}`; with `SLOP_BASE_REF` stubbed to A it logs `slop-base={A}`.
<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->
- [ ] **TASK 2:** `bkit tests changed` passes the active run's start commit to its gate as `SLOP_BASE_REF`
  - **UPDATE:** `testsChangedVerb` in `.bkit/core/engine/commands/workflow/tests-changed.ts`: (lines 284-287) spreads `runStartSlopEnv(top, stepRun({ cwd: top }))` into the env passed to `runGateUnderLock`, and logs the same `slop base:` line when it is set
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-changed.test.ts`: the fake package runner (`beforeEach`, line 71) prints `slop-base={value}` when `$SLOP_BASE_REF` is set
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `pnpm vitest run .bkit/core/engine/commands/workflow/tests-changed.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-changed.test.ts` `tests changed passes the active run's start commit to the gate as SLOP_BASE_REF` fails on the gate output holding no `slop-base=` line. In `describe("tests changed default base")`, a run whose `workflow-started` row has `parentSha` set to its start commit; `tests changed --fallback=...` logs `slop-base={start}`.
<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Describe the run-start slop base in the docs
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `bkit tests run` and `bkit tests changed` env bullet (line 1253) adds that, inside a workflow run with `$SLOP_BASE_REF` unset, they pass the run's start commit (`parentSha` of its `workflow-started` row, when it is an ancestor of HEAD) as `SLOP_BASE_REF`
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: the `bkit:slop:delta` base order (line 396) adds that a gate `bkit tests run` or `bkit tests changed` starts inside a workflow run gets the run's start commit as `$SLOP_BASE_REF`; then run `bkit upgrade` so `.bkit/workflows.md` and `.bkit/templates.md` match
  - **UPDATE:** `docs/testing.md`: the same env bullet (line 694); the `commands/workflow/tests.test.ts` row (line 970), the `commands/workflow/tests-changed.test.ts` row (line 967) and the `commands/ci/ci.test.ts` row (line 994) name the new tests
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `bkit check` reports no mirror drift for `.bkit/workflows.md` and `.bkit/templates.md`
  - **TEST FIRST:** n/a — docs only
<!-- bkit:task 3 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Default chosen by the agent, owner may override: the base is the active run's recorded start commit when one exists, otherwise today's base order.** It is the `parentSha` of the run's `workflow-started` row, read with `activeRunStart`, used only when it is an ancestor of HEAD. Evidence: it is the commit the feature's own work started after, and three engine readers already use it as the run's start. Alternative: `featureBase` (`.bkit/core/engine/commands/workflow/feature-base.ts`), the later of HEAD's meeting points with `origin/dev` and local `dev`, which the holistic gate's `--changed-since=feature-base` uses. It would also exclude a newer `dev` merged into the feature mid-run, but it can return a synthetic merge commit.
- **Default chosen by the agent, owner may override: the base is passed by the two gate runners, not chosen inside `bkit ci slop`.** Evidence: the issue asks that CI, pre-push and calls outside a local build keep today's rules. CI and pre-push run `bkit ci slop` without `bkit tests run` or `bkit tests changed`, so they cannot pick up the run's base. If `bkit ci slop` looked up the active run itself, a pre-push in a build worktree would change too.
- **Default chosen by the agent, owner may override: a full gate run with the run-start base still writes its push receipt.** The branch's first push then reuses that pass instead of re-running the gate against the `origin/dev` merge-base. CI's own slop check on the pull request is unchanged.
- Assumption: a `/bkit-debug` run's `bkit tests run --file` gets the same rule, because the rule reads only the `--file` and `--workflow` it is given.

### Breaking Changes & Naming

New export `runStartSlopEnv` in `tests-changed.ts`. Gates started by `bkit tests run --file` or `bkit tests changed` inside a run see a new `SLOP_BASE_REF` value when none was set. No new command, flag or file. Removes nothing.

### Out of Scope

- The pre-push base for a feature branch push, which [#653 — Feature: Pre-push slop scan uses the same base as CI](https://github.com/cbartens/bkit/issues/653) settled for `dev` pushes.
- Branch and publishing behaviour for local builds, in [#936 — Publish mode and local start base](https://github.com/cbartens/bkit/issues/936) (v6.5). This fix works with today's manually managed builds.

### References

- [#1077 — Manage: v6.3 milestone](https://github.com/cbartens/bkit/issues/1077#issuecomment-7360590531), the local build workaround.
- [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260#issuecomment-7360709038), the managed-run field report.
- [#653 — Feature: Pre-push slop scan uses the same base as CI](https://github.com/cbartens/bkit/issues/653) covers the separate push path.
- [#936 — Publish mode and local start base](https://github.com/cbartens/bkit/issues/936) covers broader branch and publishing behaviour in v6.5.
- `.bkit/core/engine/commands/ci/ci.ts` (`resolveBaseRef`, `slop`)
- `.bkit/core/engine/commands/workflow/tests.ts` (`tests run`, `runGate`)
- `.bkit/core/engine/commands/workflow/tests-changed.ts` (`testsChangedVerb`)
- `.bkit/core/engine/commands/workflow/counters.ts` (`activeRunStart`)
- `.bkit/core/engine/commands/workflow/workflows.ts` (the `workflow-started` row)
- Affected area: Build group, holistic and final test gates; build task subagents' `tests changed` check.

## Issue comment — posted 2026-12-03T12:10:00.000Z

3 December 2026 · Filed as a High-priority, Small bug under workflow reviews and gates. The local comparison can be fixed independently of the broader v6.5 local-publishing work.

[Early v6.4 work order](https://github.com/cbartens/bkit/issues/1094#issuecomment-7377720864).

## Issue comment — posted 2026-12-04T11:53:46.000Z

Rewrote this issue into the change shape so `/bkit-build` can run it. Paths and line numbers were checked against `dev` at `976b8071b`.

What changed:

- The evidence and the steps to reproduce stay under Narrative.
- Narrative now traces how the base is chosen today. It also says how a run's start commit is found: the `parentSha` on the run's `workflow-started` row, read with `activeRunStart` in `counters.ts`.
- One task group, 3 tasks:
  - Task 1 makes `bkit tests run --file` hand the run's start commit to its gate as `SLOP_BASE_REF`.
  - Task 2 makes `bkit tests changed` do the same. The build's task subagents use it.
  - Task 3 updates the docs.
- The tests cover three cases:
  - A stale `origin/dev`.
  - Explicit overrides: `--base` and an already-set `$SLOP_BASE_REF` still win.
  - A real finding the feature adds still fails the check, run with the real slop-scan.

Defaults I picked. I chose these as the agent; the owner may override any of them:

- The base is the active run's recorded start commit when one exists, and only when it is an ancestor of HEAD. Otherwise today's order applies. The alternative is `featureBase`, which is listed under Open Questions.
- The two gate runners pass the base in; `bkit ci slop` does not look up the run itself. That keeps CI and `.husky/pre-push` exactly as they are, because neither runs through those two commands.
- A full gate run against the run's start commit still writes its push receipt. The branch's first push then reuses that pass instead of checking again against `origin/dev`. CI's own slop check on the pull request is unchanged.
