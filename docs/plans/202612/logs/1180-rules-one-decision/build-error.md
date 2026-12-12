Step 10 sub-step 8: `counters route --name=HOLISTIC_ATTEMPT --point=build.holistic` exited 1 (value 3, max 2, ask false, grants 0, next failure-path).

Holistic verification attempt 5 (`build-plan-verify-holistic-1-5.md`) returned CONCERNS with 2 fixable gaps, both in the plan's Derived Test Matrix, and no holistic fix round is left:

1. TASK 25: the matrix row at plan line 138 names `a standalone invocation named for a shipped subagent carries that agent` (`status.test.ts`), which no test has and which contradicts TASK 25's DONE WHEN. The planned test is `a standalone invocation named for a shipped subagent without --agent is refused` (`status.test.ts:2060`), and it passes.
2. TASK 24: the planned test `the decisions corrector reports a stale owner decision as a finding and writes nothing` (`agent-wording.test.ts:415`) has no matrix row.

Both came from the task-block edits in `1c569f428`, which updated TEST FIRST lines but not the matrix. The code meets TASK 24 and 25's DONE WHEN; 1786/1786 tests across 15 files pass.
