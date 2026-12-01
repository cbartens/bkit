Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202611/1002-build-one-planned-plan.md

**Q1 — Task 6 [.bkit/core/engine/commands/workflow/tasks.ts:377]:** Decide how a mid-build test takeover should behave when an unfinished future task group already plans to update that same test, because accepting keeps the current reuse behavior and moves on to the eight fixable challenge tasks, fixing now rewrites this task to your direction for the next fix round, and stopping pauses and hands over the build, with no recommendation because the plan requires reusing open later tasks while the early takeover runner rewrites their tests before the current group's verification runs. Specifically, when a code refusal occurs on a test that an open task in a regular future group already names on `TEST FIRST`, `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts:377` reuses that future task and records a `build-takeover` row for its group; `Pending takeovers` in `.bkit/core/workflows/bkit-build.md` then runs that future group's test-writing step before the current group's Step 8 `tests green` without recording `build-group-start`, rewriting the test to expect unwritten future code. If you choose Fix now, state whether to: (1) restrict reuse in `addTakeoverTasks` to pure takeover tasks/groups so regular future groups never receive `build-takeover` rows, (2) keep reusing open future tasks without running regular future groups in `Pending takeovers` (and state how the current group's `tests green` should treat the handed-off test), or (3) redesign `Pending takeovers` to record `build-group-start` and scope early test rewrites.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — choosing between restricting open-task reuse, deferring regular future groups out of early takeover execution, or redesigning group-start and verification semantics changes the workflow contract and conflicts with Plan Task 1 unless you direct which invariant wins
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q2 — Task 15 [.bkit/core/engine/commands/workflow/tests.ts:536]:** Decide how persisted changed-test records from older builds should be handled now that the end-of-build changed-test question is removed, because accepting keeps the current compatibility behavior and moves on, fixing now rewrites this task to your direction for the next fix round, and stopping pauses and hands over the build, with no recommendation because tightening or removing that compatibility rule changes how older recorded runs behave on resume without human review. Specifically, `lockBaselines` in `.bkit/core/engine/commands/workflow/tests.ts:536` still allows `changedTests` entries on `step-done` rows in `status.jsonl` to override the recorded planned-test baseline, while this feature removes the Step 15 `CHANGED_TESTS` pause and verify's `Changed by a code step` check, leaving an unapproved `changedTests` entry able to pass `bkit steps finish` and `bkit tests green` silently. If you choose Fix now, state whether to: (1) stop overriding `lockBaselines` from `changedTests` unless an answered `CHANGED_TESTS` decision or human-committed `TEST EXCEPTION` approves it, (2) report unapproved `changedTests` entries as `unproven` or gaps in `tests green`, or (3) retain verify's loosening check for legacy `changedTests` rows.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — deciding whether legacy `changedTests` rows in `status.jsonl` still override the lock baseline, surface as unproven/gaps, or require an existing owner approval is a trust-boundary vs backward-compatibility product call
Default if unanswered: the run waits for you; the run stops when nobody can be asked


Owner (2026-12-01):
> Q1 — Task 6 (tasks.ts:377, CRITICAL architectural): B) Fix now — Option (1) (Recommended): restrict reuse in addTakeoverTasks to pure takeover tasks/groups so regular future groups never receive build-takeover rows.
> Q2 — Task 15 (tests.ts:536, MEDIUM security / trust-boundary): B) Fix now — Option (1) (Recommended): stop overriding lockBaselines from changedTests unless an answered CHANGED_TESTS decision or human-committed TEST EXCEPTION approves it.
