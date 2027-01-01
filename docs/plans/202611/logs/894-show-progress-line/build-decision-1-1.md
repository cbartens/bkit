Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202611/894-show-progress-line-plan.md

**Q1 — Plan review:** May the build start from this plan, with the protected edits listed below? A build will show its progress line when a task group starts, and the new command `bkit status progress` will print a run's newest line, which the manager reads before each report. Two points to know first. One: the plan check required two lines under "Open Questions & Assumptions", which repeat decisions you already made on this issue; no other line of the plan changed. Two: the tasks also edit three files that the list does not name, and an Accept does not approve them as protected edits. They are `.bkit/core/engine/commands/lib.ts` (Task 1: `status progress` adds no row to the run log it reads), `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` (Tasks 2 and 3: two new tests, no existing test changes) and `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` (Task 2: regenerated from the changed step). The build reads them as ordinary engine and test files that the tasks name. If you count one as protected, say so with your answer.
Sensitive-file changes:
- `.bkit/core/workflows/bkit-build.md`: Step 7 sub-step 2 shows the group start line instead of discarding it. Nothing else in the file changes.
- The five `manage` files that Task 3 lists: § Reports and finish, item 2 and **Output format** item 3. Nothing else in them changes.
- The entry in `.bkit/instructions.md` and the installed copies of the build workflow, written by the sync and upgrade commands.

Accept also approves these sensitive-file changes.
A) Accept — the plan and its sensitive-file changes are approved, and the build starts
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked
