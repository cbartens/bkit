Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1062-code-step-re-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 2 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row" | red | failure: expected +0 to be 2 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red when the only open build-plan-tests row is uncommitted" | red | failure: expected +0 to be 2 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row" | red | failure: expected +0 to be 2 // Object.is equality |
| 4 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window" | red | failure: expected +0 to be 2 // Object.is equality |
| 5 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order" | red | failure: expected +0 to be 2 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 282ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (19 tests | 1 failed) 52780ms
   ❯ the planned-test lock across groups (3)
     ✓ a persisted cross-group code change remains readable by later steps and green 3184ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 2034ms
     × blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row 2849ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 1636ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 1526ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 1470ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 1505ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 1341ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 824ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 1031ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 1034ms
     ✓ the code step's refusal identifies the recorded red to restore 1036ms
   ✓ a takeover of an earlier task's planned test (7)
     ✓ a takeover across groups lets the next code step finish 2113ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 4324ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 6249ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 7101ms
     ✓ a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline 6337ms
     ✓ an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green 1898ms
     ✓ rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11 5283ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts > the planned-test lock across groups > blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts:519:29
    517|     );
    518|
    519|     expect(rogueRed.status).toBe(2);
       |                             ^
    520|     expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-2-2.md")…
    521|     expect(statusAfter).toBe(statusBefore);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
   Start at  10:38:03
   Duration  53.41s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-5kkIgA/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

