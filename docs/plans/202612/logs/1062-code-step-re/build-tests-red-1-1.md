Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1062-code-step-re-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red after a group code step until a new build-plan-tests row reopens the group" | red | failure: expected +0 to be 2 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row" | red | failure: expected +0 to be 2 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red after holistic or failure remediation without an open build-plan-tests row" | red | failure: expected +0 to be 2 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish" | red | failure: expected +0 to be 2 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

Found 0 warnings and 0 errors.
Finished in 450ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (259 tests | 3 failed) 145176ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 49ms
     ✓ records the selected run's failed job count 50ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 42ms
     ✓ runs local gates only after current-generation remediation or soak 1266ms
     ✓ rejects CI rounds without active matching debug selection 33ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 28ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 52ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 56ms
     ✓ no package.json, no scripts, or unparseable -> null 102ms
     ✓ debug's live-first chain stops at the deepest declared tier 55ms
     ✓ with no e2e gate, debug runs the integration gate build runs 55ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 884ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 694ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 33ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 1444ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 876ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 426ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 433ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 488ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 230ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 84ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 132ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 717ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 1022ms
     ✓ --gate and --log are required 35ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 1232ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 1175ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 732ms
     ✓ PASS is 0 failures with or without reports 1351ms
     ✓ clears a previous attempt's reports before the gate runs 733ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 1032ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 1017ms
     ✓ a log under the outbox is named main-checkout relative in the record 702ms
     ✓ a log small enough is copied whole: not clamped, raw null 797ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 1270ms
     ✓ --artifact needs --fid and --step 50ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1270ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 957ms
     ✓ numbers runs within the workflow's active run and per step 2077ms
     ✓ tests run --file records the tested snapshot on its test-run row 712ms
     ✓ a FAIL test-run row records each failing case as file and name 1351ms
     ✓ a PASS test-run row records no failed tests 1652ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 919ms
     ✓ without --file no row is written and the output carries row null 1177ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 44ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 1453ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 1251ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 430ms
     ✓ the nothing-to-run row records the tested snapshot 463ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 358ms
     ✓ an empty selection whose raw log cannot be written records no PASS 452ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1711ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1760ms
     ✓ --since-pass-of skips failing runs and steps it does not name 2337ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 2101ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 2415ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 131ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 2683ms
     ✓ changed-since refuses a sha that names no commit 254ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1635ms
     ✓ a deleted file that no file mentions passes and the log says so 419ms
     ✓ a failed importer search runs the whole check 1845ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1442ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 234ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 956ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 1494ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 1301ms
     ✓ a failing required push gate leaves the failed marker 1228ms
     ✓ uncommitted code blocks the receipt until it is committed 947ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 1477ms
     ✓ only the required push gate records a receipt 1641ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 1669ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 34ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 31ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 30ms
     ✓ keeps each case's classname and file attribute 39ms
     ✓ no testcase elements -> empty 28ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 36ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (9)
     ✓ a red is the named test failing or erroring 37ms
     ✓ state: no report (misspelled path) 37ms
     ✓ state: load error named after the file 53ms
     ✓ state: zero tests 49ms
     ✓ state: the named test passed (code written first) 41ms
     ✓ state: the named test skipped (filter matched nothing) 38ms
     ✓ state: other tests only 35ms
     ✓ a name only matches whole trailing segments 31ms
     ✓ green needs every case of the named test to pass 37ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 38ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 33ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 37ms
     ✓ narrows to one group's tasks 32ms
     ✓ reads no task from old-format task lines 34ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 35ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 36ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 37ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 35ms
   ✓ lockBaselines and takeovers (5)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 37ms
     ✓ lockBaselines follows a takeover chain to the newest lines 40ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 49ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 52ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 40ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 60ms
   ✓ checkPlanText (7)
     ✓ sizes each group and task, and lists each problem with its line 43ms
     ✓ refuses a task that depends on itself 41ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 43ms
     ✓ reads a CRLF plan's Reuse Inventory 41ms
     ✓ flags adjacent unticked groups that fit in one group 37ms
     ✓ allows adjacent groups whose merged tasks or tests exceed caps 46ms
     ✓ ignores packing when an adjacent group has completed tasks 49ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 44ms
     ✓ the change-shape example in trackers.md parses 50ms
     ✓ change issue form example passes plan-check 63ms
     ✓ trackers.md change example shows every task field 60ms
     ✓ the shipped change form shows every plan cap with its settings default 39ms
     ✓ this repo's change form shows every plan cap with its settings default 34ms
     ✓ trackers.md shows each plan cap it names with its settings default 39ms
     ✓ README.md shows each plan cap it names with its settings default 45ms
     ✓ this repo's change form shows the caps this repo's package.json sets 39ms
   ✓ bkit tests plan-check (41)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 108ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 80ms
     ✓ states the caps the template and workflows doc name 34ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 68ms
     ✓ plan-check refuses a task without DONE WHEN 86ms
     ✓ plan-check refuses DEPENDS ON a later group 120ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 126ms
     ✓ plan-check matches a Markdown heading symbol 124ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 94ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 117ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 114ms
     ✓ plan-check skips existence on ticked tasks 106ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 125ms
     ✓ plan-check refuses an unmapped matrix row 95ms
     ✓ plan-check refuses a delete with no supersession row 132ms
     ✓ plan-check refuses a matrix row mapped to two tasks 77ms
     ✓ plan-check refuses rows left in the old column order under the template header 63ms
     ✓ plan-check refuses rows with an extra cell under the template header 95ms
     ✓ plan-check refuses a task no matrix row maps to 74ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 127ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 66ms
     ✓ plan-check refuses a matrix header with an extra leading # column 61ms
     ✓ plan-check refuses a matrix header with Task not last 58ms
     ✓ plan-check refuses synonym matrix column names 58ms
     ✓ plan-check refuses a matrix header with no closing pipe 64ms
     ✓ plan-check accepts the template matrix header in any letter case 69ms
     ✓ plan-check refuses a Task cell naming an undefined task 64ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 94ms
     ✓ plan-check refuses a group with 6 tasks 73ms
     ✓ plan-check refuses a group with 26 planned tests 62ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 66ms
     ✓ plan-check report lists groups, not a verdict 69ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 73ms
     ✓ plan-check follows bkit.workflows.tasks 103ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 95ms
     ✓ a missing plan file is a usage error 30ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 147ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 79ms
       ✓ refuses a missing or unfilled Ledger rows line 125ms
       ✓ passes when the plan parses and every key has a decision or deferral row 133ms
       ✓ leaves the Ledger rows line unchecked without the flag 77ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 32ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 38ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 29ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 30ms
     ✓ starts at the call when the name sits on its own line under an open paren 39ms
     ✓ is stack-agnostic: pytest 31ms
     ✓ is stack-agnostic: go 30ms
     ✓ is stack-agnostic: rspec 28ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 31ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 26ms
     ✓ falls back to a suite line when nothing else carries the name 28ms
     ✓ is null when the name is not in the file, or there is no file 26ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 28ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 27ms
       ✓ tells two templates apart by their literal text 26ms
       ✓ finds one block for every row of the table 56ms
       ✓ reads an object-row `$name` placeholder 30ms
       ✓ matches no name with a template that holds no literal text 40ms
       ✓ prefers a test that carries the name literally over a template that matches it 36ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 37ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 45ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 47ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 48ms
       ✓ counts neighbouring placeholders as one hole 51ms
       ✓ matches a template's literal pieces only in order 39ms
       ✓ is null when neither a line nor a template matches the name 38ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 191ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 133ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 160ms
         ✓ starts a backtick table at its opening line, and locks its rows 132ms
         ✓ is null when a shallower line comes before the line that opens the table 26ms
         ✓ finds no each-title in console.log 27ms
         ✓ finds no each-title in util.format 28ms
         ✓ finds no each-title in a trailing comment 25ms
         ✓ finds no each-title in a SQL `$1` string 28ms
         ✓ finds no each-title in it("costs $5") 38ms
         ✓ matches a broad each-title only when its table holds the hole's text 31ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 93ms
         ✓ is null for a table held in a variable 33ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 37ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 50ms
         ✓ takes `%#` and `%$` as digits, without the table check 46ms
         ✓ reads Jest's `%p` placeholder 33ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 341ms
   ❯ bkit tests red / green (52)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 1690ms
     ✓ a planned test that passes is a vacuous gap, exit 1 1039ms
     ✓ a planned test absent from a loaded report is a missing gap 1114ms
     ✓ a file that fails to load is a red of kind red-not-loaded 1285ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 1362ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 240ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 905ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 1059ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 1470ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 222ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1054ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 914ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 1673ms
       ✓ a later unproven result never replaces a proven red of the same lines 137ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 999ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 951ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 1548ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 1070ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1819ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 1719ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 1715ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 1273ms
       ✓ a resumed tests red skips a taken-over entry 1257ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 2750ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 2574ms
     ✓ green: a passed-accepted test is already landed, not a gap 1241ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 1397ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 1406ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 1586ms
       ✓ green leaves a changed test the plan no longer names out of changed 1768ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 2040ms
       ✓ green lists a changed test when test-first is not enforced 303ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 1703ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 1855ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 165ms
     ✓ green refuses a plan with no task markers 163ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 1949ms
     ✓ green: --group audits only that group's tasks 2177ms
     ✓ green: --group naming a group with no tasks is refused 113ms
     ✓ green: a code fence never closed is the reason, not missing task markers 138ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 2004ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 2495ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 1508ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1117ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 1467ms
     ✓ green: lists each gap kind, with the runner output 1804ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1609ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 326ms
       ✓ green clears an exception-only task from a human commit 257ms
     × refuses tests red after a group code step until a new build-plan-tests row reopens the group 1419ms
     × refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 1844ms
     × refuses tests red after holistic or failure remediation without an open build-plan-tests row 726ms
   ✓ lockBaselines across build restarts (1)
     ✓ lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts 1317ms
   ✓ changedTests approval matching and ordering (3)
     ✓ changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles 2357ms
     ✓ changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item 2351ms
     ✓ a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision 1231ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests red / green > refuses tests red after a group code step until a new build-plan-tests row reopens the group
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:5267:29
    5265|     const beforeTasks = fs.readFileSync(path.join(cwd, STATUS), "utf-8…
    5266|     const afterTasks = await red([`--writer-log=${WRITER_LOG}`], "logs…
    5267|     expect(afterTasks.code).toBe(2);
       |                             ^
    5268|     expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-1-2.md")…
    5269|     expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(befo…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests red / green > refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:5340:31
    5338|     const consumedSnapshot = fs.readFileSync(path.join(cwd, STATUS), "…
    5339|     const repeatGroup1 = await red([], "logs/build-tests-red-1-2.md");
    5340|     expect(repeatGroup1.code).toBe(2);
       |                               ^
    5341|     expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-1-2.md")…
    5342|     expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(cons…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests red / green > refuses tests red after holistic or failure remediation without an open build-plan-tests row
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:5393:32
    5391|     const holisticSnapshot = fs.readFileSync(path.join(cwd, STATUS), "…
    5392|     const afterHolistic = await red([], "logs/build-tests-red-1-2.md");
    5393|     expect(afterHolistic.code).toBe(2);
       |                                ^
    5394|     expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-1-2.md")…
    5395|     expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(holi…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 256 passed (259)
   Start at  09:11:48
   Duration  146.15s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-fK5pyN/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 394ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (18 tests | 1 failed) 72472ms
   ❯ the planned-test lock across groups (2)
     ✓ a persisted cross-group code change remains readable by later steps and green 4483ms
     × blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 3152ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 2757ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 2061ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 2372ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 1529ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 1595ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 1041ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 1258ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 1238ms
     ✓ the code step's refusal identifies the recorded red to restore 1192ms
   ✓ a takeover of an earlier task's planned test (7)
     ✓ a takeover across groups lets the next code step finish 2065ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 5963ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 11879ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 11194ms
     ✓ a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline 10046ms
     ✓ an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green 2706ms
     ✓ rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11 5938ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts > the planned-test lock across groups > blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts:388:29
    386|     );
    387|
    388|     expect(rogueRed.status).toBe(2);
       |                             ^
    389|     expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-2-2.md")…
    390|     expect(statusAfter).toBe(statusBefore);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 17 passed (18)
   Start at  09:14:17
   Duration  73.35s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-8w9GVQ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
