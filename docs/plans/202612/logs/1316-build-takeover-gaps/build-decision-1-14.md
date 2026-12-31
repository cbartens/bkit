Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1316-build-takeover-gaps-plan.md
Group: 6
Verify attempt: 1

**Q1 — Task 18:** Should a new task change how bkit marks a quoted plan heading, and change the one planned test that expects the present mark? Today bkit puts a backslash before the line. The line then no longer counts as a heading, so the plan check takes it and the lines below it for accepted conditions, and it refuses a plan that lost nothing. The new mark is a second space after `##`: the line stays a heading and still differs from bkit's own. The change is one line plus its comment in `.bkit/core/engine/commands/workflow/workflows.ts`, and one assertion of `a plan that quotes its own input heading keeps its whole section` in `.bkit/core/engine/commands/workflow/workflows.test.ts`. The fixer made no change, because a code step may not rewrite a planned test. In a scratch copy the three failing cases went from 1, 3 and 1 wrong refusals to none, and a criterion that was really lost was still reported.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 4 (goal: Quality code out): this build brought the fault in, and it can stop a build on a plan that kept every condition
Default if unanswered: the run waits for you; taken as B when nobody can be asked
