Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1208-record-each-workflow-plan.md

**Q1 — Task 21 [`.bkit/core/engine/commands/workflow/run-facts.ts:772`]:** When a run names no host at all (every `session` row says `unknown`, and the closing chat is `unknown` too), what should the close look in for model facts? Today it falls back to every host, so it copies every host's chat database into the temp folder, gigabytes on a machine with Cursor, OpenCode or Antigravity installed. That can push the close past the agent's shell timeout, the same failure Task 18 fixed for runs that do name a host. There are three ways to fix it, and each gives something up, so an agent cannot pick: (1) list no host, so such a run records no `matched` model entries; (2) list only the hosts whose store needs no database copy (Claude Code, Codex); (3) keep listing every host but cap the bytes copied per close. Should one more fix round build one of these? If so, name 1, 2 or 3 with your answer.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — each option trades the `matched` model coverage the plan promises against close time and disk use, and only the owner can weigh that
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-13):
> B, option 2
