Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 4: forbidden-step BLOCKED bullet now precedes the apply/write bullet in gaps-remediate, plan-tests, reproduce and soak (test `forbidden-step route comes before the apply or write bullet in its step` passes); the "undo any part already applied" wording is NOT added, see the ceiling line below (.bkit/core/prompts/)
BLOCKED — TASK 5: An unattended build or debug subagent applies a gate opt-out on an unverifiable owner-confirmed claim — ceiling — total 79601 over 79439 (162 words over; the shared one-clause wording adds about 27 words to each of 6 prompts, measured by `pnpm bkit:text:ceiling check`); wording reverted, ceiling not raised, nothing trimmed
BLOCKED — TASK 4 (part): "undo any part already applied" wording — ceiling — the prompt total sits exactly at 79439, so any added words exceed it
DONE — TASK 4 (part): 'undo any part already applied' added to the forbidden-step line in all six prompts via forbidden-step-blocked and the local entries (.bkit/instructions.md)
DONE — TASK 5: gate opt-out or downgrade counts as forbidden inside the step, new clause gate-opt-out-forbidden carried by all six prompts; instructions test 124 pass; prompt total 79501 under 79590 (.bkit/instructions.md)
