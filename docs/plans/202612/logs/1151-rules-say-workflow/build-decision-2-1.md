Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1151-rules-say-workflow-plan.md
Group: 3
Verify attempt: 1

**Q1 — Task 6 [`.bkit/core/workflows/bkit-build.md`]:** The new rule for a gap the fix step refused as "forbids it" passes its test, but the workflow text now totals 56709 words, 20 over the plan's limit of 56689. The limit only reads as broken because you raised the workflows ceiling in `scripts/gate/bkit-text-ceiling.json` (56689 to 56709, commit 5d734586f). The only other way to fit is trimming shared clauses or wording outside Tasks 6-7, which is ruled out, so the fix round refused to change any file. Accepting records that the raised ceiling is the intended outcome.
A) Accept — the item is recorded as accepted and the build moves on; the ceiling stays at 56709
B) Fix now — one more fix round runs before the build moves on; tell me the direction, since the wording cannot shrink without cutting text that is not part of Tasks 6-7
Recommended: A) Accept — the overage is exactly the amount you raised the ceiling by, and nothing else is wrong with the task.
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q2 — Task 7 [six fix prompts]:** The reworded opt-out guard line is in all six fix prompts and its test passes, but the prompt text now totals 79615 words, 25 over the plan's limit of 79590. Same cause: you raised the prompts ceiling in `scripts/gate/bkit-text-ceiling.json` (79501 to 79615, commit 5d734586f), and the fix round was told not to trim shared text, so it changed nothing.
A) Accept — the item is recorded as accepted and the build moves on; the ceiling stays at 79615
B) Fix now — one more fix round runs before the build moves on; tell me the direction, since the wording cannot shrink without cutting text outside Tasks 6-7
Recommended: A) Accept — the overage is the ceiling raise you made, and the guard wording itself is verified.
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q3 — Task 8 [`scripts/gate/bkit-text-ceiling.json`]:** The plan said the ceiling may only be lowered, never raised. Both ceilings were raised, by you at a terminal, because Tasks 6-7 could not fit otherwise. The `Fix code not gates` rewording itself is in place and tested. Accepting records that the raise was your decision.
A) Accept — the item is recorded as accepted and the build moves on; the raised ceilings stay
B) Fix now — one more fix round runs before the build moves on; tell me the direction, for example lowering the ceilings again, which would put the text back over them
Recommended: A) Accept — the raise is your own act, and undoing it would fail the ceiling check.
Default if unanswered: the run waits for you; taken as A when nobody can be asked
