Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1178-plans-carry-issue-plan.md

**Q1 — Task 4 [`.bkit/instructions.md:4140`]:** When an issue lists something under `Out of Scope` and the plan writer later decides the plan needs it, what should the plan do with that item? Today the rule copies each `Out of Scope` item into the plan word for word, except an item that a `Success Criteria` row, a `Derived Test Matrix` row or a design item needs. That exception was added earlier in this build, in the round 1 fix. The plan writer creates its own `Derived Test Matrix` rows in the same pass, so it can pull back in work you wrote "this change must not do", and the item then disappears from the plan with no open question and no record. An item that is only partly needed disappears whole. The fix directions are: (a) the item becomes an open question for you; (b) the item stays runbook work, but its words are still copied into the plan's `Out of Scope` and marked as pulled in, so the reviewers still see your non-goal; (c) only a design item may pull it in, not the plan writer's own rows. This is the last challenge round, so whatever is built here gets no further challenge review.
A) Accept — the item is recorded as accepted and the build moves on without building it; it is also recorded as an open `needs-decision` deferral, and the build lands with the exception as it is today
B) Fix now — one more fix round runs before the build moves on; name the direction: (a) open question, (b) keep the words and mark the item as pulled in, or (c) design items only
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — the choice is whether an agent may override your own exclusion, which only you can settle. The build manager leans to B) Fix now with direction (b), for the goal "Runs finish unattended": (a) adds an owner stop every time a plan pulls an item in, and (c) leaves plans with no design unable to pull in required work, while (b) keeps Success Criterion 1's word-for-word copy and records the pull-in.
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q2 — Task 5 [`.bkit/core/prompts/bkit-plan-generate.md:50`]:** Should this build leave alone the case where an issue's `Out of Scope` list switches off a security control, and keep it as the open decision already recorded? Anyone who can comment on an issue can add such an item, for example "no authorization check on the new route". The plan writer copies it word for word as an `Exempt` row (a row saying the work is deliberately left out). Every build agent then sees the control as out of scope, and a later deferral of the missing control counts as already declared. This is the same finding as round 1's. Your severity rule builds a `MEDIUM` only when the issue's goal covers it, and this one is outside #1178's goal: fixing it narrows Success Criterion 1's word-for-word copy. The open deferral `1178-plans-carry-issue-challenge-security-nongoal-exempt` (`reason` `needs-decision`) already asks you to choose, and it now carries both rounds' evidence.
A) Accept — the item is recorded as accepted and the build moves on; nothing is built here, and the open `needs-decision` deferral stays as the place to decide
B) Fix now — one more fix round runs before the build moves on: the `plan-out-of-scope` clause keeps an item that waives a `docs/security.md` control out of the `Exempt` rows, and `bkit-plan-scope-check` reports such a row as `CRITICAL`, with the two planned tests in Task 5
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — this narrows #1178's own Success Criterion 1, which only you can change. The build manager leans to A) Accept, because it is a `MEDIUM` outside the goal and the open `needs-decision` deferral already covers it.
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-07):
> Q1 direction (b). Q2 accept: out of goal, the needs-decision row covers it.
