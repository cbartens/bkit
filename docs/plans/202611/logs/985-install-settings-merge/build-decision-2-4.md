Question: UNPROVEN
From: summary
Pause step: 15
Plan: docs/plans/202611/985-install-settings-merge-plan.md

**Q1 — Task 3: a dry run reports a moved bkit hook as a retired-settings-entry advisory:** This planned test has no recorded run in which it failed before its code existed. The tests step put it inside a nested group, `a bkit hook the template moved to another event` (`.bkit/core/engine/install/write.test.ts:2187`, test at `:2215`), so its full name no longer matched the plan and the red check recorded it as missing. It now passes in the full test gate and checks that a dry run names a moved bkit hook in the `retired-settings-entry` advisory. The recommendation is to accept it: the test pins the behaviour Task 3 asks for, and proving a red now would mean undoing working code. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the test is kept as it is without a red run, and your reason is recorded as a TEST EXCEPTION on Task 3
B) Stop — the run stops and hands over; the next run resumes here
Recommended: A) Accept — step 3: the test file shows the test exists under a nested group and passes in the full gate; only its recorded name differs from the plan
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q2 — Task 3: a real run names the moved bkit hook, its old event and every event the template runs it under:** This planned test has no recorded run in which it failed before its code existed. It sits in the same nested group as Q1 (`.bkit/core/engine/install/write.test.ts:2187`, test at `:2224`), so the red check recorded it as missing. It now passes in the full test gate and checks that a real run's `removed` line names the hook, the event it left and each event the template now runs it under. The recommendation is to accept it, for the same reason as Q1. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the test is kept as it is without a red run, and your reason is recorded as a TEST EXCEPTION on Task 3
B) Stop — the run stops and hands over; the next run resumes here
Recommended: A) Accept — step 3: the test file shows the test exists under a nested group and passes in the full gate; only its recorded name differs from the plan
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q3 — Task 3: a moved bkit hook in .claude/settings.json is named without the grant-keeping advice:** This planned test has no recorded run in which it failed before its code existed. It sits in the same nested group as Q1 (`.bkit/core/engine/install/write.test.ts:2187`, test at `:2254`), so the red check recorded it as missing. It now passes in the full test gate and checks that a moved hook is reported without the advice meant for a kept permission grant. The recommendation is to accept it, for the same reason as Q1. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the test is kept as it is without a red run, and your reason is recorded as a TEST EXCEPTION on Task 3
B) Stop — the run stops and hands over; the next run resumes here
Recommended: A) Accept — step 3: the test file shows the test exists under a nested group and passes in the full gate; only its recorded name differs from the plan
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q4 — Task 3: a contained hooks file still loses and reports a moved bkit hook:** This planned test has no recorded run in which it failed before its code existed. It sits in the same nested group as Q1 (`.bkit/core/engine/install/write.test.ts:2187`, test at `:2269`), so the red check recorded it as missing. It now passes in the full test gate and checks that a moved hook is removed and reported even from a hooks file the install writes as a contained file. The recommendation is to accept it, for the same reason as Q1. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the test is kept as it is without a red run, and your reason is recorded as a TEST EXCEPTION on Task 3
B) Stop — the run stops and hands over; the next run resumes here
Recommended: A) Accept — step 3: the test file shows the test exists under a nested group and passes in the full gate; only its recorded name differs from the plan
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q5 — Task 3: check over five installed hosts names each file holding a retired entry and exits 1:** This planned test has no recorded run in which it failed before its code existed. The tests step put it inside a nested group, `five installed hosts` (`.bkit/core/engine/commands/install/upgrade.integration.test.ts:3022`, test at `:3089`), so its full name no longer matched the plan and the red check recorded it as missing. It now passes in the full test gate and checks that `bkit check` over five installed hosts names each settings file that still holds a retired entry and exits 1. The recommendation is to accept it: the test pins the behaviour Task 3 asks for, and proving a red now would mean undoing working code. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the test is kept as it is without a red run, and your reason is recorded as a TEST EXCEPTION on Task 3
B) Stop — the run stops and hands over; the next run resumes here
Recommended: A) Accept — step 3: the test file shows the test exists under a nested group and passes in the full gate; only its recorded name differs from the plan
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q6 — Task 3: upgrade over five installed hosts removes and names each retired entry and a second check is clean:** This planned test has no recorded run in which it failed before its code existed. It sits in the same nested group as Q5 (`.bkit/core/engine/commands/install/upgrade.integration.test.ts:3022`, test at `:3106`), so the red check recorded it as missing. It now passes in the full test gate and checks that `bkit upgrade` removes and names each retired entry on five hosts, and that a second `bkit check` is clean. The recommendation is to accept it, for the same reason as Q5. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the test is kept as it is without a red run, and your reason is recorded as a TEST EXCEPTION on Task 3
B) Stop — the run stops and hands over; the next run resumes here
Recommended: A) Accept — step 3: the test file shows the test exists under a nested group and passes in the full gate; only its recorded name differs from the plan
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q7 — Task 10: runs no bkit-secrets.mjs from a folder outside the trusted checkouts:** This planned test was never written. Task 10 is the token-rotation finding you accepted at decision 3 ("Accept it"), so no fix was made and `tests/shell/bkit-rotate-gh-token.bats` does not exist. The test-first check still lists it because the task keeps its planned test. The recommendation is to accept it: writing a test for a fix you chose not to make would test nothing this build changed. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the planned test stays unwritten, and your reason is recorded as a TEST EXCEPTION on Task 10
B) Stop — the run stops and hands over; the next run resumes here
Recommended: A) Accept — step 2: your decision 3 accepted Task 10 without a fix, so its planned test has no code to prove
Default if unanswered: the run waits for you; taken as A when nobody can be asked

Owner (2026-12-20):
> Accept all
> (relayed by the manager word for word; Q1-Q7 A)
