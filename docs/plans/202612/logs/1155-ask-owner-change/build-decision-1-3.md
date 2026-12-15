Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1155-ask-owner-change-plan.md

**Q1 — Task 22 [.bkit/core/workflows/bkit-build.md:1234]:** When the final test suite fails and the build's failure-remediation pass needs to edit a sensitive project file (even one the plan already approved), the build currently passes no approved sensitive-file list to that remediation pass and its test-failure pause writes no item questions, so the edit blocks and loops forever. Fixing this requires choosing a workflow contract: either (1) pass plan-approved sensitive-file entries into Step 14 (`@bkit-debug-failure-remediate`) and extend the test-failure pause (`TESTS_LOOP` / `From: tests` in `bkit-build.md` and `decisions.ts`) to carry sensitive-file items, or (2) pass plan-approved entries into Step 14 and add a second in-session owner question between Step 13 and Step 14 (with headless runs going to the Failure Path). How should the build handle this architectural gap in `.bkit/core/workflows/bkit-build.md:1234`?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — choosing between extending the build's single Decision Pause surface or adding a second in-session owner question changes a workflow contract (`bkit-build.md` Steps 13-14 and `.bkit/core/.bkit/workflows.md`) and requires your direction
Default if unanswered: the run waits for you; the run stops when nobody can be asked


Owner (2026-12-15):
> #1155 Q1: B (Fix now — Option 1: pass plan-approved sensitive-file entries into Step 14 and extend the TESTS_LOOP / From: tests pause to carry sensitive-file items).
