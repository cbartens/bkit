Question: UNPROVEN
From: summary
Pause step: 15
Plan: docs/plans/202612/952-stats-split-build-plan.md

**Q1 — Task 4 — `enforces time.split, activeSpans and steps.split totals against totalMinutes and accepts idle null`:** This planned unit test in `.bkit/core/engine/ledgers/telemetry.test.ts` passed its original red-before-code check in Group 2, then had one unsafe `as unknown as Record<string, unknown>` cast replaced with `{ ...badTimeSplit }` during Step 14 remediation (`b281e6f35`) to clear `bkit:slop:delta` with zero assertion changes. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the item is recorded as accepted and the build moves on
B) Stop — the run stops here and waits for you
Recommended: A) Accept — step 2: the test already failed red before implementation in Group 2, Step 14 only removed a type-suppression cast for `bkit:slop:delta` with zero assertion changes, and Step 12 passed the full suite
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q2 — Task 5 — `populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied`:** This planned unit test in `.bkit/core/engine/commands/workflow/run-facts.test.ts` passed its original red-before-code check in Group 2, then had its fixture array typed directly as `Row[]` (dropping `as unknown as`) during Step 14 remediation (`b281e6f35`) to clear `bkit:slop:delta` with zero assertion changes. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the item is recorded as accepted and the build moves on
B) Stop — the run stops here and waits for you
Recommended: A) Accept — step 2: the test already failed red before implementation in Group 2, Step 14 only removed a type-suppression cast for `bkit:slop:delta` with zero assertion changes, and Step 12 passed the full suite
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q3 — Task 8 — `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts`:** This planned integration test in `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` was taken over by Task 11 (`build-decision-1-1.md`), which fixed three fixture setup bugs after the production emitters were already in place, leaving its original Group 3 red entry recorded as `vacuous`. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the item is recorded as accepted and the build moves on
B) Stop — the run stops here and waits for you
Recommended: A) Accept — step 2: Task 11 took over the test via Decision Pause 1 without weakening any assertion, and the full integration suite passed all 2,804 tests in Step 12
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q4 — Task 14 — `testsLockBlock excludes lock-free null-slot and refused spans from heldMinutes`:** This planned unit test in `.bkit/core/engine/commands/workflow/run-facts.test.ts` passed its original red-before-code check in Group 4, then had its fixture array typed directly as `Row[]` (dropping `as unknown as`) during Step 14 remediation (`b281e6f35`) to clear `bkit:slop:delta` with zero assertion changes. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the item is recorded as accepted and the build moves on
B) Stop — the run stops here and waits for you
Recommended: A) Accept — step 2: the test already failed red before implementation in Group 4, Step 14 only removed a type-suppression cast for `bkit:slop:delta` with zero assertion changes, and Step 12 passed the full suite
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q5 — Task 19 — `stepsBlock isolates Object.prototype from __proto__ and constructor step names`:** This planned unit test in `.bkit/core/engine/commands/workflow/run-facts.test.ts` passed its original red-before-code check in Group 5, then had its fixture array typed directly as `Row[]` (dropping `as unknown as`) during Step 14 remediation (`b281e6f35`) to clear `bkit:slop:delta` with zero assertion changes. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the item is recorded as accepted and the build moves on
B) Stop — the run stops here and waits for you
Recommended: A) Accept — step 2: the test already failed red before implementation in Group 5, Step 14 only removed a type-suppression cast for `bkit:slop:delta` with zero assertion changes, and Step 12 passed the full suite
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q6 — Task 23 — `workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row`:** This planned unit test in `.bkit/core/engine/commands/workflow/workflows.test.ts` passed its original red-before-code check in Group 7, then replaced `fold(allStats as unknown as TelemetryEvent[])` with `foldFrom([statsPath]).state` during Step 14 remediation (`b281e6f35`) to clear `bkit:slop:delta` with zero assertion changes. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the item is recorded as accepted and the build moves on
B) Stop — the run stops here and waits for you
Recommended: A) Accept — step 2: the test already failed red before implementation in Group 7, Step 14 only removed a type-suppression cast for `bkit:slop:delta` with zero assertion changes, and Step 12 passed the full suite
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q7 — Task 27 — `timeBlock and stepsBlock keep single-event runs and within-5-minute start/close tails out of idle while preserving longer boundary idle gaps`:** This planned unit test in `.bkit/core/engine/commands/workflow/run-facts.test.ts` passed its original red-before-code check in Group 7, then had its fixture array typed directly as `Row[]` (dropping `as unknown as`) during Step 14 remediation (`b281e6f35`) to clear `bkit:slop:delta` with zero assertion changes. Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.
A) Accept — the item is recorded as accepted and the build moves on
B) Stop — the run stops here and waits for you
Recommended: A) Accept — step 2: the test already failed red before implementation in Group 7, Step 14 only removed a type-suppression cast for `bkit:slop:delta` with zero assertion changes, and Step 12 passed the full suite
Default if unanswered: the run waits for you; taken as A when nobody can be asked
