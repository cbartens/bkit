Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/885-necessity-simplicity-across-plan.md

The final review round found 3 new fixable problems, the same number in scope as the round before (3 -> 3), so the run asks you before it builds them. Fixes made now get no further review round.

**Q1 — Task 19 [`.bkit/core/workflows/bkit-design.md:319`]:** When a design run has nobody to answer its questions, it now records each unanswered one as its fallback wording, which is usually just "the design assumes A". The option text behind "A" is kept nowhere, so the summary you read later says "the design assumes the design assumes A" and does not tell you what was assumed. The fix records the option's own words and makes the recording command refuse a bare letter. Fix it in this change?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — the summary section is your only view of what an unattended design run assumed, and today it would show nothing useful.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 20 [`.bkit/core/workflows/bkit-design.md:277`]:** The design interview's new first question offers a smaller change, but unlike the other four questions of that kind it does not forbid an option that leaves out a safeguard, a test or logging. One "yes" to all recommendations would settle it, and no later reviewer would notice the missing check. The fix adds the same exemption the other four carry. Fix it in this change?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — it is the one smaller-change question that can still drop a safeguard, which this change sets out to prevent.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 21 [`.bkit/core/prompts/bkit-build-challenge-2.md:88`]:** The new rule for rating a review finding LOW only talks about inputs, so a problem that needs no input — a committed secret, or a new dependency whose install script runs on every install — could be rated LOW and deferred instead of fixed. The fix says such findings keep their severity whether or not code reaches them. Fix it in this change?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — a committed secret is public as soon as it is pushed, so deferring it is never safe.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

Owner (2026-12-12):
> Q1=B Q2=B Q3=B — fix all three now.
