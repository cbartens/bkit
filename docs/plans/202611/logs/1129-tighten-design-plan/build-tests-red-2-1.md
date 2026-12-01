Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202611/1129-tighten-design-plan-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "addTakeoverTasks output passes checkPlanText under default caps after an open tail group" | red | failure: expected [ { line: 37, kind: 'packing', …(1) } ] to deeply equal [] |
| 6 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "addTakeoverTasks output passes checkPlanText under default caps after a red-recorded takeover group" | red | failure: expected [ { line: 54, kind: 'packing', …(1) } ] to deeply equal [] |
| 7 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "appends fresh round-2 findings without exit 23 when round-1 challenge group is still open" | red | failure: expected 23 to be +0 // Object.is equality |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check --no-packing skips packing problems while keeping cap and format checks" | red | failure: expected 2 to be +0 // Object.is equality |
| 8 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing" | red | failure: expected ' "{BKIT}" tests plan-check --pl…' to contain '--no-packing' |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tasks.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1129-tighten-design-plan
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tasks.test.ts

Found 0 warnings and 0 errors.
Finished in 164ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tasks.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1129-tighten-design-plan
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tasks.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1129-tighten-design-plan

 ❯ .bkit/core/engine/commands/workflow/tasks.test.ts (54 tests | 2 failed) 949ms
   ✓ bkit tasks tick (31)
     ✓ tick --decision ticks the tasks of accepted verify-gap items 4ms
     ✓ tick --decision ticks a task whose item title reads TASK {N} 1ms
     ✓ tick --decision leaves a Fix now item's task open 1ms
     ✓ ticks the task an Accept row names and no task for a Fix now row 2ms
     ✓ tick --decision ticks nothing for a Decision line in a file the engine has counted 1ms
     ✓ tick --decision reads a per-line decision file with a lettered answer 1ms
     ✓ tick marks only the named tasks 1ms
     ✓ tick refuses a task in another group 1ms
     ✓ tick refuses a plan with no task blocks 0ms
     ✓ tick narrows the group's gap-free tasks by --tasks 1ms
     ✓ ticks a task listed only under Updated tests 1ms
     ✓ ticks a task listed only under Already landed and skips a Gaps task 1ms
     ✓ tasks tick --green refuses a report with no Gaps heading 1ms
     ✓ tasks tick --green refuses a report whose gap lines are fewer than its Gaps header 1ms
     ✓ tick --decision ticks nothing for a title that only mentions a task 1ms
     ✓ tick --decision still refuses a --tasks number from another group 1ms
     ✓ tick --decision still refuses an unknown --tasks number 1ms
     ✓ tick --decision refuses no From header 1ms
     ✓ tick --decision refuses a From that is not verify or holistic 1ms
     ✓ tick --decision refuses a Gate: FAIL header 1ms
     ✓ tick --decision refuses a verify Group that differs from --group 1ms
     ✓ tick --decision refuses a verify file with no Group header 1ms
     ✓ tick --decision ticks a holistic file's accepted tasks across groups without --group 1ms
     ✓ tick --decision still needs --group for a verify file 1ms
     ✓ gappedTasks still reads a report whose Gaps section is empty 1ms
     ✓ tick is idempotent on an already-ticked task 1ms
     ✓ tick refuses a --tasks value that is not a task number 0ms
     ✓ tick refuses a --plan that is no file 0ms
     ✓ tick treats the header's none as nothing to tick 0ms
     ✓ tick leaves every other plan line byte-identical 1ms
     ✓ tick refuses a call with no --group or with neither selector 1ms
   ✓ bkit tasks open (5)
     ✓ open lists tasks with no done line 1ms
     ✓ open sets handover only when a task is open 1ms
     ✓ open does not list a ticked task with no log line 1ms
     ✓ open lists an unticked task with no log line next to a ticked one 0ms
     ✓ open refuses a plan with no task blocks 0ms
   ✓ bkit tasks currency (6)
     ✓ currency matches a task on a moved symbol 93ms
     ✓ currency leaves run logs out: a symbol named only in another plan's log matches no task 75ms
     ✓ currency emits no hunk outside the matched set 80ms
     ✓ currency refuses a plan with no task blocks 31ms
     ✓ currency exits 0 with no hunks when no task matches 75ms
     ✓ currency judges base...against (origin/dev), not base...HEAD 115ms
   ❯ bkit tasks takeover (12)
     ✓ addTakeoverTasks appends a takeover task in a new last group that plan-check accepts 37ms
     ✓ addTakeoverTasks reuses the open task on a second call 34ms
     ✓ addTakeoverTasks adds a new task when the open takeover task already has a red record 39ms
     ✓ addTakeoverTasks reuses the new task on a repeat call after a recorded takeover 39ms
     ✓ addTakeoverTasks writes only the missing row when a run stopped after the plan write 38ms
     ✓ addTakeoverTasks puts a second contradiction into the same pending group 41ms
     ✓ addTakeoverTasks writes a name holding backticks so the plan reads the same name back 36ms
     ✓ addTakeoverTasks takes the matrix tier from the test file's name 36ms
     ✓ tasks takeover refuses a call without --pending: steps finish adds the tasks 31ms
     ✓ tasks takeover --pending prints the group until its tests are recorded 36ms
     × addTakeoverTasks output passes checkPlanText under default caps after an open tail group 40ms
     × addTakeoverTasks output passes checkPlanText under default caps after a red-recorded takeover group 41ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tasks.test.ts > bkit tasks takeover > addTakeoverTasks output passes checkPlanText under default caps after an open tail group
