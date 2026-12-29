Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1215-verifiers-flag-owner-plan.md
Group: 3
Verify attempt: 1

**Q1 — Task 5:** The verifier checked whether the older test from Group 2 was tightened so it checks the ceiling bullet line itself rather than the whole holistic section. The new test added for this task already checks the ceiling bullet line directly, and the prompt wording itself is complete, but the older test is locked by the test-first audit so a normal code step cannot edit it without adding a new takeover task. How should the build handle this gap (`workflow-shape.test.ts:3717-3727`, `holistic integration step exempts a reason-carrying ceiling raise`)?
A) Accept — the item is recorded as accepted and the build moves on (the new test at `workflow-shape.test.ts:3746-3769` already enforces the line-level check)
B) Fix now — one more fix round runs before the build moves on (adds a takeover task so the tests step can rewrite the locked Group 2 test)
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can decide whether to accept the line-level coverage from the new test or add a takeover task to rewrite the locked Group 2 test
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-14):
> #1215 Q1: A (Accept — the new test at workflow-shape.test.ts:3746-3769 already enforces the line-level check). For template-path-refs.test.ts: Option 1 (use portable git pathspec instead of scripts/ opt-out).
