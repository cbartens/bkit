Question: UNPROVEN
From: summary
Pause step: 15
Plan: docs/plans/202612/1192-feature-fix-loops-plan.md

**Q1 — Task 4 — .bkit/core/engine/commands/workflow/decisions.test.ts :: decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds:** This planned test did fail before its code existed, for the reason the plan names: the build recommended `Stop` where it should recommend `Try again` with a stronger model. Merging `dev` then changed one expected text in it from `step 2:` to `step 7:`, because `dev` renumbered the decision steps, so the recorded failure no longer matches the test line for line. An independent reviewer judged the current test just as strict (`HISTORY_EQUIVALENT`). Accept it? Write reason; owner waivers write TEST EXCEPTION.
A) Accept — the item is recorded as accepted and the build moves on
B) Stop — the run stops and hands over; the next run resumes here
Recommended: A) Accept — step 6: the test failed first for the planned reason and is just as strict now, so stopping costs time and adds no proof
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q2 — Task 4 — .bkit/core/engine/commands/workflow/decisions.test.ts :: decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop:** This planned test checks that a resumed pause keeps its "raised tier" wording, and that the debug fix loop recommends `Try again` while its runtime-debugging loop still recommends `Stop`. It passes today, but nobody has seen it fail for those reasons. An early version failed at its first check, before it reached them, and the last recorded check before the code found it already passing. Replaying it against the old code could not load the test, so that proves nothing either way. The reviewer left it to the owner (`OWNER_REQUIRED`). Accept it? Write reason; owner waivers write TEST EXCEPTION.
A) Accept — the item is recorded as accepted and the build moves on
B) Stop — the run stops and hands over; the next run resumes here
Recommended: A) Accept — step 6: the test checks the exact wording and recommendations and passed in the full Step 12 run, and stopping would not produce the missing early failure
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q3 — Task 9 — .bkit/core/engine/commands/workflow/decisions.test.ts :: decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop:** This is the same test as Q2, listed again because Task 9 took it over. Task 9 only corrected a wrong expectation in the test: a valid resumed check should exit with `0`, not with the error code `EXIT_BAD_DECISION`. No product fault was involved, so there was no early failure to record. The reviewer left it to the owner (`OWNER_REQUIRED`). Accept it? Write reason; owner waivers write TEST EXCEPTION.
A) Accept — the item is recorded as accepted and the build moves on
B) Stop — the run stops and hands over; the next run resumes here
Recommended: A) Accept — step 6: the task repaired the test and not the product, so no early product failure can exist and stopping cannot add one
Default if unanswered: the run waits for you; taken as A when nobody can be asked

Owner (2026-12-29), Q2 and Q3, given in the manager's chat as Q238 (https://github.com/cbartens/bkit/issues/1192#issuecomment-8172284181):
> Q238 A because the test catches every fault it was planned for

Proof that the test fails for each planned fault: `build-unproven-break-proof-1.md` in this folder.
