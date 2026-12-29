Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1335-plan-review-ignores-plan.md

**Q1 — Task 10 C1-2 [.bkit/core/.bkit/workflows.md:1156]:** When a build that was never published lands locally (a managed run with `Publish: local`), should the landing write a "needs your decision" deferral for each item the build assumed accepted, or only report those items? Today two docs say local landing writes the deferral, but nothing does it: only `/bkit-ship` runs `decisions pending --defer`, and the local manager line you approved (Q142 A) only reports. Your earlier answer Q116 A sends landing through ship's list-and-defer route, so the two answers point different ways and no agent can pick between them. A) means the docs are made true; B) means the docs are made to match today's behaviour. Task 10's test (`ask-point-authority.test.ts` `local landing claims a deferral only where a command writes it`) is written to whichever you pick.
A) Accept — the item is recorded as accepted and the build moves on: the two docs keep saying local landing defers, and nothing changes in this build
B) Fix now — one more fix round runs before the build moves on: tell me which way — (1) local landing runs `decisions pending --defer --root=<worktree>` before it lands (the manager prompt's local line gains that command, posted later as a new #260 version by the manager), or (2) local landing only reports, and `.bkit/core/.bkit/workflows.md:1156` and `docs/observability.md:42` drop the deferral claim
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — your answers Q116 A and Q142 A disagree on this, so only you can say which one local landing follows
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-26):
> Q157 A, Q156 B.1
