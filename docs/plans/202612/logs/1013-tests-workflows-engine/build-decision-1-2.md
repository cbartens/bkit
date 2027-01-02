Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1013-tests-workflows-engine-plan.md

**Q1 — Task 6 C2-1 [.bkit/core/engine/commands/workflow/counters.ts:950]:** Should bkit count a fix round as progress when some failing cases that share one test name are gone, although one new test fails too? The second review found two such problems where the first found one (1->2). Today a round that goes from three failing cases to two reads as worse, and bkit recommends stopping, although at least one earlier failure is gone.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 7: the owner's decision 1013-fix-round-progress-is-any-earlier-failure-gone counts a round as progress when an earlier failure is gone, and the change stays in `counters.ts` and its test, which the owner approved for this issue
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 7 C2-2 [.bkit/core/engine/commands/workflow/counters.ts:954]:** Should bkit say that it cannot judge progress when the round before recorded no failure count and no source code changed since? The second review found two such problems where the first found one (1->2). Today that round reads as stuck, and bkit recommends stopping without a count to compare with. The plan asks for both answers in different places, and the owner's recorded decision asks for "cannot judge".
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 7: the owner's decision 912-unknown-count-is-an-unknown-trend never recommends stopping on a missing count, and the change stays in `counters.ts` and its test, which the owner approved for this issue
Default if unanswered: the run waits for you; taken as B when nobody can be asked
