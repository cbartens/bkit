Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1001-build-engine-routes-plan.md

**Q1 — Task 10 [`.bkit/core/engine/commands/workflow/open-decision.ts:668`]:** When the owner accepts a verify gap, the engine first checks that no source changed since that verification. A gate that writes a file git does not ignore (a test report, a new snapshot) fails this check every time. The run then sends the accepted pause back to verification, and a headless run loops until its limit. You need to decide what "changed since the verification" is measured against. If you pick Fix now, name one direction: (a) the verify step's own commit, counting only committed source files (the `branches scan-diff --code` set) and never untracked or uncommitted files; (b) a snapshot of the working tree recorded on the verify row; or (c) keep today's comparison with the commit before the verify step, and document the `.gitignore` rules consumers must follow.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — it picks what counts as a source change for every consumer, which only the owner can decide
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-12):

> Q1=B, direction (a): measure against the verify step's own commit, counting only committed source files; never untracked or uncommitted files.
