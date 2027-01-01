Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1305-compaction-re-read-plan.md

**Q1 — Task 19 C1-1 [.bkit/core/hooks/session-rules-advisory.js:13]:** A build that was told not to publish can lose that setting when its chat is compacted, and then push its branch and open a PR. How should this build deal with it? The new message tells the agent to carry on without first running Steps 1-2 again, but only Step 2 of `/bkit-build` works out whether the run may publish, and only Step 2 says that an owner question is still open. The agent then depends on its summary for both. This was not seen in a live chat. On a copy of this run's log, `status resume` prints no publish value and no status row stores it. Any fix changes `.bkit/core/workflows/bkit-build.md` or the engine, which is more than the owner's decision `1305-reminder-text-only-on-three-hosts` allows ("Only the text of the two existing constants changes"). Task 20 is the same gap seen from the push side, and its fix also changes `bkit-build.md`.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on; say which fix: a line in the **Resume** rule that has a compacted chat run Step 2's `status route` block and look for an open question without taking the lock again, or `status resume` printing both values
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — every fix goes beyond the recorded scope decision, so the owner decides
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2027-01-01):

> Q126 B.1
