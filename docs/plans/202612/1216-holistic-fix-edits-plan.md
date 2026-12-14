# Count Plan File Edits as Progress in Build Fix Rounds Implementation Plan

## Context

After a fix round in `/bkit-build` (Step 9 sub-step 5 and Step 10 sub-step 12), `bkit branches scan-diff --since-step=… --code` treats any run that edited only the plan file as "no progress" and routes to the Decision Pause, even when the round fixed plan gaps (`Fixed` > 0). Updating both no-progress checks to also scan the run's plan file lets plan-only fixes proceed back to verification while keeping empty rounds, `Fixed: 0` rounds, and log-only rounds routing to the Decision Pause.

## Narrative

After a fix round, the build checks that the round changed something before it re-runs the check. `.bkit/core/workflows/bkit-build.md` Step 10 sub-step 12 (line 1033 on `dev` at `d5b721694`) and Step 9 sub-step 5 (line 921) run `branches scan-diff --since-step=… --code`. Exit 1 there means "no source file changed", and the build goes to the Decision Pause.

A gap can be in the plan itself, for example a stale `Derived Test Matrix` row, and the fix round is allowed to edit the plan. On #1180 (11 Dec 2026) holistic fix round 2-1 fixed two matrix rows (`Fixed: 2`). The plan is not a source file, so `scan-diff --code` exited 1 and the build paused to ask the owner, although the gaps were fixed.

## Success Criteria

- A fix round whose only change is to the run's plan file, with `Fixed` above 0, goes back to the check instead of the Decision Pause, at both Step 9 sub-step 5 and Step 10 sub-step 12.
- A round that changes nothing, or reports `Fixed: 0`, still goes to the Decision Pause.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The round edits only a file other than the plan that is not source (for example a log) | No progress: Decision Pause, as today |
| The round edits source and the plan | Progress, as today |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| scan-diff --since-step with --paths on the plan file finds a plan-only change | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 1 |
| Step 8 does not leave an uncommitted tasks tick plan edit before Step 9 plan scan-diff | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| rolls back ticked plan file when writeStepRow throws during build-plan-verify finish | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |
| emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |
| returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 6 |

## Out of Scope

None.

## Alternative Approaches & Recommendations

