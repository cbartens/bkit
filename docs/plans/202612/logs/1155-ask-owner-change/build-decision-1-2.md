Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1155-ask-owner-change-plan.md

**Q1 — Task 8 [`.bkit/core/prompts/bkit-build-plan-convert.md:35`]:** When build has no plan, or newer issue comments arrive, the convert step fills the plan's `Sensitive-file changes` list from the issue text and comments. Anyone who can comment can write there. So a comment asking for a CI workflow change becomes an "approved" change, and build makes it without asking you. The plan chose to copy the list from the issue, so only you can change that. Two directions fit: convert always writes `None`, so every sensitive change on the convert path reaches you as a `BLOCKED` gap; or convert copies entries only from an existing plan you already confirmed, never from issue or comment text. Task 10 is the mechanical fix for the same hole, so a `Fix now` here and Task 10 land together. Which should the run do?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on; say which direction (convert writes `None`, or copies only from a confirmed plan)
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — the plan chose this behaviour, so changing it is your decision
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q2 — Task 9 [`.bkit/core/workflows/bkit-debug.md:534`]:** A debug run in soak mode (the step-by-step instrument-and-fix loop for failures with no known cause) never asks the sensitive-file question. Soak skips the step that asks it. So a soak fix that needs a CI file is blocked on every attempt, and the run can never finish. Only you can say where soak should ask. Two directions fit: ask before each soak round, from the newest diagnosis; or ask after a soak round logs a `Sensitive files: {file} not approved` block, then run that round again with your answer. Task 16 (an approval carried into soak unseen) is fixed by the same change. Which should the run do?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on; say where soak asks (before each round, or after a round logs a block)
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — where debug stops to ask the owner is a process change only you can make
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-14):
> Q1: B — copy entries only from a plan I confirmed; write None when there is none. Q2: B — ask after a soak round logs a block, then rerun that round. Sensitive-file list: none.
