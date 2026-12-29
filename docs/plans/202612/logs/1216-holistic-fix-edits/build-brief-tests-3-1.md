# Brief: group 3 — Challenge round 2 findings (tests)

Plan: Count Plan File Edits as Progress in Build Fix Rounds Implementation Plan

## Why and what

### Context

After a fix round in `/bkit-build` (Step 9 sub-step 5 and Step 10 sub-step 12), `bkit branches scan-diff --since-step=… --code` treats any run that edited only the plan file as "no progress" and routes to the Decision Pause, even when the round fixed plan gaps (`Fixed` > 0). Updating both no-progress checks to also scan the run's plan file lets plan-only fixes proceed back to verification while keeping empty rounds, `Fixed: 0` rounds, and log-only rounds routing to the Decision Pause.

### Narrative

After a fix round, the build checks that the round changed something before it re-runs the check. `.bkit/core/workflows/bkit-build.md` Step 10 sub-step 12 (line 1033 on `dev` at `d5b721694`) and Step 9 sub-step 5 (line 921) run `branches scan-diff --since-step=… --code`. Exit 1 there means "no source file changed", and the build goes to the Decision Pause.

A gap can be in the plan itself, for example a stale `Derived Test Matrix` row, and the fix round is allowed to edit the plan. On #1180 (11 Dec 2026) holistic fix round 2-1 fixed two matrix rows (`Fixed: 2`). The plan is not a source file, so `scan-diff --code` exited 1 and the build paused to ask the owner, although the gaps were fixed.

### Success Criteria

- A fix round whose only change is to the run's plan file, with `Fixed` above 0, goes back to the check instead of the Decision Pause, at both Step 9 sub-step 5 and Step 10 sub-step 12.
- A round that changes nothing, or reports `Fixed: 0`, still goes to the Decision Pause.

### Out of Scope

None.

## Where it fits

- Group 1: A plan edit counts as progress — done
  - TASK 1: Count a change to the run's plan file as progress — done
- Group 2: Challenge round 1 findings — done
  - TASK 2: Step 8 uncommitted tasks tick plan edit leaks into Step 9 plan scan-diff and turns an empty or log-only fix round into false progress — done
  - TASK 3: Step 9 and Step 10 no-progress bash blocks skip the plan fallback under set -e and call exit 0 in a persistent host shell on source edits — done
  - TASK 4: Step 9 and Step 10 no-progress routes swallow exit 2 and exit 23 scan-diff failures into Decision Pause whenever Fixed is 0 — done
- Group 3: Challenge round 2 findings — this group
  - TASK 5: `steps finish --step=build-plan-verify --plan` leaves uncommitted `[x]` task ticks on disk when `writeStepRow` throws and emits non-empty `ticked` after commit rollbacks — open
  - TASK 6: Malformed or out-of-group agent-authored `Tasks:` header on `build-plan-verify` or `build-plan-verify-holistic` exits 2 with a `--tasks` usage error and no `reask`, bypassing the Finish contract one-shot re-ask and aborting the build to Failure Path — open

## The work

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** `steps finish --step=build-plan-verify --plan` leaves uncommitted `[x]` task ticks on disk when `writeStepRow` throws and emits non-empty `ticked` after commit rollbacks
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2230` · **Round:** 2
  - **DONE WHEN:** In `.bkit/core/engine/commands/workflow/steps.ts`, the `writeStepRow(...)` call after `fs.writeFileSync(planTick.planFile, planTick.nextText)` is wrapped in `try / catch` that restores `planTick.originalText` before rethrowing on any exception (such as missing `--message`, colliding `--field`, invalid `--parent-sha`, or `indexSnapshot` failure), and `ctx.emit` reports `ticked: written.code === EXIT.OK ? planTick.ticked : []` so a non-throwing rollback (`EXIT_COMMIT`, `EXIT_FOREIGN_PATH`, `EXIT.NEEDS_HUMAN`) never reports rolled-back tasks as ticked; `dist/` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `rolls back ticked plan file when writeStepRow throws during build-plan-verify finish` fails on `steps finish --workflow=build --step=build-plan-verify --plan` without `--message` writing `[x]` to the plan file on disk before `writeStepRow` throws and leaving the uncommitted tick behind
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks` fails on a failing pre-commit hook returning `EXIT_COMMIT` (8) after restoring the plan file on disk while `steps finish` still emits `ticked: [1]` instead of `[]`
<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** Malformed or out-of-group agent-authored `Tasks:` header on `build-plan-verify` or `build-plan-verify-holistic` exits 2 with a `--tasks` usage error and no `reask`, bypassing the Finish contract one-shot re-ask and aborting the build to Failure Path
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2133` · **Round:** 2
  - **DONE WHEN:** In `.bkit/core/engine/commands/workflow/steps.ts` (and `.bkit/core/engine/commands/workflow/tasks.ts` if a typed/distinct error or validator helper is shared), when `steps finish` runs with `--agent` and `--plan` on `build-plan-verify` or `build-plan-verify-holistic` and the agent's `Tasks:` header fails task parsing, names a task absent from the plan, or names a task outside `--group` in group mode, `steps finish` returns `EXIT_INVALID` (6) with `{ reask: { agent: agents[0], artifact: artifacts[0] }, problem }` naming `Tasks:` in the verify artifact (not `--tasks`) and writes nothing to disk or `status.jsonl`, while CLI/input errors on `--plan`, `--group`, or `--green` continue to exit 2 (`EXIT.USAGE`) / 1 (`EXIT.NO`); `dist/` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header` fails on `steps finish --workflow=build --step=build-plan-verify --group=1 --agent=bkit-build-plan-verify --plan` with `Tasks: TASK 1` or `Tasks: 2` (a group 2 task) and on `build-plan-verify-holistic` with `Tasks: Group 1: 1` exiting 2 (`EXIT.USAGE`) with `--tasks` stderr and no `reask` payload instead of exit 6 (`EXIT_INVALID`) with `{ reask: { agent, artifact }, problem }`
<!-- bkit:task 6 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| rolls back ticked plan file when writeStepRow throws during build-plan-verify finish | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |
| emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |
| returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 6 |
