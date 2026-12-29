Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1180-rules-one-decision-plan.md

**Q1 — Task 13 (`.bkit/core/engine/commands/workflow/decisions.ts:334`):** A build that is set never to ask you (`ask: false`) can now stop itself for good. When a fix loop runs out of rounds a second time, the run takes the recommended Stop and hands over, and every later resume reads that recorded Stop back and stops again at the same pause; nothing but a hand edit gets it past. This build created that path: on `dev` the same situation goes to the Failure Path instead, and the "stays resumable" promise is new in this change (plan Edge Case, `.bkit/core/.bkit/workflows.md:1046`). Choosing how such a run resumes is a design choice no agent can make: (1) a resume in a live session asks you the stopped question even though `ask` is false; (2) a resume re-reads `ask` instead of keeping the value frozen at the run's start; or (3) the automatic Stop is not recorded as an answer, the same way your own Stop is not, so the resume asks again. The ship workflow's merge limit with `ask: false` may have the same shape; on `dev` it goes to the Failure Path, it was not traced here, and it is left out of this build as a possible separate issue. Which way should this build go?
A) Accept — the item is recorded as accepted and the build moves on; the stuck-Stop path ships as it is
B) Fix now — one more fix round runs before the build moves on; name the resume design (1, 2 or 3) it should build
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — choosing the resume design for a stopped unattended run is an architecture choice that only you can make, and no step of the decision order settles it
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-11):
> Q1 = B, design 1: a resume in a live session asks me the stopped question even when ask is false.
>
> B) Fix now, design 1. A resume in a session asks the stopped question even with ask false. The automatic Stop stays listed in the summary but does not settle the question: only an owner or manager answer does. counters grant accepts that answer with ask false. A resume with nobody there stops again at the same pause. Cover build, debug and ship, since this branch changed all three.
