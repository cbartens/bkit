Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `steps finish --step=build-plan-verify --plan` leaves uncommitted `[x]` task ticks on disk when `writeStepRow` throws and emits non-empty `ticked` after commit rollbacks
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2230` · **Goal:** in
  - **DONE WHEN:** In `.bkit/core/engine/commands/workflow/steps.ts`, the `writeStepRow(...)` call after `fs.writeFileSync(planTick.planFile, planTick.nextText)` is wrapped in `try / catch` that restores `planTick.originalText` before rethrowing on any exception (such as missing `--message`, colliding `--field`, invalid `--parent-sha`, or `indexSnapshot` failure), and `ctx.emit` reports `ticked: written.code === EXIT.OK ? planTick.ticked : []` so a non-throwing rollback (`EXIT_COMMIT`, `EXIT_FOREIGN_PATH`, `EXIT.NEEDS_HUMAN`) never reports rolled-back tasks as ticked; `dist/` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `rolls back ticked plan file when writeStepRow throws during build-plan-verify finish` fails on `steps finish --workflow=build --step=build-plan-verify --plan` without `--message` writing `[x]` to the plan file on disk before `writeStepRow` throws and leaving the uncommitted tick behind
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks` fails on a failing pre-commit hook returning `EXIT_COMMIT` (8) after restoring the plan file on disk while `steps finish` still emits `ticked: [1]` instead of `[]`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Malformed or out-of-group agent-authored `Tasks:` header on `build-plan-verify` or `build-plan-verify-holistic` exits 2 with a `--tasks` usage error and no `reask`, bypassing the Finish contract one-shot re-ask and aborting the build to Failure Path
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2133` · **Goal:** in
  - **DONE WHEN:** In `.bkit/core/engine/commands/workflow/steps.ts` (and `.bkit/core/engine/commands/workflow/tasks.ts` if a typed/distinct error or validator helper is shared), when `steps finish` runs with `--agent` and `--plan` on `build-plan-verify` or `build-plan-verify-holistic` and the agent's `Tasks:` header fails task parsing, names a task absent from the plan, or names a task outside `--group` in group mode, `steps finish` returns `EXIT_INVALID` (6) with `{ reask: { agent: agents[0], artifact: artifacts[0] }, problem }` naming `Tasks:` in the verify artifact (not `--tasks`) and writes nothing to disk or `status.jsonl`, while CLI/input errors on `--plan`, `--group`, or `--green` continue to exit 2 (`EXIT.USAGE`) / 1 (`EXIT.NO`); `dist/` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header` fails on `steps finish --workflow=build --step=build-plan-verify --group=1 --agent=bkit-build-plan-verify --plan` with `Tasks: TASK 1` or `Tasks: 2` (a group 2 task) and on `build-plan-verify-holistic` with `Tasks: Group 1: 1` exiting 2 (`EXIT.USAGE`) with `--tasks` stderr and no `reask` payload instead of exit 6 (`EXIT_INVALID`) with `{ reask: { agent, artifact }, problem }`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `steps finish` checks `--green` validity only after running `bkit:generate`, staging files, and mutating the plan via `addTakeoverTasks`, leaving side effects behind on a usage error
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2125` · **Goal:** in
  - **DONE WHEN:** In `.bkit/core/engine/commands/workflow/steps.ts`, the `--green` usage checks (`--green is only valid on build-plan-verify`, `--green requires --plan`) run before `bkit:generate`, `sourceTouched`, `addTakeoverTasks`, and `--docs-only` staging, so a misplaced `--green` flag exits 2 (`EXIT.USAGE`) with zero working-tree, index, plan, or status mutations; `dist/` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `rejects --green on non-verify steps before running bkit:generate or staging files` fails on `steps finish --workflow=build --step=build-plan-tasks --green=green.md` executing the repo's declared `bkit:generate` script before throwing `--green is only valid on build-plan-verify`

<!-- bkit:task 3 end -->
