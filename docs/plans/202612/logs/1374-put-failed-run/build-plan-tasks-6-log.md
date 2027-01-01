Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 15: handover of the newest opened run plus the newest one of a later run without a start row, oldest first (.bkit/core/engine/commands/workflow/workflows.ts, .bkit/core/.bkit/workflows.md); a `workflow-done` row counts as a run that ended well even without a start row
DONE — TASK 16: Git for status copies and handover text runs from the top folder taken from the status log's path (.bkit/core/engine/commands/workflow/workflows.ts); a `--file` status path of another shape gets no handover, one log line, and no Git call in that folder; `handover` always passes a path of the right shape
