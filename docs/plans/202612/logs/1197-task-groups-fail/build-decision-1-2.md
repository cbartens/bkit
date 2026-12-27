Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1197-task-groups-fail-plan.md
Group: 1
Verify attempt: 1

**Q1 — Task 1:** Should one of Task 1's own planned tests be rewritten so it checks the right thing? The new `lower --worktree` code works, but the test's last check compares a file's staged text, which ends in a newline, with the same words trimmed. So it fails on that newline alone. A code step may not rewrite a planned test, so the fixer could not change it. The test is `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `lower --worktree updates ceilings from unstaged prompt edits without git add`, and the check is at line 521.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on: a new task names this test, the tests step rewrites only that last check (compare with `words(5)`, or trim the git output) and records it failing again, then the code step makes it pass
Recommended: B) Fix now — step 1: accepting leaves a planned test failing, which is incorrect and later fails the full test run; the fix changes one assertion and no behaviour
Default if unanswered: the run waits for you; taken as B when nobody can be asked
