Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1000-build-one-engine-plan.md
Group: 6
Verify attempt: 2

**Q2 — Task 23:** Correct the Task 23 test's expected step names? The engine fix works, but the planned test in `status.test.ts` expects the gate step names `build-group-gate-1` and `build-holistic-gate`, while the engine prints the resume step names `build-plan-verify` and `build-plan-verify-holistic`, as `decisions.test.ts` also asserts. A code step may not rewrite a planned test, so the test can only be fixed by a takeover task whose own tests step corrects it and keeps every other check.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: the test is in scope and wrong, and accepting it would ship a red planned test; a takeover corrects only the expected step names
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 24:** Correct the Task 24 test's block count from 8 to 9? The workflow sentence is right, but the planned test in `local-gate-audit.test.ts` expects 8 test and push blocks ending in `Else → Failure Path`, and `bkit-build.md` has 9: the ninth is the `branches push --mode=feature --require-ci` close push, which the plan's own Task 11 row also counts. A code step may not rewrite a planned test, so a takeover task's tests step must correct the count.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 3: the plan's own Task 11 row and the workflow both show nine blocks, so eight is a miscount, and only the count changes
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q4 — Task 23:** Name the Task 23 test in its finish condition? Task 23's `DONE WHEN` does not name its `Derived Test Matrix` test, `decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer`, so the plan check cannot tie the row to the task.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: the plan's coverage gate needs each matrix test named in one task's finish condition, and the fix is one plan sentence
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q5 — Task 24:** Name the Task 24 test in its finish condition? Task 24's `DONE WHEN` does not name its `Derived Test Matrix` test, `bkit-build.md exit 81 re-run outranks every step route Else`, so the plan check cannot tie the row to the task.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: the plan's coverage gate needs each matrix test named in one task's finish condition, and the fix is one plan sentence
Default if unanswered: the run waits for you; taken as B when nobody can be asked
