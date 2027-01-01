Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 12: handover of a run that failed before its start row — only rows after the failure row and before the next start count; Inputs text updated. Build path checked by reading the code: a new build start counts only start rows, so it moves the handover to the build-run-{n}/ the reader looks in (with no earlier start it moves nothing and the reader takes the top-level file); no case found where an earlier run's moved file is read (.bkit/core/engine/commands/workflow/workflows.ts, .bkit/core/.bkit/workflows.md)
DONE — TASK 13: failure-handover row when Git hides untracked files — recordFailureHandover uses ownWrite (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — TASK 14: heading time in one fixed form — ISO UTC without zero milliseconds; one log line for a failure-handover row with no readable time (.bkit/core/engine/commands/workflow/workflows.ts)
NOTE — packed run repeated after group 5, packed from 432e1b7a7 (run by the orchestrator): pack, install --claude, upgrade, check, workflows start, fail, handover and input all exit 0, with `status.showUntrackedFiles=no` in the consumer; workflows.js sha256 7b35e46c15f14b5ca5245cc2cc1b15c3a32cb03e9f00d38e8aa5c95a6b644e80 in both the installed package and dist/. Seen: the first handover gets its row; after `locks acquire` and `workflows fail` with that token and no start row, the input leaves out the earlier text and holds the new handover once it is recorded; the heading keeps the form 2026-12-31T00:17:46Z
