Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1143-guard-refuse-instead-plan.md

**Q1 — Task 49 [`.bkit/core/hooks/guardrails-context.js:31`]:** The guard keeps two pieces of its own control state in plain files that any shell command can delete or empty: the marker that says "this is a managed bkit-manage run" (`bkit-outbox/manage/<run>/active`) and the retry log the manager reads (`bkit-outbox/guard/retries.jsonl`). An agent that runs `rm` on the marker turns a managed run back into a plain chat, after which `bkit decisions apply --by=owner` is allowed. An agent that empties the retry log erases what the manager reviews. Both review agents flagged it, and no agent can settle it, because it decides where the guard's trust boundary sits.
A) Accept — the gap is recorded as accepted and the build moves on. The two files stay advisory, not tamper-proof; the plan's tests for this task are not built.
B) Fix now — one more fix round runs. You give the direction: either hard-deny shell and edit writes under `bkit-outbox/manage/` and `bkit-outbox/guard/` on all five hosts (the hooks and `bkit` commands keep writing them from inside the engine; agreed with #1073, which owns the marker), or record both as advisory in `docs/security.md` and `docs/deferrals.jsonl`.
C) Stop — the run stops and hands over; the next run resumes here.
Recommended: none — it decides where the guard's trust boundary sits and touches the marker #1073 owns, so only the owner can settle it.
Default if unanswered: the run stops when nobody can be asked.

Owner (2026-12-05):
> q1 - A
