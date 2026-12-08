Enforced: true
Red: 6
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202611/1002-build-one-planned-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 16 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline" | red | failure: expected [] to deeply equal [ ObjectContaining{…} ] |
| 17 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "addTakeoverTasks rejects placing a new takeover task into an earlier reused group ahead of its from owner" | red | failure: expected [Function allocate] to throw an error |
| 18 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups" | red | failure: expected { group: 3, tasks: [ 3 ] } to deeply equal { group: 4, tasks: [ 4 ] } |
| 19 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green" | red | failure: expected +0 to be 11 // Object.is equality |
| 19 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11" | red | failure: expected +0 to be 11 // Object.is equality |
| 20 | `.bkit/core/engine/commands/workflow/tests.test.ts` "lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts" | red | failure: expected [ { test: 'src/a.test.ts', …(8) } ] to deeply equal [] |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 174ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (17 tests | 3 failed) 20477ms
   ✓ the planned-test lock across groups (1)
     ✓ a persisted cross-group code change remains readable by later steps and green 1414ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 715ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 631ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 670ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 641ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 622ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 320ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 349ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 349ms
     ✓ the code step's refusal identifies the recorded red to restore 340ms
   ❯ a takeover of an earlier task's planned test (7)
     ✓ a takeover across groups lets the next code step finish 605ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 1736ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 2787ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 4273ms
     × a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline 2374ms
     × an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green 935ms
     × rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11 1715ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts > a takeover of an earlier task's planned test > a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline
AssertionError: expected [] to deeply equal [ ObjectContaining{…} ]

- Expected
+ Received