AssertionError: expected [ { line: 37, kind: 'packing', …(1) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "kind": "packing",
+     "line": 37,
+     "message": "GROUP 2 and GROUP 3 have 2 tasks and 2 TEST FIRST tests combined (within caps of 5 tasks and 25 tests); merge them into one group",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/tasks.test.ts:1075:65
    1073|     const text = plan();
    1074|     expect(text).toContain("### TASK GROUP 3: Planned tests the build …
    1075|     expect(checkPlanText(text, CONFIG_DEFAULTS.tasks).problems).toEqua…
       |                                                                 ^
    1076|   });
    1077|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/tasks.test.ts > bkit tasks takeover > addTakeoverTasks output passes checkPlanText under default caps after a red-recorded takeover group
AssertionError: expected [ { line: 54, kind: 'packing', …(1) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "kind": "packing",
+     "line": 54,
+     "message": "GROUP 3 and GROUP 4 have 2 tasks and 2 TEST FIRST tests combined (within caps of 5 tasks and 25 tests); merge them into one group",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/tasks.test.ts:1086:65
    1084|     expect(text).toContain("### TASK GROUP 3: Planned tests the build …
    1085|     expect(text).toContain("### TASK GROUP 4: Planned tests the build …
    1086|     expect(checkPlanText(text, CONFIG_DEFAULTS.tasks).problems).toEqua…
       |                                                                 ^
    1087|   });
    1088| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 52 passed (54)
   Start at  07:58:12
   Duration  1.21s (tests 83%, transform 9%, import 7%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-z1POUH/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/challenge.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1129-tighten-design-plan
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/challenge.test.ts

Found 0 warnings and 0 errors.
Finished in 73ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/challenge.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1129-tighten-design-plan
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/challenge.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1129-tighten-design-plan

 ❯ .bkit/core/engine/commands/workflow/challenge.test.ts (44 tests | 1 failed) 1272ms
   ❯ bkit challenge merge (38)
     ✓ merges one report 35ms
     ✓ keeps the worse severity 10ms
     ✓ drops an accepted finding 12ms
     ✓ numbers after the last task 10ms
     ✓ writes findings as new last groups of at most 3 tasks, each a block that passes plan-check 13ms
     ✓ appends findings as TASK GROUP headings 10ms
     ✓ challenge merge writes a matrix row for each appended finding task 14ms
     ✓ challenge merge reads a test name holding escaped backticks whole for its matrix row 9ms
     ✓ challenge merge refuses a matrix row a pipe in the test name would break 9ms
     ✓ leaves the plan unchanged when plan-check fails 10ms
     ✓ routes unfixable HIGH to pause 10ms
     ✓ routes unfixable MEDIUM to pause 10ms
     ✓ routes a fixable task in the last round to fix 9ms
     ✓ routes an unfixable task in the last round to pause 8ms
     ✓ refuses a round over the limit, and takes it once the owner granted one more allowance 12ms
     ✓ refuses an old-format report with findings 5ms
     ✓ refuses a report in task-line form 5ms
     ✓ refuses a finding block with no Location 6ms
     ✓ refuses a missing report 4ms
     ✓ a second run with the same reports appends nothing 29ms
     ✓ a finding reported again in round 2 reruns its open round-1 task instead of a twin 24ms
     ✓ a finding whose round-1 task is ticked done but comes back in round 2 gets a new task 30ms
     ✓ a reopened task that is ticked done after round 2 is not appended again on a re-run 24ms
     ✓ drops a finding at an accepted extensionless path 8ms
     ✓ acceptedLocations counts a lettered Decision: A) Accept line 1ms
     ✓ acceptedLocations reads a lettered decision in a per-line file as Accept 1ms
     ✓ keeps a finding whose Accept the agent wrote into a pause file named by a decision-counts row 10ms
     ✓ keeps a finding whose Accept the agent wrote into a pause file named by only an owner answer row on another question 10ms
     ✓ keeps a finding whose Accept the agent wrote into a pause file named by no decision row, in a run whose start row the engine marked 9ms
     ✓ deferred counts the rows written 29ms
     ✓ 7 findings give three new groups of 3, 3 and 1 13ms
     ✓ challenge merge splits groups at the configured maxPerGroup 9ms
     ✓ refuses a finding with 16 planned tests 9ms
     ✓ routes more findings than one round may add to pause and writes nothing 17ms
     ✓ LOW finding becomes a deferral row 21ms
     ✓ a failed LOW deferral append leaves the plan unchanged; the re-run writes both 29ms
     ✓ writes LOW deferrals at the checkout root when run from a subfolder 30ms
     × appends fresh round-2 findings without exit 23 when round-1 challenge group is still open 19ms
   ✓ bkit challenge gate (6)
     ✓ challenge-1 skipped below threshold 0ms
     ✓ challenge gate writes a challenge-gate row 146ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 298ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 125ms
     ✓ challenge gate without --base sizes only the branch's own lines 136ms
     ✓ challenge gate exits 5 when --base names no commit 39ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/challenge.test.ts > bkit challenge merge > appends fresh round-2 findings without exit 23 when round-1 challenge group is still open
AssertionError: expected 23 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 23

 ❯ .bkit/core/engine/commands/workflow/challenge.test.ts:883:21
    881|     write(R2, report({ sev: "HIGH", loc: "src/b.ts:20" }));
    882|     const r2 = await merge(...args([R2], 2));
    883|     expect(r2.code).toBe(0);
       |                     ^
    884|     expect(r2.json).toMatchObject({ route: "fix", fixTasks: "4", appen…
    885|     const merged = read(PLAN);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 43 passed (44)
   Start at  07:58:14
   Duration  1.45s (tests 91%, import 5%, transform 3%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-vySMSs/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1129-tighten-design-plan
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

Found 0 warnings and 0 errors.
Finished in 114ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1129-tighten-design-plan
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1129-tighten-design-plan

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (255 tests | 1 failed) 25554ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 17ms
     ✓ records the selected run's failed job count 13ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 12ms
     ✓ runs local gates only after current-generation remediation or soak 595ms
     ✓ rejects CI rounds without active matching debug selection 13ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 11ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 25ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 26ms
     ✓ no package.json, no scripts, or unparseable -> null 40ms
     ✓ debug's live-first chain stops at the deepest declared tier 21ms
     ✓ with no e2e gate, debug runs the integration gate build runs 23ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 192ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 159ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 11ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 192ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 168ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 155ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 152ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 156ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 58ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 55ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 40ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 167ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 213ms
     ✓ --gate and --log are required 10ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 158ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 155ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 152ms
     ✓ PASS is 0 failures with or without reports 204ms
     ✓ clears a previous attempt's reports before the gate runs 157ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 164ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 193ms
     ✓ a log under the outbox is named main-checkout relative in the record 183ms
     ✓ a log small enough is copied whole: not clamped, raw null 170ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 158ms
     ✓ --artifact needs --fid and --step 11ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 381ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 211ms
     ✓ numbers runs within the workflow's active run and per step 345ms
     ✓ tests run --file records the tested snapshot on its test-run row 218ms
     ✓ a FAIL test-run row records each failing case as file and name 193ms
     ✓ a PASS test-run row records no failed tests 344ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 215ms
     ✓ without --file no row is written and the output carries row null 164ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 12ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 252ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 228ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 98ms
     ✓ the nothing-to-run row records the tested snapshot 101ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 100ms
     ✓ an empty selection whose raw log cannot be written records no PASS 97ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 384ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 350ms
     ✓ --since-pass-of skips failing runs and steps it does not name 434ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 352ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 277ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 50ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 266ms
     ✓ changed-since refuses a sha that names no commit 67ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 278ms
     ✓ a deleted file that no file mentions passes and the log says so 121ms
     ✓ a failed importer search runs the whole check 285ms
     ✓ --changed-since=feature-base starts at the feature's start commit 295ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 54ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 310ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 228ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 272ms
     ✓ a failing required push gate leaves the failed marker 219ms
     ✓ uncommitted code blocks the receipt until it is committed 297ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 259ms
     ✓ only the required push gate records a receipt 261ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 276ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 10ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 10ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 9ms
     ✓ keeps each case's classname and file attribute 10ms
     ✓ no testcase elements -> empty 9ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 10ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (9)
     ✓ a red is the named test failing or erroring 9ms
     ✓ state: no report (misspelled path) 9ms
     ✓ state: load error named after the file 9ms
     ✓ state: zero tests 9ms
     ✓ state: the named test passed (code written first) 9ms
     ✓ state: the named test skipped (filter matched nothing) 9ms
     ✓ state: other tests only 9ms
     ✓ a name only matches whole trailing segments 9ms
     ✓ green needs every case of the named test to pass 10ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 10ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 9ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 10ms
     ✓ narrows to one group's tasks 10ms
     ✓ reads no task from old-format task lines 10ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 10ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 10ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 13ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 9ms
   ✓ lockBaselines and takeovers (5)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 10ms
     ✓ lockBaselines follows a takeover chain to the newest lines 10ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 10ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 10ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 10ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 10ms
   ✓ checkPlanText (7)
     ✓ sizes each group and task, and lists each problem with its line 10ms
     ✓ refuses a task that depends on itself 10ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 11ms
     ✓ reads a CRLF plan's Reuse Inventory 11ms
     ✓ flags adjacent unticked groups that fit in one group 11ms
     ✓ allows adjacent groups whose merged tasks or tests exceed caps 12ms
     ✓ ignores packing when an adjacent group has completed tasks 11ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 11ms
     ✓ the change-shape example in trackers.md parses 35ms
     ✓ change issue form example passes plan-check 38ms
     ✓ trackers.md change example shows every task field 18ms
     ✓ the shipped change form shows every plan cap with its settings default 19ms
     ✓ this repo's change form shows every plan cap with its settings default 11ms
     ✓ trackers.md shows each plan cap it names with its settings default 12ms
     ✓ README.md shows each plan cap it names with its settings default 12ms
     ✓ this repo's change form shows the caps this repo's package.json sets 12ms
   ❯ bkit tests plan-check (41)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 38ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 27ms
     ✓ states the caps the template and workflows doc name 10ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 22ms
     ✓ plan-check refuses a task without DONE WHEN 25ms
     ✓ plan-check refuses DEPENDS ON a later group 39ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 38ms
     ✓ plan-check matches a Markdown heading symbol 37ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 23ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 23ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 22ms
     ✓ plan-check skips existence on ticked tasks 22ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 33ms
     ✓ plan-check refuses an unmapped matrix row 22ms
     ✓ plan-check refuses a delete with no supersession row 33ms
     ✓ plan-check refuses a matrix row mapped to two tasks 21ms
     ✓ plan-check refuses rows left in the old column order under the template header 21ms
     ✓ plan-check refuses rows with an extra cell under the template header 21ms
     ✓ plan-check refuses a task no matrix row maps to 22ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 36ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 22ms
     ✓ plan-check refuses a matrix header with an extra leading # column 23ms
     ✓ plan-check refuses a matrix header with Task not last 21ms
     ✓ plan-check refuses synonym matrix column names 21ms
     ✓ plan-check refuses a matrix header with no closing pipe 23ms
     ✓ plan-check accepts the template matrix header in any letter case 23ms
     ✓ plan-check refuses a Task cell naming an undefined task 21ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 34ms
     ✓ plan-check refuses a group with 6 tasks 22ms
     ✓ plan-check refuses a group with 26 planned tests 22ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 22ms
     ✓ plan-check report lists groups, not a verdict 21ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 22ms
     ✓ plan-check follows bkit.workflows.tasks 33ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 34ms
     ✓ a missing plan file is a usage error 11ms
     × plan-check --no-packing skips packing problems while keeping cap and format checks 29ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 28ms
       ✓ refuses a missing or unfilled Ledger rows line 43ms
       ✓ passes when the plan parses and every key has a decision or deferral row 41ms
       ✓ leaves the Ledger rows line unchecked without the flag 21ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 9ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 10ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 10ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 10ms
     ✓ starts at the call when the name sits on its own line under an open paren 9ms
     ✓ is stack-agnostic: pytest 10ms
     ✓ is stack-agnostic: go 9ms
     ✓ is stack-agnostic: rspec 9ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 10ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 10ms
     ✓ falls back to a suite line when nothing else carries the name 9ms
     ✓ is null when the name is not in the file, or there is no file 10ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 10ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 9ms
       ✓ tells two templates apart by their literal text 10ms
       ✓ finds one block for every row of the table 10ms
       ✓ reads an object-row `$name` placeholder 10ms
       ✓ matches no name with a template that holds no literal text 9ms
       ✓ prefers a test that carries the name literally over a template that matches it 10ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 12ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 10ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 10ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 12ms
       ✓ counts neighbouring placeholders as one hole 10ms
       ✓ matches a template's literal pieces only in order 10ms
       ✓ is null when neither a line nor a template matches the name 10ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 44ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 39ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 40ms
         ✓ starts a backtick table at its opening line, and locks its rows 40ms
         ✓ is null when a shallower line comes before the line that opens the table 11ms
         ✓ finds no each-title in console.log 11ms
         ✓ finds no each-title in util.format 10ms
         ✓ finds no each-title in a trailing comment 9ms
         ✓ finds no each-title in a SQL `$1` string 9ms
         ✓ finds no each-title in it("costs $5") 11ms
         ✓ matches a broad each-title only when its table holds the hole's text 10ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 36ms
         ✓ is null for a table held in a variable 11ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 11ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 11ms
         ✓ takes `%#` and `%$` as digits, without the table check 10ms
         ✓ reads Jest's `%p` placeholder 11ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 34ms
   ✓ blockedTests (3)
     ✓ reads the file, name, reason and task from a TASK or Gap BLOCKED test line 11ms
     ✓ reads a name holding escaped backticks whole, with real backticks 10ms
     ✓ ignores a BLOCKED line that names no test 11ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 266ms
     ✓ a planned test that passes is a vacuous gap, exit 1 198ms
     ✓ a planned test absent from a loaded report is a missing gap 239ms
     ✓ a file that fails to load is a red of kind red-not-loaded 236ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 243ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 62ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 326ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 278ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 202ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 49ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 343ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 208ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 269ms
       ✓ a later unproven result never replaces a proven red of the same lines 32ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 321ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 282ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 234ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 251ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 290ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 243ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 276ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 213ms
       ✓ a resumed tests red skips a taken-over entry 301ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 279ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 359ms
     ✓ green: a passed-accepted test is already landed, not a gap 279ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 230ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 238ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 236ms
       ✓ green leaves a changed test the plan no longer names out of changed 263ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 255ms
       ✓ green lists a changed test when test-first is not enforced 57ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 218ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 236ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 44ms
     ✓ green refuses a plan with no task markers 36ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 258ms
     ✓ green: --group audits only that group's tasks 218ms
     ✓ green: --group naming a group with no tasks is refused 38ms
     ✓ green: a code fence never closed is the reason, not missing task markers 33ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 264ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 271ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 238ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 293ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 301ms
     ✓ green: lists each gap kind, with the runner output 227ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 357ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 98ms
       ✓ green clears an exception-only task from a human commit 78ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests plan-check > plan-check --no-packing skips packing problems while keeping cap and format checks
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:3059:26
    3057|
    3058|     const skipped = await check("--existence=report", "--no-packing");
    3059|     expect(skipped.code).toBe(0);
       |                          ^
    3060|     expect(skipped.json.problems).toEqual([]);
    3061|     expect(report()).toContain("Problems: 0");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 254 passed (255)
   Start at  07:58:17
   Duration  25.80s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-tfnm5V/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1129-tighten-design-plan
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

Found 0 warnings and 0 errors.
Finished in 129ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1129-tighten-design-plan
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1129-tighten-design-plan

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (356 tests | 1 failed) 182ms
   ✓ interrupted reviewers (3)
     ✓ routes a different refused reviewer through its own continuation 2ms
     ✓ indexes interrupted review between Finish and Resume with its three carriers 5ms
     ✓ bounds interrupted reviewer recovery before completion 2ms
   ✓ finish repair (1)
     ✓ continues after a successful finish repair in every phase 1ms
   ✓ engine calls (19)
     ✓ auto calls only verbs and flags the CLI has 0ms
     ✓ design calls only verbs and flags the CLI has 1ms
     ✓ plan calls only verbs and flags the CLI has 0ms
     ✓ build calls only verbs and flags the CLI has 1ms
     ✓ debug calls only verbs and flags the CLI has 1ms
     ✓ ship calls only verbs and flags the CLI has 1ms
     ✓ the call check reports an unknown verb and an unknown flag 0ms
     ✓ no workflow names a removed sub-plan flag 1ms
     ✓ no prompt names a Result: launch line or a structured result file 6ms
     ✓ no workflow names a Result: line, a -result.json file or a result-file render 1ms
     ✓ no prompt or workflow names --result-file 2ms
     ✓ no workflow names decision-items.json or decisions compose 1ms
     ✓ no workflow names {OUTBOX_ROOT}/error.md or {OUTBOX}/stderr.log 1ms
     ✓ every workflow that passes --stderr-file says the file holds only the last 20 lines of stderr 1ms
     ✓ no prompt or workflow writes a file with a shell heredoc 2ms
     ✓ no bkit-build bash block puts the owner's words inside a double-quoted argument 0ms
     ✓ no workflow names the engine decision file or the build reason file, or passes the owner's words in --reason 1ms
     ✓ bkit-build records owner answers with one decisions apply call and routes a resumed pause with no question to decisions check 0ms
     ✓ the steps finish re-ask passes the printed problem 1ms
   ✓ bkit lookup (6)
     ✓ auto resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ design resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ plan resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ build resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ debug resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ ship resolves the binary once, in Step 1, and holds it as BKIT 0ms
   ✓ gate logs (13)
     ✓ auto writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ design writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ plan writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ build writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ debug writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ ship writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 0ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 0ms
     ✓ debug writes the trimmed gate log with `tests run --artifact` 0ms
     ✓ build never copies or clamps a gate log by hand 0ms
     ✓ debug never copies or clamps a gate log by hand 0ms
     ✓ build routes the test failures on the engine's count, never a count from the log 0ms
     ✓ debug routes the test failures on the engine's count, never a count from the log 0ms
   ✓ debug Step 1 start decisions (3)
     ✓ decides attempt, mode, repro and gates with one `status route --prompt-file` 1ms
     ✓ reconstructs nothing in shell or prose 0ms
     ✓ Step 3 reads `[live=off]` from the gates, never from the input file 0ms
   ✓ Step 1 FID check (10)
     ✓ design resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ plan resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ build resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ debug resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ ship resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ design writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ plan writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ build writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ debug writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ ship writes the session prompt to a file and reads it with `fids parse` 0ms
   ✓ resume facts (15)
     ✓ build resumes an open decision from `openDecision`, not a file scan 0ms
     ✓ build re-runs a red gate pause instead of asking it 0ms
     ✓ resume takes every pause returned by the engine, including a readable uncounted legacy pause 0ms
     ✓ the verify gate retry preserves its selected files and finishes with only the current run's evidence 11ms
     ✓ the holistic gate retry preserves its selected files and finishes with only the current run's evidence 9ms
     ✓ the Decision Pause holds rerunFrom from decisions counts 0ms
     ✓ each ordinary pause replaces its display and route after its final successful check 0ms
     ✓ a Try again on a gate-only verify or holistic pause takes the Gate rerun route before the fix-round routes 1ms
     ✓ a resumed counted pause restores RERUN_FROM before owner-answer routing 0ms
     ✓ a repaired pause uses the successful check's route and word-for-word loop display 0ms
     ✓ a valid counted resume refreshes its display and a readable legacy pause uses its own questions 0ms
     ✓ Resume asks every other open pause at Decision Pause step 3 0ms
     ✓ build leaves the red-gate re-run conditions to status resume 0ms
     ✓ bkit-build.md no longer mentions GATE_RERUN 0ms
     ✓ the Resume rule reads gateRerun and rerunFrom from status resume 0ms
   ✓ pre-worktree commit (3)
     ✓ design passes the repo root explicitly 0ms
     ✓ plan passes the repo root explicitly 0ms
     ✓ build passes the repo root explicitly 0ms
   ✓ Failure Path (23)
     ✓ design records the failure through one `workflows fail` call 0ms
     ✓ plan records the failure through one `workflows fail` call 2ms
     ✓ build records the failure through one `workflows fail` call 0ms
     ✓ debug records the failure through one `workflows fail` call 0ms
     ✓ ship records the failure through one `workflows fail` call 0ms
     ✓ design always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ plan always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ build always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ debug always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ design follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ plan follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ build follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ debug follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ ship follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ bkit-debug.md: the Loop Question's Stop takes the Failure Path's handover route, exit 80 included 0ms
     ✓ bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch 1ms
     ✓ bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch 0ms
     ✓ design removes only files the run created by mistake, never other agents' changes 0ms
     ✓ plan removes only files the run created by mistake, never other agents' changes 0ms
     ✓ build removes only files the run created by mistake, never other agents' changes 0ms
     ✓ debug removes only files the run created by mistake, never other agents' changes 0ms
     ✓ ship flushes through `workflows handover --flush` 0ms
     ✓ build routes exit 5 (lock left in place) on, like exit 0 0ms
   ❯ build (48)
     ✓ Step 13's diagnose agent reads the committed log, not the outbox copy 0ms
     ✓ writes the challenge attempt on every row, counted from the challenge's own rows 0ms
     ✓ Step 11 merges the findings into the plan and routes on the merge 0ms
     ✓ Step 11 records its round on the challenge row and reads it back from status.jsonl 0ms
     ✓ a resumed challenge pause rebuilds CHALLENGE_TASKS from `challenge merge`, not the decision file 0ms
     ✓ the decision row records its route, which `status resume` maps 0ms
     ✓ the last allowed challenge round never runs another 0ms
     ✓ challenge merge exit 23 gets the same one retry as exit 22 0ms
     ✓ an execute cap stop is a handover, never a FAIL attempt 0ms
     ✓ build challenge runs the size gate first 0ms
     ✓ Branch Sync merges docs and finishes as its own step 0ms
     ✓ Plan Convert checks the plan, converts one with no task markers, and re-checks 0ms
     ✓ Plan Convert leaves a valid plan with no newer comments alone 0ms
     ✓ build's comment numbers match the step table 7ms
     ✓ the convert step posts under Plan Convert's number and title 0ms
     ✓ Plan Convert's finish carries the plan-check log as an optional artifact 0ms
     ✓ Plan Current posts a comment whether it runs or skips 0ms
     ✓ Plan Current's skipped comment says no plan anchor 0ms
     ✓ issue comments newer than a valid plan send the build through convert once 0ms
     ✓ only convert reads the build-input file, and nothing reads a sub-plan 1ms
     ✓ Step 7 takes the next group's brief and hands execute its path 0ms
     ✓ Step 7 writes a group's tests with their own subagent, records them red and only then invokes execute 0ms
     ✓ a re-run gate that is still red reaches the Decision Pause through the round count 0ms
     ✓ a green re-run gate continues without asking 0ms
     ✓ Step 8 verifies a diff cut from the group's start commit 0ms
     ✓ the Decision Pause checks a red gate against the base commit before counting 0ms
     ✓ a red holistic gate routes to the holistic fix round with a Holistic gate Context line 0ms
     ✓ a holistic pause with a red gate asks the loop question and never routes continue 0ms
     ✓ the Decision Pause reads a red holistic gate's log for the base check 0ms
     ✓ Step 10 reads no cleanBase and holds no HOLISTIC_BASE 0ms
     ✓ a no-progress round after a red gate pauses with the loop question 0ms
     ✓ a failing gate or suite test is never a pause item 0ms
     ✓ group-mode verify logs no gap for a test the group gate runs 0ms
     ✓ the execute prompt logs `DONE — TASK {N}`, the line the brief and the commit check read 0ms
     ✓ a Fix now edit is checked with plan-check before the loop goes on 0ms
     ✓ a Fix now challenge task is rewritten to the owner's direction in place 0ms
     ✓ a hard blocker answered Fix now with no direction is asked again 0ms
     ✓ each Fix now item records its Fix task line before the decision row is finished 0ms
     ✓ Decision Pause step 5 records each Fix now item's Fix task line before tests plan-check 0ms
     × mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing 4ms
     ✓ the owner decisions contract names the task block as the Fix now carrier 0ms
     ✓ Decision Pause step 5 writes no second acceptance for a reopened DECIDED or ASSUMED pause 0ms
     ✓ an Accept replaces the task's TEST EXCEPTION field with the owner's reason and date 0ms
     ✓ build writes one input file with every input in Step 2, before any plan check 0ms
     ✓ convert and plan-generate prompts (3)
       ✓ convert copies an input's TEST EXCEPTION and never writes its own 0ms
       ✓ convert names no plan format but the task-block one 0ms
       ✓ convert reads the whole input file; the newer text wins where it and the plan disagree 0ms
     ✓ records the PR URL in artifacts, not a prUrl field 0ms
   ✓ live docs (1)
     ✓ live docs name no build step the table does not carry 2ms
   ✓ resume (10)
     ✓ design: the Resume line calls `status resume` 0ms
     ✓ plan: the Resume line calls `status resume` 0ms
     ✓ build: the Resume line calls `status resume` 0ms
     ✓ debug: the Resume line calls `status resume` 0ms
     ✓ ship: the Resume line calls `status resume` 0ms
     ✓ design: the step table matches the step headings and their --step= calls 1ms
     ✓ plan: the step table matches the step headings and their --step= calls 0ms
     ✓ build: the step table matches the step headings and their --step= calls 1ms
     ✓ debug: the step table matches the step headings and their --step= calls 1ms
     ✓ ship: the step table matches the step headings and their --step= calls 0ms
   ✓ plan convert skip row (1)
     ✓ writes a build-plan-convert row on the no-conversion route 0ms
   ✓ promoted parsers (1)
     ✓ holds the workflows to the step table 2ms
   ✓ debug (1)
     ✓ records the PR URL in artifacts, not a prUrl field 0ms
   ✓ verdict headers re-ask on PENDING (exit 5) as well as invalid (exit 6) (10)
     ✓ design: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ plan: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ build: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ debug: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ ship: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ design never reads a verdict outside `steps finish` 0ms
     ✓ plan never reads a verdict outside `steps finish` 0ms
     ✓ build never reads a verdict outside `steps finish` 0ms
     ✓ debug never reads a verdict outside `steps finish` 0ms
     ✓ ship never reads a verdict outside `steps finish` 0ms
   ✓ status route --require=strategy (3)
     ✓ status route --require=strategy is used at exactly the four strategy-routing sites 1ms
     ✓ every strategy route site holds repeatTests and passes Repeat tests in the agent Context 1ms
     ✓ gaps remediate and failure diagnose apply PIVOT and FINAL to Repeat tests only 0ms
   ✓ auto (2)
     ✓ resolves phase, mode and the CI context with one `runs context` call 0ms
     ✓ workflows impose no blanket runtime deadline on workflows or subagents 1ms
   ✓ diff per reader (10)
     ✓ build /Failure Path/ writes the diff right before its agents 0ms
     ✓ build /Step 10 — / writes the diff right before its agents 0ms
     ✓ build /Step 11 — Build Challenge/ writes the diff right before its agents 0ms
     ✓ debug /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Step 5 — / writes the diff right before its agents 0ms
     ✓ build group verify cuts its own diff from the group's start, right before the agent 0ms
     ✓ build hands no agent a raw `git diff` 0ms
     ✓ debug hands no agent a raw `git diff` 0ms
     ✓ ship hands no agent a raw `git diff` 0ms
   ✓ ship (8)
     ✓ ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-12 0ms
     ✓ post-merge check reads the capstone job alone, at the squash commit 0ms
     ✓ the post-merge gate does its own wait: one command, no separate probe or wait 0ms
     ✓ the close removes the worktree and deletes the branch through the command, then leaves it 0ms
     ✓ brings local dev level through `branches sync-dev`, never a checkout 0ms
     ✓ skill prune warns and carries on rather than stopping the ship 0ms
     ✓ re-validates through `runs revalidate` and merges through `prs merge --match-head` 0ms
     ✓ closes through `workflows close --flush` 0ms
   ✓ plan caps (2)
     ✓ no prompt or workflow states a literal group cap 3ms
     ✓ plan and build hold the caps `repo info` prints 0ms
   ✓ plan (4)
     ✓ plan runs one review round 0ms
     ✓ bkit-plan runs plan-check after every plan-writing step 0ms
     ✓ Fetch Context passes related-issues.md as a derived artifact 0ms
     ✓ carries draft formatting findings through review and update, with a strict final check 0ms
   ✓ design and plan close (9)
     ✓ uses phase-owned related issue paths for every tracker 9ms
     ✓ replaces each phase fallback with one complete fenced result 4ms
     ✓ design lands on dev through `branches land` 0ms
     ✓ plan lands on dev through `branches land` 0ms
     ✓ design reads its related issues through one `issues related` call 0ms
     ✓ plan reads its related issues through one `issues related` call 0ms
     ✓ debug reads its related issues through one `issues related` call 0ms
     ✓ design close names the file that holds the open questions 0ms
     ✓ plan close names the file that holds the open questions 0ms
   ✓ PR fallback (6)
     ✓ auto: every create_pull_request step passes the printed bodyFile 0ms
     ✓ design: every create_pull_request step passes the printed bodyFile 0ms
     ✓ plan: every create_pull_request step passes the printed bodyFile 0ms
     ✓ build: every create_pull_request step passes the printed bodyFile 0ms
     ✓ debug: every create_pull_request step passes the printed bodyFile 0ms
     ✓ ship: every create_pull_request step passes the printed bodyFile 0ms
   ✓ highest-version lookups (2)
     ✓ design never lists versions with an `ls` glob 0ms
     ✓ plan never lists versions with an `ls` glob 0ms
   ✓ summary step (5)
     ✓ design writes its summary with `workflows summary`, no summary subagent 0ms
     ✓ plan writes its summary with `workflows summary`, no summary subagent 0ms
     ✓ build writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ debug writes its summary with `workflows summary`, no summary subagent 0ms
     ✓ ship writes its summary with `workflows summary`, no summary subagent 0ms
   ✓ locks (5)
     ✓ design's Locks header no longer waits on the lock file's age 0ms
     ✓ plan's Locks header no longer waits on the lock file's age 0ms
     ✓ build's Locks header no longer waits on the lock file's age 0ms
     ✓ debug's Locks header no longer waits on the lock file's age 0ms
     ✓ ship's Locks header no longer waits on the lock file's age 0ms
   ✓ final return at the close (10)
     ✓ design builds its final message in `workflows close` and displays it verbatim 0ms
     ✓ plan builds its final message in `workflows close` and displays it verbatim 0ms
     ✓ build builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ debug builds its final message in `workflows close` and displays it verbatim 0ms
     ✓ ship builds its final message in `workflows close` and displays it verbatim 0ms
     ✓ design passes its summary file 0ms
     ✓ plan passes its summary file 0ms
     ✓ build passes its summary file 0ms
     ✓ debug passes its summary file 0ms
     ✓ ship passes its summary path plus the missing-summary line 0ms
   ✓ issue-less runs (74)
     ✓ design: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ plan: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 0ms
     ✓ build: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ debug: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 0ms
     ✓ ship: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 0ms
     ✓ design: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ plan: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ build: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ debug: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ ship: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ design: no wired-tracker block STOPs on a missing issue 0ms
     ✓ plan: no wired-tracker block STOPs on a missing issue 0ms
     ✓ build: no wired-tracker block STOPs on a missing issue 0ms
     ✓ debug: no wired-tracker block STOPs on a missing issue 0ms
     ✓ ship: no wired-tracker block STOPs on a missing issue 0ms
     ✓ design: fids resolve and steps gate carry --issue in every workflow 1ms
     ✓ plan: fids resolve and steps gate carry --issue in every workflow 1ms
     ✓ build: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ debug: fids resolve and steps gate carry --issue in every workflow 1ms
     ✓ ship: fids resolve and steps gate carry --issue in every workflow 1ms
     ✓ design: the No issue bullet sits in a tracker true block 0ms
     ✓ plan: the No issue bullet sits in a tracker true block 0ms
     ✓ build: the No issue bullet sits in a tracker true block 0ms
     ✓ debug: the No issue bullet sits in a tracker true block 0ms
     ✓ ship: the No issue bullet sits in a tracker true block 0ms
     ✓ design: final messages start with the no-issue warning clause 0ms
     ✓ plan: final messages start with the no-issue warning clause 0ms
     ✓ build: final messages start with the no-issue warning clause 0ms
     ✓ debug: final messages start with the no-issue warning clause 0ms
     ✓ ship: final messages start with the no-issue warning clause 0ms
     ✓ design: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ plan: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ build: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ debug: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ ship: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ design: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ plan: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ build: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ debug: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ ship: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ ship checks the plan with `fids plans`; build checks it with `tests plan-check` 1ms
     ✓ plan reads the parent design and audit reports from `fids design` 0ms
     ✓ design: the merge MCP fallback asserts base.ref = dev before merging 0ms
     ✓ plan: the merge MCP fallback asserts base.ref = dev before merging 0ms
     ✓ ship's merge MCP fallback proves the scoped dev base through the engine before merging 0ms
     ✓ design: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ plan: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ build: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ debug: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ ship: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ design: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ plan: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ debug: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ design: tracker gate items name the attempt, never its skip rule 0ms
     ✓ plan: tracker gate items name the attempt, never its skip rule 0ms
     ✓ build: tracker gate items name the attempt, never its skip rule 0ms
     ✓ debug: tracker gate items name the attempt, never its skip rule 0ms
     ✓ ship: tracker gate items name the attempt, never its skip rule 0ms
     ✓ design: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ plan: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ build: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ debug: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ ship: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ design: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ plan: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ build: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ debug: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ ship: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ build 16.9 and debug 11.9 post-push label re-reads skip when ISSUE_ID is empty 1ms
     ✓ build 16.9 and debug 11.9 report a removed bkit:auto and stop nothing 1ms
     ✓ build Step 1 blocker check skips when ISSUE_ID is empty 0ms
     ✓ design Step 11 requires an issue 0ms
     ✓ design Step 11 posts plans 0ms
     ✓ debug Step 1 never probes for a PR on dev or main 0ms
   ✓ workflow routing (5)
     ✓ AGENTS.md sends only a bkit-{command} prompt to router.md 0ms
     ✓ router.md hands back a prompt that only mentions a workflow 0ms
     ✓ router.md reads the issue through bkit verbs, never a tracker MCP tool 0ms
     ✓ router.md names an existing command file for every host and command 0ms
     ✓ phase workflows read the issue themselves, never from AGENTS.md 1ms
   ✓ debug on dev (5)
     ✓ debug passes --base only when it runs in place on dev, outside the no-leak scan 0ms
     ✓ build migration scan and debug off-dev no-leak scan pass --base=origin/dev 0ms
     ✓ debug Steps 9 and 10 push nothing on dev 0ms
     ✓ the TRIGGER_PR commit is unreachable on dev 0ms
     ✓ debug stops and asks on a foreign path 0ms
   ✓ ship deferred sweep base (1)
     ✓ ship sweep and Failure Path context diff lines pass --base=origin/dev 0ms
   ✓ input files (2)
     ✓ every agent that reads a `*-input-*.md` file carries the newer-wins bullet 2ms
     ✓ a re-run reads its previous design or plan as superseded context, never as a constraint 0ms
   ✓ fix loops ask only when the last round made no progress (5)
     ✓ build takes a further test round without asking unless the trend is stuck or worse 0ms
     ✓ debug takes a further fix or soak attempt without asking unless the trend is stuck or worse 0ms
     ✓ debug Loop Question states the engine's trend line, never a fixed claim 0ms
     ✓ debug Loop Question at the used-up soak limit states the trend line 0ms
     ✓ ship asks the Merge Question only when the merge attempts are used up 0ms
   ✓ build publish ending (8)
     ✓ resolves publish through status route 0ms
     ✓ re-derives publish on resume 0ms
     ✓ warns when a non-LOCAL run resolves publish false 0ms
     ✓ skips push, PR and CI on a held close 0ms
     ✓ keeps the publish=true close path 0ms
     ✓ appends the held roadmap row without roadmap mirror 0ms
     ✓ makes Gate 15 conditional on the held path 0ms
     ✓ runs only the close gate on the held path 0ms
   ✓ build Decision Pause continue route (8)
     ✓ a verify or holistic pause routes continue before the verify and holistic re-runs 1ms
     ✓ the Decision Pause continue route is taken only through decisions skip 0ms
     ✓ continue sends holistic to Step 11 and verify to the decision tick then Step 7 0ms
     ✓ the continue decision tick runs before the build-decision row is recorded 0ms
     ✓ the holistic continue tick runs without --group before the build-decision row is recorded 0ms
     ✓ both VERIFY_GAPS lists title an item Task {N} for the decision tick 0ms
     ✓ a verify or holistic decision file records Source changed and a resume holds it 1ms
     ✓ the continue decision tick routes a non-zero exit to the Failure Path 0ms
   ✓ questions never re-run a check without a change (1)
     ✓ debug and ship questions offer no answer that re-runs a check without a change 0ms
   ✓ planned tests a code step changed (9)
     ✓ an exit 11 re-ask offers the BLOCKED test line the engine reads 1ms
     ✓ Step 15 asks once about planned tests a code step changed, before the unproven ones 0ms
     ✓ a changed-test item offers Accept or Stop, recommended Accept 0ms
     ✓ the execute prompt's BLOCKED test line is one the engine reads 0ms
     ✓ the remediate prompt's BLOCKED test line is one the engine reads 0ms
     ✓ a changed-test item shows the test's line diff since its baseline 0ms
     ✓ the code prompts say a BLOCKED line lets through only a change that adds lines 0ms
     ✓ the verify prompt notes a planned test a code step changed and raises no gap 0ms
     ✓ the verify prompt reads a changed test's added lines for a skip, an early return or a reassignment 0ms
   ✓ build planned-test takeovers (2)
     ✓ the build routes a tests-step exit 11 once, and leaves the takeover write to the engine 1ms
     ✓ Step 8 runs pending takeovers first, and a holistic fix goes back through Step 7 1ms
   ✓ build gaps-fix source checks (1)
     ✓ bkit-build gaps-fix source checks measure from the previous step, never HEAD~1 1ms
   ✓ Owner Answers comment posts (1)
     ✓ plan and design post the Owner Answers comment with the run's status file before the round's commit 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > build > mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing
AssertionError: expected '       "{BKIT}" tests plan-check --pl…' to contain '--no-packing'

Expected: "--no-packing"
Received: "       "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md""

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:1431:26
    1429|     const fixChecks = commandLines(step5, "tests plan-check");
    1430|     expect(fixChecks).toHaveLength(1);
    1431|     expect(fixChecks[0]).toContain("--no-packing");
       |                          ^
    1432|
    1433|     const step8 = stepBody(build, /Step 8 — Plan Verify/);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 355 passed (356)
   Start at  07:58:43
   Duration  420ms (tests 52%, import 25%, transform 19%, setup 4%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-sCBIJJ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
