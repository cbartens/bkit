Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1335-plan-review-ignores-plan.md
Group: 1
Verify attempt: 1

**Q1 — Task 2:** One planned test still fails, but only because the test checks too much. After a resume, it requires the whole run record to stay byte for byte unchanged, and a resume correctly adds one session line. The code behaves as planned, and no code step may edit a planned test. Fix it now by letting the tests step take over the test so that it checks only the saved plan setting? Test: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `new and resumed plan runs freeze ask independently of package edits and headless override`, line 1498. Last fix attempt: BLOCKED, because the failing check is in the planned test itself and a code step may not edit a planned test.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: accepting leaves a failing test in the build, which is incorrect and breaks `Completeness over shortcuts`
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 3 — .bkit/core/workflows/bkit-ship.md — Sensitive files:** Removing ship's confirm-or-reject question also removed ship's only copy of a shared sentence. The sentence tells the workflow to state, in plain English, what the owner must decide, what each option does and why one is recommended. The build added it to ship's merge question instead, and to every rendered ship copy. The approved change for this file covers only removing the question and adding the list-and-defer step. Do you approve keeping this sentence in the merge question? The sentence is the shared clause `workflow-question-plain` in `.bkit/instructions.md`, which lists every workflow except `bkit-auto` as a place it must appear. The alternative is taking ship off that list, which also changes a sensitive file.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q3 — Task 5:** Task 5 is done only when a new version of the manager prompt has been posted on #260 and read back from GitHub. The new prompt is ready, but posting it needs your separate permission, which nobody has given. Accept Task 5 with the post still waiting for that permission? The prompt is in `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-next.md`, and `manager-prompt-readback.md` records `Status: publication blocked, not done.`
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can authorize posting on #260
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q4 — Task 5:** Task 5 also requires proof that the full test gate passed and that a fresh scratch install of the built tool matches the test matrix. Neither has been run yet. Add a fix task now that installs the built tool into a fresh scratch project and records what it shows? The full gate, `pnpm bkit:gate:static-unit-integration`, runs on the whole build at Step 12 either way.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: accepting drops the scratch-install check from Task 5's DONE WHEN, a shortcut `Completeness over shortcuts` forbids
Default if unanswered: the run waits for you; taken as B when nobody can be asked

Owner (2026-12-25), in the manager chat, relayed by the manager (the manager numbered Q2 as Q138 and Q3 as Q139):

> Q138 A
> Q139 B
