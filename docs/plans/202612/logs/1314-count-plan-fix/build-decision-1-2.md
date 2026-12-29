Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1314-count-plan-fix-plan.md
Group: 1
Verify attempt: 1

**Q1 — Task 1:** Should the group verification test commit its verification rows before checking that a plan edit leaves source unchanged?
A) Accept — leave this verification gap unresolved and move on.
B) Fix now — reopen the recorded test and correct its fixture while retaining every criterion.
Recommended: B) Fix now — step 1: the source check needs a committed verification record to return false.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 1:** Should the whole-build verification test use the same committed history before checking that a plan edit leaves source unchanged?
A) Accept — leave this verification gap unresolved and move on.
B) Fix now — reopen the recorded test and correct its fixture while retaining every criterion.
Recommended: B) Fix now — step 1: the source check needs a committed verification record to return false.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 2:** Should both verification commands use supported plan and green paths for success, keep rejecting the unsupported decision flag, and test decision paths through task preparation?
A) Accept — leave this verification gap unresolved and move on.
B) Fix now — reopen the recorded test and correct its fixture while retaining every criterion.
Recommended: B) Fix now — step 1: the command has no decision flag and adding one would expand scope.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

The manager chose Q1 B, Q2 B and Q3 B under decision step 1. Uncommitted rows and an unsupported flag cannot prove the intended behavior. The workflow applied all three recommendations automatically because build.verify has ask=false. Tasks 3, 4 and 5 reopen the tests and keep the original criteria.
