Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1234-owner-answer-chat-plan.md
Group: 4
Verify attempt: 2

**Q1 — Task 9:** A planned test for the owner-answer verdicts crashes before it checks anything, because its new Cursor lines use a helper before the line that loads it. The code it tests already gives the right answer. Fixing the test means editing a planned test, which the code steps may not do, so it needs its own fix task. Do you want a fix task that moves the helper's load above its first use, in `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: a planned test that crashes proves nothing, so accepting it would leave Task 9 unproven
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 11:** Cursor's Allow prompt for an owner answer still says "confirm this production command", because the headline is fixed text in `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`. You approved changing that file for this headline alone on 2026-12-20. Do you want a fix task that gives an owner answer its own headline in that file's `case "ask"`, and changes nothing else there?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 2: you already approved exactly this change, and the planned test still fails without it
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 9:** Two docs still describe the old owner-answer behaviour. The Guardrails row in `.bkit/core/.bkit/prompts.md` says the prompt fires in every mode on Claude and Cursor and counts eight rows. The `guardrails-decisions-owner` entry in `.bkit/instructions.md` leaves Cursor out of the hosts that refuse in a bkit-manage run. Do you want a fix task that brings both in line with the current behaviour?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: docs that contradict the code are a regression, and agents act on them
Default if unanswered: the run waits for you; taken as B when nobody can be asked
