Verdict: PASS
Failures: 0
Fixable: false
Tasks: 5, 6
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Decision record `docs/plans/202612/logs/1216-holistic-fix-edits/build-decision-1-1.md` (`by: owner`, Q1 on Group 2 Task 2: Fix now — Approach 1) has no acceptances affecting Group 3.
- Test-first audit `docs/plans/202612/logs/1216-holistic-fix-edits/build-tests-green-3-1.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (all 3 planned tests for Tasks 5 and 6 in `.bkit/core/engine/commands/workflow/steps.test.ts` moved red → passed; no taken-over, updated, unproven, or already-landed entries).
- Checks verified:
  - Unit tier (`pnpm bkit:test:file .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/tasks.test.ts`): 2 files, 366 tests passed (`steps.test.ts`: 296 passed; `tasks.test.ts`: 70 passed).
  - Static checks: `pnpm bkit:lint:file` on `.bkit/core/engine/commands/workflow/steps.ts`, `.bkit/core/engine/commands/workflow/tasks.ts`, and `.bkit/core/engine/commands/workflow/steps.test.ts` (0 warnings, 0 errors); `node scripts/gate/bkit-check-dist.mjs --ref=HEAD` exited 0 (`dist/` matches compiled TypeScript sources).
- **TASK 5 (satisfied):** In `.bkit/core/engine/commands/workflow/steps.ts:2242-2274,2299`, the `writeStepRow(...)` call after `fs.writeFileSync(planTick.planFile, planTick.nextText)` is wrapped in `try / catch` that restores `planTick.originalText` before rethrowing on any exception, non-throwing rollbacks (`written.code !== EXIT.OK`) restore `planTick.originalText`, and `ctx.emit` reports `ticked: written.code === EXIT.OK ? planTick.ticked : []`. `dist/commands/workflow/steps.js` is rebuilt to match, and both planned tests (`rolls back ticked plan file when writeStepRow throws during build-plan-verify finish` and `emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks`) pass.
- **TASK 6 (satisfied):** `.bkit/core/engine/commands/workflow/tasks.ts` adds `PlanTickTasksError extends CommandError` (`:92-96`) and `tasksLabel = "--tasks"` on `preparePlanTick` (`:603,613,639`), throwing `PlanTickTasksError` on task parse errors (`:113,117`), tasks absent from the plan (`:642`), and out-of-group tasks (`:644`), while keeping `CommandError(EXIT.USAGE)` / `CommandError(EXIT.NO)` for `--plan`, `--group`, and `--green` CLI errors. `.bkit/core/engine/commands/workflow/steps.ts:2134-2153` passes `tasksLabel: "Tasks:"` and catches `PlanTickTasksError` when `agents.length > 0` to emit `{ reask: { agent: agents[0], artifact: artifacts[0] }, problem }` naming `Tasks:` (not `--tasks`) and return `EXIT_INVALID` (6) with nothing written to disk or `status.jsonl`. `dist/commands/workflow/steps.js` and `dist/commands/workflow/tasks.js` are rebuilt to match, and the planned test (`returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header`) covers malformed group mode, out-of-group, malformed holistic mode, missing task, and missing `--plan` CLI error parity and passes.

## Identified Gaps Log

None
