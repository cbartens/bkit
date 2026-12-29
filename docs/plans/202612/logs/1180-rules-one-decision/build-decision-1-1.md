Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1180-rules-one-decision-plan.md
Group: 1
Verify attempt: 2

**Q1 — Task 2 [`scripts/gate/bkit-text-ceiling.json`]:** Task 2's done-when line requires `pnpm bkit:text:ceiling check` to pass, and it fails. The new shared `decision-order` wording is copied into 20 prompts, so the prompts folder now holds 84303 words against a ceiling of 79385 (4918 over). The largest growths are `bkit-plan-generate.md` (+282) and `bkit-audit-generate.md`, `bkit-design-generate.md`, `bkit-design-update.md` and `bkit-plan-review-1.md` (+251 each). The plan's runbook § Instruction meter forbids raising the ceiling or cutting unrelated wording to make room, and sends the overrun to you. Raising the ceiling is owner only (`node scripts/gate/bkit-text-ceiling.mjs raise --reason "<why>"` in a terminal). Tasks 1, 3, 4 and 5 are done and verified.
A) Accept — the item is recorded as accepted and the build moves on with the ceiling check still failing
B) Fix now — one more fix round runs before the build moves on; name the direction: (a) you raise the ceiling yourself with `raise --reason`, then the round re-checks; (b) shorten the carried `decision-order` wording; (c) carry it in fewer prompts
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — no step decides: the plan reserves the ceiling to you, and raising it is owner only. Step 6 (goal: Fewer tokens) favours (b) or (c), step 6 (goal: Quality code out) favours keeping the wording where agents decide, so the goals pull apart.
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-10):
> B - BUT make sure authoring.md rules followed and wording is a dense and token efficient as possible and then give me script to execute to raise ceiling