Found 0 warnings and 0 errors.
Finished in 454ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (263 tests | 4 failed) 89250ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 45ms
     ✓ records the selected run's failed job count 36ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 41ms
     ✓ runs local gates only after current-generation remediation or soak 1271ms
     ✓ rejects CI rounds without active matching debug selection 60ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 44ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 94ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 117ms
     ✓ no package.json, no scripts, or unparseable -> null 171ms
     ✓ debug's live-first chain stops at the deepest declared tier 92ms
     ✓ with no e2e gate, debug runs the integration gate build runs 107ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 544ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 484ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 48ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 577ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 487ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 512ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 520ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 474ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 199ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 119ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 201ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 446ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 624ms
     ✓ --gate and --log are required 42ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 477ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 471ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 473ms
     ✓ PASS is 0 failures with or without reports 691ms
     ✓ clears a previous attempt's reports before the gate runs 511ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 729ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 604ms
     ✓ a log under the outbox is named main-checkout relative in the record 580ms
     ✓ a log small enough is copied whole: not clamped, raw null 521ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 862ms
     ✓ --artifact needs --fid and --step 36ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1596ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 1102ms
     ✓ numbers runs within the workflow's active run and per step 1318ms
     ✓ tests run --file records the tested snapshot on its test-run row 690ms
     ✓ a FAIL test-run row records each failing case as file and name 620ms
     ✓ a PASS test-run row records no failed tests 1193ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 683ms
     ✓ without --file no row is written and the output carries row null 464ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 37ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 911ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 866ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 360ms
     ✓ the nothing-to-run row records the tested snapshot 325ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 281ms
     ✓ an empty selection whose raw log cannot be written records no PASS 263ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1146ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 905ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1161ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 876ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 646ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 143ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 744ms
     ✓ changed-since refuses a sha that names no commit 206ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 821ms
     ✓ a deleted file that no file mentions passes and the log says so 346ms
     ✓ a failed importer search runs the whole check 673ms
     ✓ --changed-since=feature-base starts at the feature's start commit 736ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 155ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 650ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 526ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 553ms
     ✓ a failing required push gate leaves the failed marker 502ms
     ✓ uncommitted code blocks the receipt until it is committed 735ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 761ms
     ✓ only the required push gate records a receipt 623ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 615ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 21ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 21ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 21ms
     ✓ keeps each case's classname and file attribute 22ms
     ✓ no testcase elements -> empty 24ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 30ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (9)
     ✓ a red is the named test failing or erroring 29ms
     ✓ state: no report (misspelled path) 26ms
     ✓ state: load error named after the file 25ms
     ✓ state: zero tests 23ms
     ✓ state: the named test passed (code written first) 31ms
     ✓ state: the named test skipped (filter matched nothing) 31ms
     ✓ state: other tests only 25ms
     ✓ a name only matches whole trailing segments 27ms
     ✓ green needs every case of the named test to pass 24ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 28ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 25ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 25ms
     ✓ narrows to one group's tasks 25ms
     ✓ reads no task from old-format task lines 23ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 24ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 28ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 26ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 25ms
   ✓ lockBaselines and takeovers (5)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 25ms
     ✓ lockBaselines follows a takeover chain to the newest lines 24ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 26ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 25ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 30ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 29ms
   ✓ checkPlanText (7)
     ✓ sizes each group and task, and lists each problem with its line 25ms
     ✓ refuses a task that depends on itself 28ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 28ms
     ✓ reads a CRLF plan's Reuse Inventory 28ms
     ✓ flags adjacent unticked groups that fit in one group 32ms
     ✓ allows adjacent groups whose merged tasks or tests exceed caps 31ms
     ✓ ignores packing when an adjacent group has completed tasks 31ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 32ms
     ✓ the change-shape example in trackers.md parses 32ms
     ✓ change issue form example passes plan-check 46ms
     ✓ trackers.md change example shows every task field 37ms
     ✓ the shipped change form shows every plan cap with its settings default 27ms
     ✓ this repo's change form shows every plan cap with its settings default 27ms
     ✓ trackers.md shows each plan cap it names with its settings default 28ms
     ✓ README.md shows each plan cap it names with its settings default 28ms
     ✓ this repo's change form shows the caps this repo's package.json sets 26ms
   ✓ bkit tests plan-check (41)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 102ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 57ms
     ✓ states the caps the template and workflows doc name 29ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 51ms
     ✓ plan-check refuses a task without DONE WHEN 58ms
     ✓ plan-check refuses DEPENDS ON a later group 100ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 92ms
     ✓ plan-check matches a Markdown heading symbol 97ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 56ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 61ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 65ms
     ✓ plan-check skips existence on ticked tasks 70ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 113ms
     ✓ plan-check refuses an unmapped matrix row 75ms
     ✓ plan-check refuses a delete with no supersession row 110ms
     ✓ plan-check refuses a matrix row mapped to two tasks 75ms
     ✓ plan-check refuses rows left in the old column order under the template header 66ms
     ✓ plan-check refuses rows with an extra cell under the template header 71ms
     ✓ plan-check refuses a task no matrix row maps to 76ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 102ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 62ms
     ✓ plan-check refuses a matrix header with an extra leading # column 56ms
     ✓ plan-check refuses a matrix header with Task not last 71ms
     ✓ plan-check refuses synonym matrix column names 60ms
     ✓ plan-check refuses a matrix header with no closing pipe 61ms
     ✓ plan-check accepts the template matrix header in any letter case 61ms
     ✓ plan-check refuses a Task cell naming an undefined task 55ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 93ms
     ✓ plan-check refuses a group with 6 tasks 71ms
     ✓ plan-check refuses a group with 26 planned tests 66ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 65ms
     ✓ plan-check report lists groups, not a verdict 69ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 71ms
     ✓ plan-check follows bkit.workflows.tasks 106ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 98ms
     ✓ a missing plan file is a usage error 29ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 162ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 97ms
       ✓ refuses a missing or unfilled Ledger rows line 141ms
       ✓ passes when the plan parses and every key has a decision or deferral row 138ms
       ✓ leaves the Ledger rows line unchecked without the flag 73ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 30ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 33ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 34ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 35ms
     ✓ starts at the call when the name sits on its own line under an open paren 33ms
     ✓ is stack-agnostic: pytest 32ms
     ✓ is stack-agnostic: go 31ms
     ✓ is stack-agnostic: rspec 46ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 38ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 38ms
     ✓ falls back to a suite line when nothing else carries the name 35ms
     ✓ is null when the name is not in the file, or there is no file 88ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 41ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 35ms
       ✓ tells two templates apart by their literal text 31ms
       ✓ finds one block for every row of the table 33ms
       ✓ reads an object-row `$name` placeholder 26ms
       ✓ matches no name with a template that holds no literal text 31ms
       ✓ prefers a test that carries the name literally over a template that matches it 32ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 34ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 33ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 41ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 43ms
       ✓ counts neighbouring placeholders as one hole 35ms
       ✓ matches a template's literal pieces only in order 31ms
       ✓ is null when neither a line nor a template matches the name 31ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 160ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 139ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 126ms
         ✓ starts a backtick table at its opening line, and locks its rows 130ms
         ✓ is null when a shallower line comes before the line that opens the table 38ms
         ✓ finds no each-title in console.log 35ms
         ✓ finds no each-title in util.format 37ms
         ✓ finds no each-title in a trailing comment 30ms
         ✓ finds no each-title in a SQL `$1` string 32ms
         ✓ finds no each-title in it("costs $5") 32ms
         ✓ matches a broad each-title only when its table holds the hole's text 37ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 105ms
         ✓ is null for a table held in a variable 31ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 37ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 31ms
         ✓ takes `%#` and `%$` as digits, without the table check 35ms
         ✓ reads Jest's `%p` placeholder 35ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 333ms
   ❯ bkit tests red / green (56)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 574ms
     ✓ a planned test that passes is a vacuous gap, exit 1 513ms
     ✓ a planned test absent from a loaded report is a missing gap 517ms
     ✓ a file that fails to load is a red of kind red-not-loaded 633ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 820ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 226ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 896ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 509ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 697ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 195ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1051ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 923ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 785ms
       ✓ a later unproven result never replaces a proven red of the same lines 233ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 887ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 854ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 744ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 728ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 818ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 747ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 798ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 506ms
       ✓ a resumed tests red skips a taken-over entry 719ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 779ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 964ms
     ✓ green: a passed-accepted test is already landed, not a gap 541ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 690ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 799ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 753ms
       ✓ green leaves a changed test the plan no longer names out of changed 822ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 1068ms
       ✓ green lists a changed test when test-first is not enforced 353ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 693ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 568ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 147ms
     ✓ green refuses a plan with no task markers 134ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 605ms
     ✓ green: --group audits only that group's tasks 523ms
     ✓ green: --group naming a group with no tasks is refused 115ms
     ✓ green: a code fence never closed is the reason, not missing task markers 105ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 594ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 927ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 616ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1257ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 849ms
     ✓ green: lists each gap kind, with the runner output 735ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1446ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 669ms
       ✓ green clears an exception-only task from a human commit 504ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 829ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 816ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 766ms
     × refuses tests red when the only open build-plan-tests row is uncommitted 648ms
     × refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row 545ms
     × refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 635ms
     × refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 590ms
   ✓ lockBaselines across build restarts (1)
     ✓ lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts 1827ms
   ✓ changedTests approval matching and ordering (3)
     ✓ changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles 3132ms
     ✓ changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item 1634ms
     ✓ a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision 814ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests red / green > refuses tests red when the only open build-plan-tests row is uncommitted
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:5483:26
    5481|     const uncommittedSnapshot = fs.readFileSync(path.join(cwd, STATUS)…
    5482|     const refused = await red([], "logs/build-tests-red-uncommitted.md…
    5483|     expect(refused.code).toBe(2);
       |                          ^
    5484|     expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-uncommit…
    5485|     expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(unco…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests red / green > refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:5538:24
    5536|       const logPath = `logs/after-${terminalType}.md`;
    5537|       const res = await red([], logPath);
    5538|       expect(res.code).toBe(2);
       |                        ^
    5539|       expect(fs.existsSync(path.join(cwd, logPath))).toBe(false);
    5540|       expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(cl…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests red / green > refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:5608:24
    5606|       const logPath = `logs/window-closed-${label}.md`;
    5607|       const res = await red([], logPath);
    5608|       expect(res.code).toBe(2);
       |                        ^
    5609|       expect(fs.existsSync(path.join(cwd, logPath))).toBe(false);
    5610|       expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(sn…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests red / green > refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:5691:30
    5689|     fs.writeFileSync(path.join(cwd, STATUS), combinedSnapshot);
    5690|     const combinedRes = await red([], "logs/build-tests-red-1-2.md");
    5691|     expect(combinedRes.code).toBe(2);
       |                              ^
    5692|     expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-1-2.md")…
    5693|     expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(comb…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 259 passed (263)
   Start at  10:38:59
   Duration  90.02s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-YEUGKy/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
