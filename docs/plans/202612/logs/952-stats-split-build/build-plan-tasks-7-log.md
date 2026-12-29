Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 23: bkit workflows fail after a prior finished run inherits the previous run's workflow-started timestamp and rows, fabricating cross-run durations/timings and overwriting the earlier failed outcome row — gated failState and appendFailedOutcome on an in-progress workflow-started row preceding the new workflow-failed event (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — TASK 24: appendTestSpan checks containment against cwd instead of the git checkout root, silently dropping test-span rows from subdirectory invocations (bkit branches push), and pushOwnCommits omits rec.fid on shared branches — validated appendTestSpan against checkout root and passed top/fid in runPush and pushOwnCommits (.bkit/core/engine/commands/workflow/junit.ts, .bkit/core/engine/commands/workflow/branches.ts)
BLOCKED — TASK 25: test `.bkit/core/engine/commands/workflow/junit.test.ts` `underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files` — line 435 asserts `expect(dbLock.lock).toBeNull()`, which `classifyLockOutcome` (`lib.ts:247`, return type `LockOutcome = "gate" | "lock-wait" | "could-not-run"`) cannot return; requires planned-test rewrite to `expect(dbLock.lock).toBe("gate")`. Production gating implemented in junit.ts, branches.ts, tests.ts, tests-changed.ts, and tests-base.ts.
DONE — TASK 26: ending: "failed" outcome rows with time: null fall through to the non-failed parentSha key in bkit-harvest.mjs outcomeKey and runCheck, overwriting done outcomes and corrupting runCheck counts — namespaced all ending: "failed" rows under failed in outcomeKey and checkKey using time.start ?? run.parentSha (scripts/harvest/bkit-harvest.mjs)
DONE — TASK 27: timeBlock and stepsBlock leave run start/end unanchored in splitTimeWindow, misclassifying single-event Claude Code runs as 100% idle (activeSpans: []) and active start/close tails within IDLE_GAP_MS as idle — added runBounds anchoring for non-empty chatTimestamps in splitTimeWindow and wired shared run bounds in timeBlock and stepsBlock (.bkit/core/engine/commands/workflow/time-split.ts, .bkit/core/engine/commands/workflow/run-facts.ts)
