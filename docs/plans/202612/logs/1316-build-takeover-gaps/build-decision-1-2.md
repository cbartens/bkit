Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1316-build-takeover-gaps-plan.md

**Q1 — Task 6 C1-1 [.bkit/core/engine/commands/workflow/loops.ts:40]:** When the check after a task group fails for two reasons at once, may the build still go on to the next group? Task 5 lets a build go on when that check fails only on tests that a later group will make pass. Six stages of the check write no test report. If one of them fails together with such a later test, the engine sees only the test, and the build goes on although its own work is also red. A later check still finds the fault, so it is delayed and not lost. This is the same choice as Q50 on the issue (https://github.com/cbartens/bkit/issues/1316#issuecomment-8208494705), so one answer settles both. The six stages are `prose`, `slop`, `instructions`, `mirror`, `graph` and `tables`. The protected files are `scripts/gate/bkit-gate-changed.mjs` and `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`.
A) Accept — the item is recorded as accepted and the build moves on; the docs then say that such a second failure shows up only at a later check (Q50 C)
B) Fix now — one more fix round runs before the build moves on; name the direction: every failed stage of the two gate scripts writes a report (Q50 A), or Task 5 leaves this build and becomes its own issue (Q50 B)
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve the change of two protected gate scripts, or give up part of the plan you accepted
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q2 — Task 6 — `scripts/gate/bkit-gate-changed.mjs`, `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`, `scripts/gate/bkit-gate-changed.test.mjs` — Sensitive files:** If Q1 is `Fix now` with reports, Task 6 changes the two gate scripts and their tests. Every failed stage that has no report of its own writes one that names the stage. What passes and what fails does not change. This is Q50 A on the issue (https://github.com/cbartens/bkit/issues/1316#issuecomment-8208494705). Do you approve these exact edits?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — approves these edits, and one more fix round runs before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-30):

> Q50 A

Typed in the manager's chat at 03:36Z, and relayed by the manager of run #1147. Question: https://github.com/cbartens/bkit/issues/1316#issuecomment-8208494705.
