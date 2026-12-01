Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202611/1002-build-one-planned-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 21 | `.bkit/core/engine/commands/workflow/tests.test.ts` "changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles" | red | failure: expected true to be false // Object.is equality |
| 22 | `.bkit/core/engine/commands/workflow/tests.test.ts` "changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item" | red | failure: expected true to be false // Object.is equality |
| 23 | `.bkit/core/engine/commands/workflow/tests.test.ts` "a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision" | red | failure: expected { Object (task, test, ...) } to deeply equal ObjectContaining{…} |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

Found 0 warnings and 0 errors.
Finished in 511ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (251 tests | 3 failed) 96632ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 51ms
     ✓ records the selected run's failed job count 46ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 40ms
     ✓ runs local gates only after current-generation remediation or soak 1355ms
     ✓ rejects CI rounds without active matching debug selection 42ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 39ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 68ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 74ms
     ✓ no package.json, no scripts, or unparseable -> null 140ms
     ✓ debug's live-first chain stops at the deepest declared tier 83ms
     ✓ with no e2e gate, debug runs the integration gate build runs 85ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 692ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 514ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 44ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 449ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 447ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 518ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 465ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 510ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 169ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 77ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 151ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 384ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 566ms
     ✓ --gate and --log are required 34ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 714ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 481ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 593ms
     ✓ PASS is 0 failures with or without reports 654ms
     ✓ clears a previous attempt's reports before the gate runs 422ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 436ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 653ms
     ✓ a log under the outbox is named main-checkout relative in the record 576ms
     ✓ a log small enough is copied whole: not clamped, raw null 453ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 429ms
     ✓ --artifact needs --fid and --step 33ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1155ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 603ms
     ✓ numbers runs within the workflow's active run and per step 1384ms
     ✓ tests run --file records the tested snapshot on its test-run row 657ms
     ✓ a FAIL test-run row records each failing case as file and name 750ms
     ✓ a PASS test-run row records no failed tests 1040ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 690ms
     ✓ without --file no row is written and the output carries row null 670ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 50ms
   ✓ bkit tests run --changed-since (19)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 721ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 699ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 316ms
     ✓ the nothing-to-run row records the tested snapshot 364ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 359ms
     ✓ an empty selection whose raw log cannot be written records no PASS 334ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1375ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1788ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1107ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1122ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 193ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 924ms
     ✓ changed-since refuses a sha that names no commit 241ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 782ms
     ✓ a deleted file that no file mentions passes and the log says so 443ms
     ✓ a failed importer search runs the whole check 832ms
     ✓ --changed-since=feature-base starts at the feature's start commit 923ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 246ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 868ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 1244ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 1356ms
     ✓ a failing required push gate leaves the failed marker 1396ms
     ✓ uncommitted code blocks the receipt until it is committed 1282ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 829ms
     ✓ only the required push gate records a receipt 1635ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 1032ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 58ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 43ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 76ms
     ✓ keeps each case's classname and file attribute 55ms
     ✓ no testcase elements -> empty 56ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 52ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (9)
     ✓ a red is the named test failing or erroring 43ms
     ✓ state: no report (misspelled path) 51ms
     ✓ state: load error named after the file 53ms
     ✓ state: zero tests 43ms
     ✓ state: the named test passed (code written first) 40ms
     ✓ state: the named test skipped (filter matched nothing) 57ms
     ✓ state: other tests only 51ms
     ✓ a name only matches whole trailing segments 42ms
     ✓ green needs every case of the named test to pass 43ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 72ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 44ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 43ms
     ✓ narrows to one group's tasks 49ms
     ✓ reads no task from old-format task lines 53ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 61ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 38ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 47ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 42ms
   ✓ lockBaselines and takeovers (5)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 43ms
     ✓ lockBaselines follows a takeover chain to the newest lines 67ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 41ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 71ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 94ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 54ms
   ✓ checkPlanText (4)
     ✓ sizes each group and task, and lists each problem with its line 91ms
     ✓ refuses a task that depends on itself 88ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 58ms
     ✓ reads a CRLF plan's Reuse Inventory 91ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 56ms
     ✓ the change-shape example in trackers.md parses 81ms
     ✓ change issue form example passes plan-check 81ms
     ✓ trackers.md change example shows every task field 71ms
     ✓ the shipped change form shows every plan cap with its settings default 75ms
     ✓ this repo's change form shows every plan cap with its settings default 53ms
     ✓ trackers.md shows each plan cap it names with its settings default 96ms
     ✓ README.md shows each plan cap it names with its settings default 60ms
     ✓ this repo's change form shows the caps this repo's package.json sets 42ms
   ✓ bkit tests plan-check (40)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 175ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 146ms
     ✓ states the caps the template and workflows doc name 81ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 133ms
     ✓ plan-check refuses a task without DONE WHEN 205ms
     ✓ plan-check refuses DEPENDS ON a later group 191ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 148ms
     ✓ plan-check matches a Markdown heading symbol 136ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 101ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 101ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 97ms
     ✓ plan-check skips existence on ticked tasks 170ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 406ms
     ✓ plan-check refuses an unmapped matrix row 125ms
     ✓ plan-check refuses a delete with no supersession row 207ms
     ✓ plan-check refuses a matrix row mapped to two tasks 109ms
     ✓ plan-check refuses rows left in the old column order under the template header 126ms
     ✓ plan-check refuses rows with an extra cell under the template header 137ms
     ✓ plan-check refuses a task no matrix row maps to 124ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 281ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 115ms
     ✓ plan-check refuses a matrix header with an extra leading # column 107ms
     ✓ plan-check refuses a matrix header with Task not last 141ms
     ✓ plan-check refuses synonym matrix column names 99ms
     ✓ plan-check refuses a matrix header with no closing pipe 108ms
     ✓ plan-check accepts the template matrix header in any letter case 101ms
     ✓ plan-check refuses a Task cell naming an undefined task 112ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 149ms
     ✓ plan-check refuses a group with 6 tasks 112ms
     ✓ plan-check refuses a group with 26 planned tests 107ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 109ms
     ✓ plan-check report lists groups, not a verdict 149ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 127ms
     ✓ plan-check follows bkit.workflows.tasks 202ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 182ms
     ✓ a missing plan file is a usage error 61ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 159ms
       ✓ refuses a missing or unfilled Ledger rows line 350ms
       ✓ passes when the plan parses and every key has a decision or deferral row 284ms
       ✓ leaves the Ledger rows line unchecked without the flag 133ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 54ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 66ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 71ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 106ms
     ✓ starts at the call when the name sits on its own line under an open paren 42ms
     ✓ is stack-agnostic: pytest 68ms
     ✓ is stack-agnostic: go 57ms
     ✓ is stack-agnostic: rspec 51ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 45ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 61ms
     ✓ falls back to a suite line when nothing else carries the name 65ms
     ✓ is null when the name is not in the file, or there is no file 74ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 88ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 88ms
       ✓ tells two templates apart by their literal text 82ms
       ✓ finds one block for every row of the table 64ms
       ✓ reads an object-row `$name` placeholder 152ms
       ✓ matches no name with a template that holds no literal text 85ms
       ✓ prefers a test that carries the name literally over a template that matches it 66ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 105ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 46ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 66ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 91ms
       ✓ counts neighbouring placeholders as one hole 84ms
       ✓ matches a template's literal pieces only in order 67ms
       ✓ is null when neither a line nor a template matches the name 57ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 462ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 241ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 224ms
         ✓ starts a backtick table at its opening line, and locks its rows 166ms
         ✓ is null when a shallower line comes before the line that opens the table 46ms
         ✓ finds no each-title in console.log 49ms
         ✓ finds no each-title in util.format 47ms
         ✓ finds no each-title in a trailing comment 65ms
         ✓ finds no each-title in a SQL `$1` string 43ms
         ✓ finds no each-title in it("costs $5") 64ms
         ✓ matches a broad each-title only when its table holds the hole's text 36ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 399ms
         ✓ is null for a table held in a variable 78ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 64ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 45ms
         ✓ takes `%#` and `%$` as digits, without the table check 45ms
         ✓ reads Jest's `%p` placeholder 49ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 695ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 764ms
     ✓ a planned test that passes is a vacuous gap, exit 1 610ms
     ✓ a planned test absent from a loaded report is a missing gap 545ms
     ✓ a file that fails to load is a red of kind red-not-loaded 962ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 709ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 255ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 991ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 523ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 745ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 166ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1748ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 953ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 1034ms
       ✓ a later unproven result never replaces a proven red of the same lines 243ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1104ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 753ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 1208ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 780ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 969ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 773ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 1071ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 981ms
       ✓ a resumed tests red skips a taken-over entry 849ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 907ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 1634ms
     ✓ green: a passed-accepted test is already landed, not a gap 779ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 927ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 971ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 920ms
       ✓ green leaves a changed test the plan no longer names out of changed 1042ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 1120ms
       ✓ green lists a changed test when test-first is not enforced 342ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 1077ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 653ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 164ms
     ✓ green refuses a plan with no task markers 158ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 618ms
     ✓ green: --group audits only that group's tasks 643ms
     ✓ green: --group naming a group with no tasks is refused 143ms
     ✓ green: a code fence never closed is the reason, not missing task markers 139ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 657ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 807ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 1090ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 875ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 757ms
     ✓ green: lists each gap kind, with the runner output 681ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1278ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 433ms
       ✓ green clears an exception-only task from a human commit 321ms
   ✓ lockBaselines across build restarts (1)
     ✓ lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts 1313ms
   ❯ changedTests approval matching and ordering (3)
     × changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles 650ms
     × changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item 605ms
     × a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision 929ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > changedTests approval matching and ordering > changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:5526:89
    5524|       plain.baselines().get(redKey(1, "src/a.test.ts", "adds a row whe…
    5525|     ).toBe(true);
    5526|     expect(plain.baselines().get(redKey(1, "src/b.test.ts", "adds a ro…
       |                                                                                         ^
    5527|     expect(plain.touched()).toEqual(["src/b.test.ts:adds a row"]);
    5528|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > changedTests approval matching and ordering > changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:5574:7
    5572|     expect(
    5573|       prose.baselines().get(redKey(1, "src/admin.test.ts", "validates …
    5574|     ).toBe(false);
       |       ^
    5575|     expect(
    5576|       prose.baselines().get(redKey(1, "src/other.test.ts", "validates …

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > changedTests approval matching and ordering > a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision
AssertionError: expected { Object (task, test, ...) } to deeply equal ObjectContaining{…}

- Expected
+ Received

- ObjectContaining {
-   "block": "24ebb11d4f5029b5954cdf75bb6b9d3edf78158f",
+ {
+   "blob": null,
+   "block": "ba4baa8488edcf4e9814f2e4391e250abfc898ce",
    "fromChange": true,
+   "origin": "562e6d4c1c1d77febe153593d472dce584e844a3",
    "reasons": [
      "setup update",
+     "post-decision weakening",
    ],
+   "state": "red",
+   "task": 1,
+   "test": "src/a.test.ts",
+   "testName": "adds a row",
+   "text": "25f239181f8633bbbade9943bd5832022efe575c",
  }

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:5662:60
    5660|     fixture.gitIn("commit", "-q", "-m", "chore(1-x): post-decision cha…
    5661|
    5662|     expect(fixture.baselines().get(redKey(1, TEST, NAME))).toEqual(
       |                                                            ^
    5663|       expect.objectContaining({
    5664|         fromChange: true,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 248 passed (251)
   Start at  19:57:54
   Duration  97.56s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-1o8i30/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