- **Smallest fix (adopted):** A second scan on the plan path at the two no-progress checks.
  - What it leaves out: Nothing from the issue's scope.
  - What it gives up: Runs a second `branches scan-diff` command when `--code` exits 1, instead of adding a new combined CLI flag.
  - Decision: Adopted (`Decision order` step 2 — matches the issue's `Tasks` block and `Smallest fix`; step 5 — fewest moving parts, reusing existing `branches scan-diff --since-step --paths`).
- **Rejected — Add a new `--include-plan` flag to `branches scan-diff`:** Adds a new flag and validation path in `.bkit/core/engine/commands/workflow/branches.ts` when `--since-step` already combines with `--paths` (`Decision order` step 5 — fewer moving parts).
- **How it was found:** Seen on #1180 — Rules: one decision order for all agents, Project Goals break ties, 11 Dec 2026, run under #1094 — Manage: v6.4 milestone.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § Consumer Integration Model | covered | None. Edit canonical sources under `.bkit/core/` and re-render installed mirrors via `bkit upgrade`. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Conventions | covered | None. Vitest unit tests live in colocated `*.test.ts`; canonical sources drive mirrors. |
| security | `docs/security.md` | no — no new trust boundary, auth, secret or external input surface | `docs/security.md` § Trust boundaries, § Input validation | covered | None. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Where tests live, § Test data | covered | None. Add the unit test in `.bkit/core/engine/commands/workflow/branches.test.ts` using isolated temporary git repos. |
| workflows index | `.bkit/core/.bkit/workflows.md` | yes | `.bkit/core/.bkit/workflows.md` § `/bkit-build` (Step 9 and Step 10) | covered | Update Step 9 and Step 10 rows alongside `.bkit/core/workflows/bkit-build.md` per `.agents/rules.md` § Repo Authoring (**Index updates**). |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Scan diff for plan-only changes since a step | `.bkit/core/engine/commands/workflow/branches.ts` | `git grep -n "scan-diff\|scanDiff" .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/branches.test.ts`, `docs/capabilities.md` | `scanDiffVerb` in `.bkit/core/engine/commands/workflow/branches.ts` — already combines `--since-step` with `--paths` | EXTEND | Verify and add unit test coverage in `.bkit/core/engine/commands/workflow/branches.test.ts` for `--since-step` + `--paths` on the plan file; no new engine module or flag needed. |
| Build fix-round no-progress check | `.bkit/core/workflows/bkit-build.md` | `git grep -n "scan-diff" .bkit/core/workflows/ .bkit/core/prompts/ .bkit/core/.bkit/` | `.bkit/core/workflows/bkit-build.md` Step 9 sub-step 5 and Step 10 sub-step 12 — currently scan `--code` only | EXTEND | Fall back to `branches scan-diff --since-step=… --file="{STATUS}" --paths="…"` on the run's plan path when `--code` exits 1, and update `.bkit/core/.bkit/workflows.md` and mirrors. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: A plan edit counts as progress

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Count a change to the run's plan file as progress
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Step 9 sub-step 5 and Step 10 sub-step 12 — when the `--code` scan exits 1, also scan the run's plan file (`branches scan-diff --since-step=… --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"`), and route to the Decision Pause only when neither scan exits 0 or `Fixed` is 0 (other non-zero exits route to Failure Path)
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: Step 9 and Step 10 rows — document that a change to the run's plan file counts as progress alongside `--code`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.test.ts`: add the unit test verifying `scan-diff --since-step` with `--paths` on the plan file finds a plan-only change and does not match a non-plan log-only change
  - **READ:** `scanDiffVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: confirm `--paths` combines with `--since-step`; if it does not, make it do so in this task
  - **READ:** `docs/testing.md`: unit test conventions for `branches.test.ts`
  - **READ:** `docs/architecture.md`: canonical source and mirror rendering rules (`pnpm tsx .bkit/core/engine/cli.ts upgrade`)
  - **DONE WHEN:** `.bkit/core/workflows/bkit-build.md` Step 9 sub-step 5 and Step 10 sub-step 12 scan the run's plan file when `--code` exits 1 and route to Decision Pause only when neither changed or `Fixed` is 0; `.bkit/core/.bkit/workflows.md` Step 9 and Step 10 rows match; the matrix test in `.bkit/core/engine/commands/workflow/branches.test.ts` passes; installed copies are re-rendered
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `scan-diff --since-step with --paths on the plan file finds a plan-only change` fails on a plan-only change not being found

<!-- bkit:task 1 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Step 8 uncommitted tasks tick plan edit leaks into Step 9 plan scan-diff and turns an empty or log-only fix round into false progress
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/workflows/bkit-build.md:928` · **Round:** 1
  - **DONE WHEN:** In `.bkit/core/workflows/bkit-build.md` (and rendered mirrors), `bkit tasks tick` is folded into/committed at the Step 8 (`build-plan-verify`) and Step 10 (`build-plan-verify-holistic`) verify step boundary before Step 9 or Step 10 fix rounds run (keeping `branches scan-diff` generic and keeping wording within the existing workflow text ceiling), so uncommitted `[x]` task ticks never leak into Step 9 or Step 10's `--since-step=… --paths` plan diff and an empty or log-only fix round after partial task ticking still routes to Decision Pause.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Step 8 does not leave an uncommitted tasks tick plan edit before Step 9 plan scan-diff` fails on `.bkit/core/workflows/bkit-build.md` running `tasks tick` uncommitted after `steps finish --step=build-plan-verify` (and after `steps finish --step=build-plan-verify-holistic`) before Step 9 / Step 10 scans `--since-step=… --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"`

<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->

- [x] **TASK 3:** Step 9 and Step 10 no-progress bash blocks skip the plan fallback under set -e and call exit 0 in a persistent host shell on source edits
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:927` · **Round:** 1
  - **DONE WHEN:** Both Step 9 sub-step 5 (`.bkit/core/workflows/bkit-build.md:925-929`) and Step 10 sub-step 12 (`.bkit/core/workflows/bkit-build.md:1040-1044`) plus rendered mirrors guard `--code`'s non-zero exit (`R=0; ... || R=$?`) so the `--paths` fallback still runs under `set -e`, and use an `if [ "$R" -eq 1 ]; then ...; else (exit "$R"); fi` branch so `R=0` does not call `exit 0` in a persistent or `cwd`-capturing host shell while non-1 errors still propagate their exit status.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0` fails on executing the Step 9 sub-step 5 and Step 10 sub-step 12 bash fences under `sh -e` (exiting 1 before `--paths` runs when `--code` exits 1) and inside a `cwd`-capturing shell wrapper (exiting early at `exit 0` before post-command `pwd` capture runs when `--code` exits 0)

<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->

- [x] **TASK 4:** Step 9 and Step 10 no-progress routes swallow exit 2 and exit 23 scan-diff failures into Decision Pause whenever Fixed is 0
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:932` · **Round:** 1
  - **DONE WHEN:** In both Step 9 sub-step 5 (`.bkit/core/workflows/bkit-build.md:931-937`) and Step 10 sub-step 12 (`.bkit/core/workflows/bkit-build.md:1046-1052`) plus rendered mirrors, `Route — first match wins:` routes any exit status other than 0 or 1 (such as `cd || exit 2`, usage/placeholder exit 2, or `EXIT_DIFF_FAILED` exit 23) to **Failure Path** before evaluating `VERIFY_FIXED` = 0 or `HOLISTIC_FIXED` = 0, so hard command errors never fall into **Decision Pause**.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0` fails on Step 9 sub-step 5 and Step 10 sub-step 12 matching `**If** exit 1 **or** VERIFY_FIXED = 0` / `HOLISTIC_FIXED = 0` ahead of `**Else** → **Failure Path**`

<!-- bkit:task 4 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 5 start -->

- [x] **TASK 5:** `steps finish --step=build-plan-verify --plan` leaves uncommitted `[x]` task ticks on disk when `writeStepRow` throws and emits non-empty `ticked` after commit rollbacks
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2230` · **Round:** 2
  - **DONE WHEN:** In `.bkit/core/engine/commands/workflow/steps.ts`, the `writeStepRow(...)` call after `fs.writeFileSync(planTick.planFile, planTick.nextText)` is wrapped in `try / catch` that restores `planTick.originalText` before rethrowing on any exception (such as missing `--message`, colliding `--field`, invalid `--parent-sha`, or `indexSnapshot` failure), and `ctx.emit` reports `ticked: written.code === EXIT.OK ? planTick.ticked : []` so a non-throwing rollback (`EXIT_COMMIT`, `EXIT_FOREIGN_PATH`, `EXIT.NEEDS_HUMAN`) never reports rolled-back tasks as ticked; `dist/` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `rolls back ticked plan file when writeStepRow throws during build-plan-verify finish` fails on `steps finish --workflow=build --step=build-plan-verify --plan` without `--message` writing `[x]` to the plan file on disk before `writeStepRow` throws and leaving the uncommitted tick behind
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks` fails on a failing pre-commit hook returning `EXIT_COMMIT` (8) after restoring the plan file on disk while `steps finish` still emits `ticked: [1]` instead of `[]`

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** Malformed or out-of-group agent-authored `Tasks:` header on `build-plan-verify` or `build-plan-verify-holistic` exits 2 with a `--tasks` usage error and no `reask`, bypassing the Finish contract one-shot re-ask and aborting the build to Failure Path
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2133` · **Round:** 2
  - **DONE WHEN:** In `.bkit/core/engine/commands/workflow/steps.ts` (and `.bkit/core/engine/commands/workflow/tasks.ts` if a typed/distinct error or validator helper is shared), when `steps finish` runs with `--agent` and `--plan` on `build-plan-verify` or `build-plan-verify-holistic` and the agent's `Tasks:` header fails task parsing, names a task absent from the plan, or names a task outside `--group` in group mode, `steps finish` returns `EXIT_INVALID` (6) with `{ reask: { agent: agents[0], artifact: artifacts[0] }, problem }` naming `Tasks:` in the verify artifact (not `--tasks`) and writes nothing to disk or `status.jsonl`, while CLI/input errors on `--plan`, `--group`, or `--green` continue to exit 2 (`EXIT.USAGE`) / 1 (`EXIT.NO`); `dist/` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header` fails on `steps finish --workflow=build --step=build-plan-verify --group=1 --agent=bkit-build-plan-verify --plan` with `Tasks: TASK 1` or `Tasks: 2` (a group 2 task) and on `build-plan-verify-holistic` with `Tasks: Group 1: 1` exiting 2 (`EXIT.USAGE`) with `--tasks` stderr and no `reask` payload instead of exit 6 (`EXIT_INVALID`) with `{ reask: { agent, artifact }, problem }`

<!-- bkit:task 6 end -->
<!-- bkit:group 3 end -->
