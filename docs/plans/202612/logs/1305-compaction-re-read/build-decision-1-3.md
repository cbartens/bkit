Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1305-compaction-re-read-plan.md

**Q1 — Task 21 C2-1 [.bkit/core/workflows/bkit-build.md:751]:** A finished build on the owner's computer that was allowed to publish can end as "Built locally, not published", with no PR. Should this build fix that now? It needs three things together: the chat is compacted in the short time after the run is closed and before its PR is opened, the summary loses the publish setting, and the run is a local one. By then the close has deleted the saved prompt, so the new section cannot read the setting and takes "not published" for every local run. No work is lost: `/bkit-ship` can still publish the branch. A reviewer showed the steps with commands in a throwaway repo, not in a live chat. The fix reads the answer from the run's own closing row (`workflow-done`, `ending`) first. In-goal findings by round: 2->2. The fix adds workflow words, and 3 of the 250 words the manager may approve for this issue are left, so `Fix now` also needs a word-limit approval.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: the rule `Finish over deferrals` keeps in-scope work in the build, and only LOW findings may be deferred
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 22 C2-2 [.bkit/core/workflows/bkit-build.md:195]:** A cloud build that fails after a compaction can lose all its work without saying so. Should this build fix that now? It happens when the summary loses the publish setting and the run then fails before its first push. The failure steps treat an unknown setting as "do not push", so the commits and the failure record stay in a cloud machine that is thrown away. A reviewer showed the missing push with commands in a throwaway repo, not in a live cloud run. The fix has the failure steps read the setting again before they start, because their first command deletes the saved prompt. A read that fails leaves the setting unknown, pushes nothing and goes on. To stay inside the files already named, the fix runs only `status route` there and not `runtime assert`, which `.bkit/workflows.md` rules out in the failure steps. In-goal findings by round: 2->2. This fix also adds workflow words and needs the same word-limit approval as Q1.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: the rule `Finish over deferrals` keeps in-scope work in the build, and only LOW findings may be deferred
Default if unanswered: the run waits for you; taken as B when nobody can be asked
