Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1178-plans-carry-issue-plan.md
Group: 3
Verify attempt: 2

**Q1 — Task 4:** Should one more fix round teach the plan scope checker to accept a `pulled in` row? The plan writer must now keep a `pulled in` row for an issue `Out of Scope` item that plan work needs. But the scope checker still says every `Out of Scope` row must be `Exempt`, and that required work parked out of scope is `CRITICAL`. So it flags each `pulled in` row as `CRITICAL`, and the plan update step, which applies every `CRITICAL`, then drops or flips the row the writer was told to keep. The fix lets step 11 of `.bkit/core/prompts/bkit-plan-scope-check.md` accept a `pulled in` row that names what needs it. The change goes through the sentence's `.bkit/instructions.md` entry, then `pnpm instructions:sync` and the mirror upgrade. Prompts sit exactly at the word ceiling (79483), so any added words need an equal cut elsewhere.
A) Fix now — one more fix round runs before the build moves on
B) Accept — the item is recorded as accepted and the build moves on
Recommended: A) Fix now — the gap is fixable and inside the goal: without it the plan review removes the rows Task 4 tells the writer to keep
Default if unanswered: the run waits for you; taken as A when nobody can be asked

Owner (2026-12-07):
> Run it: decisions apply --by=owner --fix-task=Q1=6 on build-decision-1-2.md. This is my own answer.
