Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 4: stop handover of a resumed failed run is left out — date must not precede the first progress row after its last question-handover (.bkit/core/engine/commands/workflow/workflows.ts, .bkit/core/.bkit/workflows.md)
DONE — TASK 5: a handover is judged by the earlier of its commit author date and file modification time (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — TASK 6: the failed run start comes from activeWorkflowStartIndex, without copies of the failure row (.bkit/core/engine/commands/workflow/workflows.ts)
NOTE — tests: by the manager decision no full `bkit tests changed` was run by hand (the holistic gate covers it); `workflows.test.ts` ran in full (223 passed), and typecheck, lint and format on the changed files passed
