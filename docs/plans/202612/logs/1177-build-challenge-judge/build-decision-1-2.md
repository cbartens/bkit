Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1177-build-challenge-judge-plan.md

**Q1 — Task 14 [`.bkit/core/engine/commands/workflow/challenge.ts:238`]:** The security reviewer says a medium-severity security finding whose attacker the plan does not name is deferred instead of fixed, and its deferral row and build-summary line publish the finding's title, file and line in the repo while the hole stays open. This build does exactly what its Success Criteria 4 asks, so no agent can change it without reversing that criterion: you decide whether to accept it as written, have the build change it now, or stop the run. Fixing it would mean one of three directions: raise a decision pause for such findings instead of deferring them, build them as in goal, or keep the deferral and record in `docs/security.md` which deferral rows are exempt from its rule that details of an exploitable, unfixed vulnerability in a published version go to a private advisory, never a commit (`docs/security.md:247`).
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — the finding challenges a success criterion the issue's owner wrote, and the gap is older and wider than this build: every challenge report already commits the same title, file and line (97 tracked `build-challenge-2` reports), and `docs/security.md:247` covers vulnerabilities in a published version, so only the owner can weigh it
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-07):
> Q1 accept: out of goal under the severity rule; the same details are already in every committed challenge report, so the gap predates #1177.
