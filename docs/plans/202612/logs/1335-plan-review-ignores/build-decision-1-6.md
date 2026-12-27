Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1335-plan-review-ignores-plan.md

**Q1 — Task 15 C1-2 [.bkit/core/.bkit/workflows.md:1156]:** The second review round found the same number of real problems as the first (2 then 2), so the build asks before fixing. The local landing command the docs now give, `bkit decisions pending --defer --root=<worktree>`, cannot run as written: the command also needs `--fid` and `--month`, so a manager who copies it gets a usage error, no deferral is written, and the docs say nothing about stopping the landing when that happens. The fix appends `--fid=<FID> --month=<YYYYMM>` to the command in `.bkit/core/.bkit/workflows.md` (both places) and `docs/observability.md`, adds "a non-zero exit stops the landing", and adds the test `the local landing deferral command runs as documented` to `ship-verdict.integration.test.ts`. That goes beyond the Task 10 wording you approved, so it needs your approval. Fix it and approve those exact edits?
A) Accept — the item is recorded as accepted and the build moves on, with the documented command still failing as written
B) Fix now — one more fix round runs before the build moves on, and approves this change to these files
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q2 — Task 16 C2-3 [.bkit/core/.bkit/workflows.md:1140]:** The rules now let the manager answer an enabled plan review, but no command can record an answer as the manager's: `decisions apply` accepts only `headless`, `owner` or `rerun`. A worker that records the manager's plan-review answer with `--by=owner` makes the plan read as reviewed by you, the verdict can read PASS, and ship and local landing defer nothing; `--by=headless` stays safe but names nobody. Your #1300 direction already covers this: whichever of #1335 and #1300 lands second merges dev and adds the engine change that lets the manager answer the plan review (decision `engine-lets-the-manager-answer-the-plan-review`). Until then the gap stands. Accept it on that basis?
A) Accept — the item is recorded as accepted and the build moves on; the manager-writer change follows your #1300 direction at landing
B) Fix now — one more fix round runs before the build moves on: tell me which way — (a) this build adds a `by: manager` writer now, taking part of #1300's work, or (b) the plan review stays owner-only (Group 4) until #1300 lands
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — accepting an unfixable finding is yours alone; your #1300 direction points to A
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-26):
> 175 B, 176 A
