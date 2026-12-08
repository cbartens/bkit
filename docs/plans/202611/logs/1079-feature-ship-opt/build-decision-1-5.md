Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202611/1079-feature-ship-opt-plan.md

**Q1 — Task 20 [.bkit/core/engine/install/project-docs.ts:1120]:** Install and upgrade now rename any `docs/components.md` to `docs/areas.md`, register it as the area map, rewrite every link to it and delete the old file. They go by the filename alone. A consumer whose `docs/components.md` is an unrelated catalogue of UI components would have it moved and indexed as their area map. Nothing is lost (the content is kept), but the name and the index entry are wrong, and no agent can tell which rule you want: A) keep the filename-only rule as built and accept that risk, or B) have the build change the rule so it migrates only a file that really is a legacy bkit map, and say which test the file must pass. The other four challenge tasks of this round (17, 18, 19, 21) are fixable and go to the build either way.
A) Accept — the filename-only rule stays as built, the finding is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on; your answer must say how a legacy bkit map is recognised (for example a legacy marker: the `# Components` title plus its row in the Project Documents index, or the bkit managed wrapper) and what happens to a file that fails that test (leave it in place silently, or leave it and report it)
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — the filename alone is the only signal today and both outcomes are defensible, so you decide how a legacy map is told apart from an unrelated `docs/components.md`
Default if unanswered: the run stops when nobody can be asked
Owner (2026-12-03):
> B: only real bkit maps. Migrate only a file that is bkit's old area map: '# Components' title plus bkit's purpose line ('A purpose-based view of what the repository does'). Any other docs/components.md stays where it is, and install/upgrade prints a note saying it was left alone. Costs one more fix round and a docs/migrations.md update.
