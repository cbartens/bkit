Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1046-measure-idle-time-plan.md

**Q1 — Task 7 C2-1 [.bkit/core/engine/commands/workflow/run-facts.ts:954]:** When one of a run's chats cannot be read (for example a subagent transcript with bad file permissions), the shared chat reader logs the problem and returns nothing instead of raising an error. The idle measurement then still records a figure from the chats it could read, and the stretch the unreadable chat covered counts as idle. The plan's Success Criteria and the new `.bkit/core/.bkit/jsonl.md` text both say an unreadable chat records `null`. No agent can settle this alone, because the plan puts the shared reader (`shared/chats.ts`) out of scope (#1208, #688). Decide what happens: accept the gap as it is, fix it now with a direction, or stop. A `Fix now` needs one of two directions: (a) pull a reader change into this plan, so an unreadable file is reported, that host's times are dropped, and a single-host run records `null`; or (b) relax the Success Criterion and change `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/workflows.md` and `docs/observability.md` to say an unreadable chat is skipped and its stretch can count as idle.
A) Accept — the gap is recorded as accepted and the build moves on with the docs and code disagreeing
B) Fix now — one more fix round runs before the build moves on, following direction (a) or (b)
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — the fix either widens the plan's scope into the shared reader or relaxes an agreed Success Criterion, and both are the owner's call
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-21), relayed by the manager as Q12 on #1094:
> Q12 B a
> Recorded as Q1 = B, direction (a): change the reader in this plan so an unreadable chat file is reported, that host's times are dropped, and a run with only one host records null. `shared/chats.ts` and its callers' tests are in scope for this fix round; the Success Criterion stays as written.
