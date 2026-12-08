Question: VERIFY_GAPS
From: holistic
Pause step: 10
Plan: docs/plans/202612/1151-rules-say-workflow-plan.md
Holistic attempt: 4

**Q2 — Integration of Task 6 and Tasks 9 and 11 [`.bkit/core/workflows/bkit-build.md`]:** The new guard in the build fix prompts adds an opt-out only when the recorded `Fix now` is titled with the exact file and rule, but the rule that writes a `forbids it` decision item never says the file and rule go in the item's title, so the item is titled `Task {N}` and a correct `Fix now` would be refused. The fix puts the file and rule in the title for that item. The workflow text is exactly at its 56709-word ceiling, so the fix must trim words that #1151 itself added, and it must restore the unchanged sentence in the Owner decisions rule that the last fix round shortened (the holistic gate failed `workflow-shape.test.ts:1457` on it). Nothing here needs a ceiling raise unless the trimming cannot fit.
A) Accept — the item is recorded as accepted and the build moves on; a `forbids it` item stays titled `Task {N}`
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — without it the opt-out guard can never accept a valid answer, which defeats the point of #1151.
Default if unanswered: the run waits for you; taken as B when nobody can be asked
