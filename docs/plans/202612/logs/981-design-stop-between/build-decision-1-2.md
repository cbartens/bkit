Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/981-design-stop-between-plan.md

**Q1 — Task 7 C1-1 [.bkit/core/workflows/bkit-design.md:701]:** May a design or plan run still end as landed when its document is not on `dev`? The signed plan treats every exit 18 of the landing command as "landed, with a warning". One rare case of exit 18 is different: the command looked for the document on `dev` and did not find it, or could not read the merge commit it was given. The run would then set the next label, post links to a file that is not there and show the finished summary. It can happen when the pull request is merged through the GitHub tools instead of `gh`, a wrong merge commit is passed back, and `gh` cannot be asked about it. Before this build, that case ended as a failed run. A reviewer found this by reading the code, and no run has shown it. A fix needs your word, because it changes what the signed plan says about exit 18. The smallest fix needs no new exit code: this one case ends with the existing exit 17 (the landing stopped), so the run fails as it did before, and every other exit 18 still counts as landed.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on; without another direction from you, this one case ends with the existing exit 17
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — the signed plan says every exit 18 counts as landed, so only you can narrow it; B closes the gap without a new exit code
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2027-01-02):

> Q148 B.1

The manager of run #1147 relayed this answer and wrote it into TASK 7 of the plan.
