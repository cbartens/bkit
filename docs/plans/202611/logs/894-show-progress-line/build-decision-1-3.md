Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202611/894-show-progress-line-plan.md

**Q1 — Task 4 C1-1 [.bkit/core/engine/commands/workflow/latest-progress.ts:31]:** When a paused build goes on after another workflow ran for the same feature, whose progress should the manager see? Today the manager sees the other workflow's finished line, for example `100% · Step 8/8 Close Workflow`, while the build is still working. That follows your decision on #894, which takes the line from the run that started last, and a continued build does not count as a new start. But the plan also promises that a restarted run shows its percentage from before the stop. None of the 202 run logs kept in the repo holds this order, so it is rare. I repeated it with a made-up log, and the wrong line came out.
A) Accept — the item is recorded as accepted and the build moves on; in this rare order the manager sees the wrong line until the build ends
B) Fix now — one more fix round runs before the build moves on; the line then comes from the run with the newest start or finished step, which changes the words "the run that started last" in your decision and in the plan
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — the finding sets your recorded decision against a promise of the plan, and only you can change either
Default if unanswered: the run waits for you; the run stops when nobody can be asked