- [
-   ObjectContaining {
-     "name": "adds a row",
-     "task": 1,
-     "test": "src/a.test.ts",
-   },
- ]
+ []

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts:1237:41
    1235|       ),
    1236|     );
    1237|     expect(rejectedGreen.json.unproven).toEqual([
       |                                         ^
    1238|       expect.objectContaining({ task: 1, test: FIRST.file, name: FIRST…
    1239|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts > a takeover of an earlier task's planned test > an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green
AssertionError: expected +0 to be 11 // Object.is equality

- Expected
+ Received

- 11
+ 0

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts:1370:33
    1368|       ),
    1369|     );
    1370|     expect(forgedFinish.status).toBe(11);
       |                                 ^
    1371|     expect(forgedFinish.json.tests).toEqual([{ test: FIRST.file, name:…
    1372|     expect(forgedGreen.json.unproven).toEqual([

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts > a takeover of an earlier task's planned test > rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11
AssertionError: expected +0 to be 11 // Object.is equality

- Expected
+ Received

- 11
+ 0

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts:1543:36
    1541|       ),
    1542|     );
    1543|     expect(rewrittenFinish.status).toBe(11);
       |                                    ^
    1544|     expect(rewrittenFinish.json.tests).toEqual([{ test: FIRST.file, na…
    1545|     expect(rewrittenGreen.json.unproven).toEqual([

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 14 passed (17)
   Start at  18:44:23
   Duration  20.78s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-7Lo7B6/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tasks.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tasks.test.ts

Found 0 warnings and 0 errors.
Finished in 146ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tasks.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tasks.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned

 ❯ .bkit/core/engine/commands/workflow/tasks.test.ts (68 tests | 2 failed) 2644ms
   ✓ bkit tasks tick (31)
     ✓ tick --decision ticks the tasks of accepted verify-gap items 5ms
     ✓ tick --decision ticks a task whose item title reads TASK {N} 2ms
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
     ✓ tick refuses a call with no --group or with neither selector 0ms
   ✓ bkit tasks open (5)
     ✓ open lists tasks with no done line 1ms
     ✓ open sets handover only when a task is open 1ms
     ✓ open does not list a ticked task with no log line 1ms
     ✓ open lists an unticked task with no log line next to a ticked one 0ms
     ✓ open refuses a plan with no task blocks 0ms
   ✓ bkit tasks currency (6)
     ✓ currency matches a task on a moved symbol 107ms
     ✓ currency leaves run logs out: a symbol named only in another plan's log matches no task 99ms
     ✓ currency emits no hunk outside the matched set 101ms
     ✓ currency refuses a plan with no task blocks 39ms
     ✓ currency exits 0 with no hunks when no task matches 95ms
     ✓ currency judges base...against (origin/dev), not base...HEAD 149ms
   ❯ bkit tasks takeover (26)
     ✓ addTakeoverTasks appends a takeover task in a new last group that plan-check accepts 56ms
     ✓ addTakeoverTasks reuses the open task on a second call 57ms
     ✓ a refusal batch opens one fresh takeover group when the last group is at the task cap 121ms
     ✓ a refusal batch opens one fresh takeover group when the last group is at the test cap 69ms
     ✓ pending takeovers recognizes a red recorded under the same key in another group 53ms
     ✓ a takeover reuses an open later task whose TEST FIRST already names the test 55ms
     ✓ a conflicting takeover allocation preserves the plan and status 91ms
     ✓ packs a refusal larger than the task cap and records every test exactly once 89ms
     ✓ packs a feasible mixed-file refusal after reconsidering an earlier task 83ms
     ✓ an oversized refusal leaves the plan and status byte-identical 48ms
     ✓ addTakeoverTasks adds a new task when the open takeover task already has a red record 64ms
     ✓ addTakeoverTasks reuses the new task on a repeat call after a recorded takeover 68ms
     ✓ addTakeoverTasks writes only the missing row when a run stopped after the plan write 63ms
     ✓ addTakeoverTasks puts a second contradiction into the same pending group 61ms
     ✓ addTakeoverTasks writes a name holding backticks so the plan reads the same name back 56ms
     ✓ addTakeoverTasks takes the matrix tier from the test file's name 52ms
     ✓ tasks takeover refuses a call without --pending: steps finish adds the tasks 41ms
     ✓ tasks takeover --pending prints the group until its tests are recorded 53ms
     ✓ a refusal whose changing task sits in a later group than the reused owner does not write an invalid DEPENDS ON 52ms
     ✓ addTakeoverTasks compares open later owners by plan order when an earlier group holds a higher-numbered task 57ms
     ✓ addTakeoverTasks deduplicates suite-path and bare-name entries for the same test 54ms
     ✓ pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group 120ms
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 243ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 194ms
     × addTakeoverTasks rejects placing a new takeover task into an earlier reused group ahead of its from owner 57ms
     × pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups 62ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tasks.test.ts > bkit tasks takeover > addTakeoverTasks rejects placing a new takeover task into an earlier reused group ahead of its from owner
AssertionError: expected [Function allocate] to throw an error

- Expected:
null

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/tasks.test.ts:1755:22
    1753|         () => {},
    1754|       );
    1755|     expect(allocate).toThrow(/takeover allocation conflict/);
       |                      ^
    1756|     expect(plan()).toBe(beforePlan);
    1757|     expect(read(path.join(cwd, STATUS))).toBe(beforeStatus);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/tasks.test.ts > bkit tasks takeover > pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups
AssertionError: expected { group: 3, tasks: [ 3 ] } to deeply equal { group: 4, tasks: [ 4 ] }

- Expected
+ Received

  {
-   "group": 4,
+   "group": 3,
    "tasks": [
-     4,
+     3,
    ],
  }

 ❯ .bkit/core/engine/commands/workflow/tasks.test.ts:1773:44
    1771|       plan().replace("- [ ] **TASK 3:**", "- [x] **TASK 3:**"),
    1772|     );
    1773|     expect((await pending()).json.pending).toEqual({
       |                                            ^
    1774|       group: 4,
    1775|       tasks: [4],

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 66 passed (68)
   Start at  18:44:45
   Duration  2.89s (tests 94%, import 3%, transform 2%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-KlZ7rt/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

Found 0 warnings and 0 errors.
Finished in 117ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (248 tests | 1 failed) 29577ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 41ms
     ✓ records the selected run's failed job count 15ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 15ms
     ✓ runs local gates only after current-generation remediation or soak 590ms
     ✓ rejects CI rounds without active matching debug selection 13ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 10ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 20ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 19ms
     ✓ no package.json, no scripts, or unparseable -> null 38ms
     ✓ debug's live-first chain stops at the deepest declared tier 19ms
     ✓ with no e2e gate, debug runs the integration gate build runs 21ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 423ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 181ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 12ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 160ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 165ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 160ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 162ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 168ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 61ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 22ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 33ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 217ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 221ms
     ✓ --gate and --log are required 10ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 186ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 172ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 165ms
     ✓ PASS is 0 failures with or without reports 207ms
     ✓ clears a previous attempt's reports before the gate runs 162ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 157ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 190ms
     ✓ a log under the outbox is named main-checkout relative in the record 188ms
     ✓ a log small enough is copied whole: not clamped, raw null 170ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 159ms
     ✓ --artifact needs --fid and --step 12ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 341ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 217ms
     ✓ numbers runs within the workflow's active run and per step 333ms
     ✓ tests run --file records the tested snapshot on its test-run row 234ms
     ✓ a FAIL test-run row records each failing case as file and name 216ms
     ✓ a PASS test-run row records no failed tests 328ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 226ms
     ✓ without --file no row is written and the output carries row null 166ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 13ms
   ✓ bkit tests run --changed-since (19)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 263ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 232ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 93ms
     ✓ the nothing-to-run row records the tested snapshot 99ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 91ms
     ✓ an empty selection whose raw log cannot be written records no PASS 95ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 402ms
     ✓ --since-pass-of skips failing runs and steps it does not name 458ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 383ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 279ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 57ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 283ms
     ✓ changed-since refuses a sha that names no commit 68ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 299ms
     ✓ a deleted file that no file mentions passes and the log says so 142ms
     ✓ a failed importer search runs the whole check 302ms
     ✓ --changed-since=feature-base starts at the feature's start commit 306ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 54ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 277ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 221ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 204ms
     ✓ a failing required push gate leaves the failed marker 191ms
     ✓ uncommitted code blocks the receipt until it is committed 283ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 210ms
     ✓ only the required push gate records a receipt 253ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 289ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 12ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 11ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 12ms
     ✓ keeps each case's classname and file attribute 12ms
     ✓ no testcase elements -> empty 12ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 14ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (9)
     ✓ a red is the named test failing or erroring 12ms
     ✓ state: no report (misspelled path) 12ms
     ✓ state: load error named after the file 13ms
     ✓ state: zero tests 13ms
     ✓ state: the named test passed (code written first) 12ms
     ✓ state: the named test skipped (filter matched nothing) 12ms
     ✓ state: other tests only 12ms
     ✓ a name only matches whole trailing segments 12ms
     ✓ green needs every case of the named test to pass 16ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 17ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 13ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 12ms
     ✓ narrows to one group's tasks 12ms
     ✓ reads no task from old-format task lines 13ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 13ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 13ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 12ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 13ms
   ✓ lockBaselines and takeovers (5)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 15ms
     ✓ lockBaselines follows a takeover chain to the newest lines 15ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 13ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 13ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 15ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 14ms
   ✓ checkPlanText (4)
     ✓ sizes each group and task, and lists each problem with its line 15ms
     ✓ refuses a task that depends on itself 18ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 16ms
     ✓ reads a CRLF plan's Reuse Inventory 16ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 18ms
     ✓ the change-shape example in trackers.md parses 17ms
     ✓ change issue form example passes plan-check 23ms
     ✓ trackers.md change example shows every task field 19ms
     ✓ the shipped change form shows every plan cap with its settings default 34ms
     ✓ this repo's change form shows every plan cap with its settings default 20ms
     ✓ trackers.md shows each plan cap it names with its settings default 17ms
     ✓ README.md shows each plan cap it names with its settings default 15ms
     ✓ this repo's change form shows the caps this repo's package.json sets 16ms
   ✓ bkit tests plan-check (40)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 54ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 35ms
     ✓ states the caps the template and workflows doc name 16ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 28ms
     ✓ plan-check refuses a task without DONE WHEN 37ms
     ✓ plan-check refuses DEPENDS ON a later group 61ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 57ms
     ✓ plan-check matches a Markdown heading symbol 56ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 37ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 39ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 39ms
     ✓ plan-check skips existence on ticked tasks 38ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 58ms
     ✓ plan-check refuses an unmapped matrix row 40ms
     ✓ plan-check refuses a delete with no supersession row 59ms
     ✓ plan-check refuses a matrix row mapped to two tasks 38ms
     ✓ plan-check refuses rows left in the old column order under the template header 37ms
     ✓ plan-check refuses rows with an extra cell under the template header 39ms
     ✓ plan-check refuses a task no matrix row maps to 41ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 60ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 38ms
     ✓ plan-check refuses a matrix header with an extra leading # column 35ms
     ✓ plan-check refuses a matrix header with Task not last 34ms
     ✓ plan-check refuses synonym matrix column names 33ms
     ✓ plan-check refuses a matrix header with no closing pipe 33ms
     ✓ plan-check accepts the template matrix header in any letter case 34ms
     ✓ plan-check refuses a Task cell naming an undefined task 34ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 51ms
     ✓ plan-check refuses a group with 6 tasks 36ms
     ✓ plan-check refuses a group with 26 planned tests 36ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 36ms
     ✓ plan-check report lists groups, not a verdict 39ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 34ms
     ✓ plan-check follows bkit.workflows.tasks 55ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 52ms
     ✓ a missing plan file is a usage error 15ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 52ms
       ✓ refuses a missing or unfilled Ledger rows line 78ms
       ✓ passes when the plan parses and every key has a decision or deferral row 62ms
       ✓ leaves the Ledger rows line unchecked without the flag 36ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 15ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 15ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 15ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 15ms
     ✓ starts at the call when the name sits on its own line under an open paren 14ms
     ✓ is stack-agnostic: pytest 15ms
     ✓ is stack-agnostic: go 16ms
     ✓ is stack-agnostic: rspec 14ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 15ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 14ms
     ✓ falls back to a suite line when nothing else carries the name 14ms
     ✓ is null when the name is not in the file, or there is no file 16ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 16ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 39ms
       ✓ tells two templates apart by their literal text 16ms
       ✓ finds one block for every row of the table 14ms
       ✓ reads an object-row `$name` placeholder 13ms
       ✓ matches no name with a template that holds no literal text 13ms
       ✓ prefers a test that carries the name literally over a template that matches it 13ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 14ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 13ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 14ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 17ms
       ✓ counts neighbouring placeholders as one hole 19ms
       ✓ matches a template's literal pieces only in order 14ms
       ✓ is null when neither a line nor a template matches the name 14ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 61ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 62ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 51ms
         ✓ starts a backtick table at its opening line, and locks its rows 51ms
         ✓ is null when a shallower line comes before the line that opens the table 12ms
         ✓ finds no each-title in console.log 13ms
         ✓ finds no each-title in util.format 12ms
         ✓ finds no each-title in a trailing comment 12ms
         ✓ finds no each-title in a SQL `$1` string 12ms
         ✓ finds no each-title in it("costs $5") 13ms
         ✓ matches a broad each-title only when its table holds the hole's text 12ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 42ms
         ✓ is null for a table held in a variable 13ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 12ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 13ms
         ✓ takes `%#` and `%$` as digits, without the table check 13ms
         ✓ reads Jest's `%p` placeholder 12ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 46ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 261ms
     ✓ a planned test that passes is a vacuous gap, exit 1 211ms
     ✓ a planned test absent from a loaded report is a missing gap 214ms
     ✓ a file that fails to load is a red of kind red-not-loaded 356ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 255ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 82ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 342ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 299ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 215ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 54ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 438ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 257ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 295ms
       ✓ a later unproven result never replaces a proven red of the same lines 41ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 379ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 326ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 362ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 284ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 378ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 433ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 354ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 244ms
       ✓ a resumed tests red skips a taken-over entry 307ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 334ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 464ms
     ✓ green: a passed-accepted test is already landed, not a gap 285ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 267ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 269ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 300ms
       ✓ green leaves a changed test the plan no longer names out of changed 340ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 335ms
       ✓ green lists a changed test when test-first is not enforced 80ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 476ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 229ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 56ms
     ✓ green refuses a plan with no task markers 46ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 277ms
     ✓ green: --group audits only that group's tasks 329ms
     ✓ green: --group naming a group with no tasks is refused 47ms
     ✓ green: a code fence never closed is the reason, not missing task markers 42ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 302ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 468ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 257ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 357ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 458ms
     ✓ green: lists each gap kind, with the runner output 343ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 718ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 138ms
       ✓ green clears an exception-only task from a human commit 109ms
   ❯ lockBaselines across build restarts (1)
     × lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts 193ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > lockBaselines across build restarts > lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts
AssertionError: expected [ { test: 'src/a.test.ts', …(8) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "block": "897b1e68f588cbdbad780c5e0fc166f969ca8c01",
+     "fromChange": false,
+     "name": "adds a row",
+     "origin": "2b27e04c59ad90a579609b7a460c5a5c3cf9394c",
+     "reasons": [],
+     "task": 1,
+     "test": "src/a.test.ts",
+     "text": "2b27e04c59ad90a579609b7a460c5a5c3cf9394c",
+     "wholeFile": false,
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:5207:67
    5205|         .filter((r) => r.workflow === "build");
    5206|
    5207|     expect(touchedTests(cwd, STATUS, "build", planBody, planAbs)).toEq…
       |                                                                   ^
    5208|     expect(
    5209|       lockBaselines(buildRows(), null, {

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 247 passed (248)
   Start at  18:44:49
   Duration  29.87s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-WfyRdO/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
