Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1127-build-agents-read-plan.md
Group: 3
Verify attempt: 1

**Q1 — Task 11 — Word ceiling raise:** Task 11's new instructions push the shipped text over its word ceiling: prompts by 65 words (86,107 against 86,042, from the four build prompts) and workflows by 13 words (58,577 against 58,564, from the Gate 6 split in `bkit-build.md`). The plan says only you raise the ceiling, with your own `pnpm bkit:text:ceiling update --reason "..."`, and that no other text is trimmed to fit; until then `pnpm bkit:text:ceiling check` exits 1 and Task 11 cannot be ticked. How should the build go on?
A) Accept — the item is recorded as accepted and the build moves on; the ceiling check still fails until you raise it, and the holistic gate and pre-push will fail on it
B) Fix now — you run the ceiling update in the worktree first, then one more fix round re-checks Task 11 before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can raise the word ceiling or accept a verify gap
Default if unanswered: the run waits for you; the run stops when nobody can be asked
