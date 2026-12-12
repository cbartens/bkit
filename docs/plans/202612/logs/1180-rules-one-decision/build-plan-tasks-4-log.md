Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 13: ask:false Stop resume asks the owner — open-decision.ts fold ignores the automatic loop Stop in a live session; counters.ts grant accepts an owner answer (ask-off kept otherwise); build, debug and ship prose and workflows.md updated
DONE — TASK 14: decisions counts exit 6 routed to fix-and-retry — bkit-build.md step 2 and the resume rewrite
DONE — TASK 15: earlierUsedUpPause counts only rows after the run's last build workflow-started row (decisions.ts)
DONE — TASK 16: decided.by comes only from a verified --invocation writer (ledgers.ts); internal owner confirm passes decidedBy owner
DONE — TASK 17: a decision row without --invocation is refused; build Decision Pause accept, bkit-plan-update, bkit-debug-failure-remediate pass --invocation; workflows issue the invocations; ledgers.test.ts and workflow-shape.test.ts updated
BLOCKED — bkit:text:ceiling: prompts over by 9 words (bkit-plan-update.md +5, bkit-debug-failure-remediate.md +4); workflows over by 182 words (bkit-build.md +69, bkit-debug.md +48, bkit-plan.md +37, bkit-ship.md +28); ceiling file not edited
DONE — local checks: pnpm build passes; oxlint --deny-warnings clean on the changed .ts files; the six named test groups pass (ledgers.test.ts 165 of 165 after the last edit)
NOTE — restored the three planned ledgers.test.ts tests (append records step and goal in decided; real ledger append refuses supplied attribution without changing bytes; real appended decision revisions reach only their run summary after resume) to recorded blob b4ae399367a176ca3b7428275a0dbdb818152971; they fail against the new --invocation refusal and takeover tasks 18-20 rewrite them; other ledgers.test.ts edits kept
