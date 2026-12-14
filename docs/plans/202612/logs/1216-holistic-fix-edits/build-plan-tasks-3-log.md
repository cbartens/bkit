Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 5: `steps finish --step=build-plan-verify --plan` leaves uncommitted `[x]` task ticks on disk when `writeStepRow` throws and emits non-empty `ticked` after commit rollbacks — wrapped writeStepRow in try/catch to restore planTick.originalText on throw and emitted ticked only when written.code === EXIT.OK (.bkit/core/engine/commands/workflow/steps.ts)
DONE — TASK 6: Malformed or out-of-group agent-authored `Tasks:` header on `build-plan-verify` or `build-plan-verify-holistic` exits 2 with a `--tasks` usage error and no `reask`, bypassing the Finish contract one-shot re-ask and aborting the build to Failure Path — added PlanTickTasksError and tasksLabel option in tasks.ts and caught it in steps.ts to return EXIT_INVALID (6) with reask payload naming Tasks: in the verify artifact (.bkit/core/engine/commands/workflow/tasks.ts, .bkit/core/engine/commands/workflow/steps.ts)
