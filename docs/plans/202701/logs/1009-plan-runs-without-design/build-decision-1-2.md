Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202701/1009-plan-runs-without-design-plan.md

**Q1 — Task 5 C2-1 [.bkit/core/engine/commands/workflow/workflows.ts:873]:** Should this build also fix what happens when the first fetch of `dev` fails? Today the start of a plan run then goes on with the old copy of `origin/dev`. It says that there is no design, and the plan is written without it. A second start in the same session does not fetch again. The review reproduced this (severity `MEDIUM`; in-goal findings went from 1 in round 1 to 2 in round 2). The fix tries the fetch once more, does not record a failed fetch as done, and adds one line that says `origin/dev` could not be fetched when no design was found. The fetch code is shared, so the retry reaches the start of every workflow. It changes only `workflows.ts`, its test file and the rebuilt `dist/`, and adds no flag and no exit code.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 4 (goal: Quality code out): a short network failure must not give a plan without its design, which is the fault that this issue removes
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 6 C2-2 [.bkit/core/engine/commands/workflow/workflows.ts:1204]:** Should this build also fix the empty log folder that a failed start leaves behind? After a start that could not reach `origin`, that folder stays in the current month. The next start finds the design but writes the plan to the current month folder instead of the design's. Once local `dev` has caught up, each start stops with exit 7, because the feature then has two month folders. The review reproduced this (severity `MEDIUM`). The fix removes the folder after a failed start, only when it is empty; a folder with any file in it stays. This too is shared by the start of every workflow. It changes only `workflows.ts`, its test file and the rebuilt `dist/`, and adds no flag and no exit code.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 4 (goal: Runs finish unattended): without it, a failed start leads to a stop that someone must repair by hand
Default if unanswered: the run waits for you; taken as B when nobody can be asked
