Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1127-build-agents-read-plan.md
Group: 5
Verify attempt: 1

**Q1 — Task 17 — Word ceiling raise:** Tasks 17 and 18 push the prompts over the word ceiling again: 86,200 words against 86,150, over by 50 (`bkit-build-plan-gaps-remediate.md` +19, `bkit-build-install-skills.md` +15, `bkit-build-plan-tasks.md` +8, `bkit-build-plan-tests.md` +8). Task 17's 15 words restore the "Never accept an unverified personal repo" rule. Only you raise the ceiling, with your own `pnpm bkit:text:ceiling update --reason "..."`, and no other text is trimmed to fit. How should the build go on?
A) Accept — the item is recorded as accepted and the build moves on; the ceiling check and its test keep failing until you raise it, so the gates fail on it
B) Fix now — you run the ceiling update in the worktree first, then one more fix round re-checks Task 17 before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can raise the word ceiling or accept a verify gap
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q2 — Task 18 — `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` — Sensitive files:** Task 18 already changed this sensitive prompt: in Holistic mode, the final fix pass across all groups, the fix agent now reads its skills from the gap's group brief (`Skills to read`), whose paths the engine has checked, instead of the raw `Skills by Group` list in `build-install-skills.md`. The plan's approvals for this file cover only Tasks 11 and 13, so this change has no approval yet. Approve it?
A) Accept — the item is recorded as accepted and the build moves on without approving the change
B) Fix now — you approve this exact change; it is added to the plan's `Sensitive-file changes`, and one more fix round re-checks Task 18 before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q3 — Task 18 — `.bkit/core/workflows/bkit-build.md` — Sensitive files:** The prompt now tells the Holistic fix agent to read the group brief, but the workflow never hands it one. Step 10 sub-step 9's `Read:` line (`.bkit/core/workflows/bkit-build.md:1065`) still supplies `build-install-skills.md` and no `build-brief-{group}-{n}.md`, so the raw list still reaches the agent. The fix edits that sensitive line to supply the group briefs instead. It also takes over the Task 4 test `bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md`, which asserts the old line. Approve that change?
A) Accept — the item is recorded as accepted and the build moves on; the Holistic agent's inputs stay as they are
B) Fix now — you approve this exact change to the `Read:` line; one more fix round makes it, with the Task 4 test taken over, before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q4 — Task 18 — Stale decision row:** The decision row `1127-build-skills-read-by-path-via-brief` (`docs/decisions.jsonl:801`) still says the Holistic fix agent reads skills from `build-install-skills.md`. The row needs a corrected copy appended, but no build agent may write a decision row (`KIND_WRITERS` at `.bkit/core/engine/ledgers/telemetry.ts:442`), so the fix round could not change it. Accept it for now and leave the correction to the agent that updates decisions?
A) Accept — the item is recorded as accepted and the build moves on; the row is corrected later by the decisions updater
B) Fix now — one more fix round runs before the build moves on
Recommended: A) Accept — step 3: `.bkit/core/engine/ledgers/telemetry.ts:442` lets no build agent write a decision row, so another fix round cannot change it
Default if unanswered: the run waits for you; taken as A when nobody can be asked

Owner (2026-12-26):
> Q146 B, Q147 B, Q148 B
