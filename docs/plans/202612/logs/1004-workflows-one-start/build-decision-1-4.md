Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1004-workflows-one-start-plan.md

**Q1 — Task 16 C2-4 [.bkit/core/engine/commands/workflow/workflows.ts:768]:** When a ship prompt says where the code should go, for example `/bkit-ship #101 to release/2.0`, should ship treat `release/2.0` as the merge target and ignore it? Today ship takes it as the branch to ship, because its name contains a slash. Two sentences of the manager's rule for group 3 disagree here: a word after `to`, `into` or `onto` is the merge target "whatever its name is", but "names with a slash stay as they are". The reviewer recommends that the merge-target rule also covers names with a slash, and that `branch={name}` stays as it is.
A) Accept — the item is recorded as accepted and the build moves on; ship keeps shipping the branch named as the merge target
B) Fix now — one more fix round runs before the build moves on; ship ignores a merge target with a slash and ships the issue's own branch
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — two decided sentences give opposite results, and only the person who wrote them can say which one wins
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2027-01-01):

> Q127 B
