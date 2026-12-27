Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1127-build-agents-read-plan.md

**Q1 — Task 13 C1-2 [`.bkit/core/prompts/bkit-build-plan-tasks.md:94`]:** The three code-writing agents skip any skill that their log already records as read. A re-run after a turn-limit handover, a retry after a red-test report, or a later fix round starts a fresh agent with no memory, so that agent writes code without ever opening the skill, while the log and `build-summary.md` still say it was read. The plan's Edge Cases table, which you confirmed, asks for this skip to save tokens, so no agent can change it. Should a fresh agent re-read its briefed skills?
A) Accept — the item is recorded as accepted and the build moves on; fresh agents keep skipping skills an earlier agent read, saving tokens
B) Fix now — one more fix round runs before the build moves on: each fresh agent re-reads its briefed skills and logs each read once per invocation, and the Edge Cases row, the shared `build-skill-reads` wording in `.bkit/instructions.md` and the three writer prompts change to match
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — the skip is in a plan row you confirmed, so only you can change it
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-25):
> Q140 B
