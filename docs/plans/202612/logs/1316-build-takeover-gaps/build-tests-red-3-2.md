Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 2

Plan: `docs/plans/202612/1316-build-takeover-gaps-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 10 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check still finds a lost criterion after an unclosed fence in an earlier part" | red | failure: Issue description — oldest: expected { code: 1, problems: [ { …(3) } ] } to deeply equal { code: 1, problems: [ …(1) ] } |
| 12 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check reads the criteria after a session prompt that leaves a code fence open" | red | failure: expected { code: 1, problems: [ { …(3) } ] } to deeply equal { code: 1, problems: [ …(1) ] } |
| 12 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check reads the existing plan's criteria after a comment that leaves a code fence open" | red | failure: expected { code: 1, problems: [ { …(3) } ] } to deeply equal { code: 1, problems: [ …(1) ] } |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (336 tests | 3 failed) 19779ms
   ✓ closed workflow runs do not supply a slop base to the full gate 167ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 137ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 774ms
   ✓ run-start slop defaults reject mutable refs even when they name an ancestor 16ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 360ms
   ✓ helper fallback accounting (4)
     ✓ helper budget excludes only the same continuously verified waiter 12ms
     ✓ helper budget charges held places running work and unknown observations 10ms
     ✓ helper budget does not bridge repeated invocations or reused process identities 8ms
     ✓ helper budget rejects mismatched snapshots and invalid clock continuity 13ms
   ✓ helper progress charges an unknown holder matching its verified waiter 37ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 100ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 135ms
     ✓ expires a persisted helper when the Darwin boot session changes 133ms
     ✓ expires conservatively for unreadable Darwin identity null 127ms
     ✓ expires conservatively for unreadable Darwin identity "" 157ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 117ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 15ms
     ✓ records the selected run's failed job count 16ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 15ms
     ✓ runs local gates only after current-generation remediation or soak 180ms
     ✓ rejects CI rounds without active matching debug selection 35ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 7ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 15ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 16ms
     ✓ no package.json, no scripts, or unparseable -> null 34ms
     ✓ debug's live-first chain stops at the deepest declared tier 15ms
     ✓ with no e2e gate, debug runs the integration gate build runs 18ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 40ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 41ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 8ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 43ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 41ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 41ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 39ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 40ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 40ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 21ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 29ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 22ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 62ms
     ✓ --gate and --log are required 7ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 45ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 40ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 41ms
     ✓ PASS is 0 failures with or without reports 63ms
     ✓ clears a previous attempt's reports before the gate runs 33ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 41ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 126ms
     ✓ a log under the outbox is named main-checkout relative in the record 118ms
     ✓ a log small enough is copied whole: not clamped, raw null 60ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 49ms
     ✓ --artifact needs --fid and --step 7ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 171ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 62ms
     ✓ numbers runs within the workflow's active run and per step 166ms
     ✓ tests run --file records the tested snapshot on its test-run row 76ms
     ✓ a FAIL test-run row records each failing case as file and name 78ms
     ✓ a PASS test-run row records no failed tests 189ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 73ms
     ✓ without --file no row is written and the output carries row null 37ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 15ms
     ✓ preserves the formal result when local evidence capture is unavailable 230ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 122ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 255ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 95ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 68ms
     ✓ the nothing-to-run row records the tested snapshot 93ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 90ms
     ✓ an empty selection whose raw log cannot be written records no PASS 84ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 205ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 169ms
     ✓ --since-pass-of skips failing runs and steps it does not name 274ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 186ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 113ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 35ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 108ms
     ✓ changed-since refuses a sha that names no commit 55ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 139ms
     ✓ a deleted file that no file mentions passes and the log says so 113ms
     ✓ a failed importer search runs the whole check 126ms
     ✓ --changed-since=feature-base starts at the feature's start commit 138ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 38ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 106ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 169ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 71ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 72ms
     ✓ a failing required push gate leaves the failed marker 62ms
     ✓ uncommitted code blocks the receipt until it is committed 122ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 78ms
     ✓ only the required push gate records a receipt 100ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 102ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 8ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 9ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 7ms
     ✓ keeps each case's classname and file attribute 8ms
     ✓ no testcase elements -> empty 8ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 9ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (13)
     ✓ a red is the named test failing or erroring 8ms
     ✓ state: no report (misspelled path) 9ms
     ✓ state: load error named after the file 8ms
     ✓ state: zero tests 9ms
     ✓ state: the named test passed (code written first) 7ms
     ✓ state: the named test skipped (filter matched nothing) 6ms
     ✓ state: other tests only 8ms
     ✓ a name only matches whole trailing segments 6ms
     ✓ a failing case named after the file (4)
       ✓ is missing when the run printed a planned test name: the file ran 7ms
       ✓ stays red-not-loaded when the output names no planned test: a load error 6ms
       ✓ an error element is judged the same way 8ms
       ✓ a report with no cases stays red-not-loaded whatever the run printed 7ms
     ✓ green needs every case of the named test to pass 11ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 12ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 6ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 7ms
     ✓ narrows to one group's tasks 6ms
     ✓ reads no task from old-format task lines 7ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 7ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 7ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 7ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 8ms
   ✓ lockBaselines and takeovers (6)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 8ms
     ✓ lockBaselines reads a changedTests value that is not a list as no recorded change 7ms
     ✓ lockBaselines follows a takeover chain to the newest lines 8ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 7ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 6ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 9ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 8ms
   ✓ checkPlanText (7)
     ✓ sizes each group and task, and lists each problem with its line 11ms
     ✓ refuses a task that depends on itself 7ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 6ms
     ✓ reads a CRLF plan's Reuse Inventory 9ms
     ✓ flags adjacent unticked groups that fit in one group 7ms
     ✓ allows adjacent groups whose merged tasks or tests exceed caps 7ms
     ✓ ignores packing when an adjacent group has completed tasks 8ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 9ms
     ✓ the change-shape example in trackers.md parses 7ms
     ✓ change issue form example passes plan-check 21ms
     ✓ trackers.md change example shows every task field 11ms
     ✓ the shipped task form shows every plan cap with its settings default 7ms
     ✓ this repo's task form shows every plan cap with its settings default 7ms
     ✓ trackers.md shows each plan cap it names with its settings default 7ms
     ✓ README.md shows each plan cap it names with its settings default 7ms
     ✓ this repo's task form shows the caps this repo's package.json sets 7ms
   ❯ bkit tests plan-check (69)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 31ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 17ms
     ✓ states the caps the template and workflows doc name 6ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 20ms
     ✓ plan-check refuses a converted plan that lost a success criterion 72ms
     ✓ plan-check refuses a converted plan that lost an owner decision 22ms
     ✓ plan-check accepts a condition with other markers or quoted under Dropped 36ms
     ✓ plan-check accepts a condition wrapped over two plan lines 37ms
     ✓ plan-check accepts a criteria table with other separator padding 38ms
     ✓ plan-check accepts a condition the plan formatter rewrote 36ms
     ✓ plan-check accepts a condition with emphasis marks on part of a word 87ms
     ✓ plan-check ignores a multi-line HTML comment in the criteria 30ms
     ✓ plan-check accepts rare Markdown forms that change nothing 69ms
     ✓ plan-check refuses a change inside rare Markdown forms 68ms
     ✓ plan-check says it could not read an input whose criteria heading the parser misses 51ms
     ✓ plan-check refuses a change in a wide table row, a link title or a decision below a table 86ms
     ✓ plan-check accepts a link text with emphasis and an escaped bracket 34ms
     ✓ plan-check says it could not read an input whose open code block is closed by a later one 30ms
     ✓ plan-check reports a missed heading between comment marks that are no comment 37ms
     ✓ plan-check accepts a criteria heading quoted in an indented or a four-mark code block 34ms
     ✓ plan-check accepts a bold Success criteria line that is no heading 46ms
     × plan-check still finds a lost criterion after an unclosed fence in an earlier part 41ms
     × plan-check reads the criteria after a session prompt that leaves a code fence open 21ms
     × plan-check reads the existing plan's criteria after a comment that leaves a code fence open 19ms
     ✓ plan-check says it could not read an input whose code block holds a line that leaves its list item 18ms
     ✓ plan-check says it could not read an input whose code block closes outside its list item 18ms
     ✓ plan-check ignores a comment that runs on after text or a list marker 62ms
     ✓ plan-check ignores a comment block in every container and hides no condition after it 1753ms
     ✓ plan-check ends a comment inside a paragraph with that paragraph 134ms
     ✓ plan-check ends a code fence with the quote or list item it opens in 494ms
     ✓ plan-check reads on after a quoted heading in the criteria 49ms
     ✓ plan-check refuses a condition with words added before or after it 91ms
     ✓ plan-check refuses a task without DONE WHEN 21ms
     ✓ plan-check refuses DEPENDS ON a later group 38ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 35ms
     ✓ plan-check matches a Markdown heading symbol 31ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 20ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 20ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 22ms
     ✓ plan-check skips existence on ticked tasks 22ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 32ms
     ✓ plan-check refuses an unmapped matrix row 20ms
     ✓ plan-check refuses a delete with no supersession row 37ms
     ✓ plan-check refuses a matrix row mapped to two tasks 21ms
     ✓ plan-check refuses rows left in the old column order under the template header 19ms
     ✓ plan-check refuses rows with an extra cell under the template header 19ms
     ✓ plan-check refuses a task no matrix row maps to 19ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 33ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 22ms
     ✓ plan-check refuses a matrix header with an extra leading # column 22ms
     ✓ plan-check refuses a matrix header with Task not last 22ms
     ✓ plan-check refuses synonym matrix column names 20ms
     ✓ plan-check refuses a matrix header with no closing pipe 20ms
     ✓ plan-check accepts the template matrix header in any letter case 19ms
     ✓ plan-check refuses a Task cell naming an undefined task 19ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 30ms
     ✓ plan-check refuses a group with 6 tasks 19ms
     ✓ plan-check refuses a group with 26 planned tests 19ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 21ms
     ✓ plan-check report lists groups, not a verdict 19ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 19ms
     ✓ plan-check follows bkit.workflows.plan.tasks 32ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 31ms
     ✓ a missing plan file is a usage error 11ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 48ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 24ms
       ✓ refuses a missing or unfilled Ledger rows line 43ms
       ✓ passes when the plan parses and every key has a decision or deferral row 38ms
       ✓ leaves the Ledger rows line unchecked without the flag 21ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 8ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 7ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 10ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 8ms
     ✓ starts at the call when the name sits on its own line under an open paren 8ms
     ✓ is stack-agnostic: pytest 7ms
     ✓ is stack-agnostic: go 7ms
     ✓ is stack-agnostic: rspec 8ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 10ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 10ms
     ✓ falls back to a suite line when nothing else carries the name 8ms
     ✓ is null when the name is not in the file, or there is no file 8ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 13ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 10ms
       ✓ tells two templates apart by their literal text 10ms
       ✓ finds one block for every row of the table 10ms
       ✓ reads an object-row `$name` placeholder 10ms
       ✓ matches no name with a template that holds no literal text 10ms
       ✓ prefers a test that carries the name literally over a template that matches it 9ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 9ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 9ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 9ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 13ms
       ✓ counts neighbouring placeholders as one hole 7ms
       ✓ matches a template's literal pieces only in order 10ms
       ✓ is null when neither a line nor a template matches the name 9ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 42ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 40ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 32ms
         ✓ starts a backtick table at its opening line, and locks its rows 36ms
         ✓ is null when a shallower line comes before the line that opens the table 9ms
         ✓ finds no each-title in console.log 7ms
         ✓ finds no each-title in util.format 8ms
         ✓ finds no each-title in a trailing comment 8ms
         ✓ finds no each-title in a SQL `$1` string 9ms
         ✓ finds no each-title in it("costs $5") 7ms
         ✓ matches a broad each-title only when its table holds the hole's text 7ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 26ms
         ✓ is null for a table held in a variable 8ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 9ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 11ms
         ✓ takes `%#` and `%$` as digits, without the table check 9ms
         ✓ reads Jest's `%p` placeholder 8ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 42ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 86ms
     ✓ a planned test that passes is a vacuous gap, exit 1 47ms
     ✓ a planned test absent from a loaded report is a missing gap 44ms
     ✓ a file that fails to load is a red of kind red-not-loaded 71ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 38ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 44ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 73ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 50ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 84ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 53ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 44ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 33ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 164ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 82ms
       ✓ a later unproven result never replaces a proven red of the same lines 23ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 118ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 89ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 203ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 110ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 74ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 104ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 81ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 105ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 68ms
       ✓ a resumed tests red skips a taken-over entry 98ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 102ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 135ms
     ✓ green: a passed-accepted test is already landed, not a gap 64ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 63ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 32ms
     ✓ green refuses a plan with no task markers 29ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 82ms
     ✓ green: --group audits only that group's tasks 50ms
     ✓ green: --group naming a group with no tasks is refused 31ms
     ✓ green: a code fence never closed is the reason, not missing task markers 24ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 102ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 112ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 113ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 117ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 84ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 67ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 129ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 89ms
     ✓ green: lists each gap kind, with the runner output 85ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 140ms
       ✓ green accepts an honoured exception for a never-written test file 47ms
       ✓ green keeps a missing test file with no exception as not-green 48ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 53ms
       ✓ green keeps an excepted existing test that fails as not-green 58ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 79ms
       ✓ green clears an exception-only task from a human commit 58ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 94ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 84ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 66ms
     ✓ refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row 30ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 39ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 34ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 57ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 232ms
     ✓ bkit tests red / green red exits 81 on a load give-up, runs no lint or test file and writes no red row 31ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 68ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 69ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 61ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 62ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 72ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 192ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 69ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 70ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 77ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 74ms
     ✓ within one run, a change after the red is touched even when it is committed 53ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 50ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 73ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 54ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 64ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 108ms
   ✓ Step 7 red-failure capture and red-replayed folding (5)
     ✓ captures scrubbed bounded failureMessage and failureDetail on tests red 45ms
     ✓ folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red 40ms
     ✓ invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs 26ms
     ✓ keeps unproved block-null test drifted and unproven when a sibling test in the same file clears as red-replayed 35ms
     ✓ refuses uncontained symlink paths on block-null live-hash checks in touchedTests and standing 33ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests plan-check > plan-check still finds a lost criterion after an unclosed fence in an earlier part
AssertionError: Issue description — oldest: expected { code: 1, problems: [ { …(3) } ] } to deeply equal { code: 1, problems: [ …(1) ] }

- Expected
+ Received

@@ -2,9 +2,9 @@
    "code": 1,
    "problems": [
      {
        "kind": "accepted",
        "line": 1,
-       "message": StringMatching /could not read the input.*\b14\b/,
+       "message": "the plan lost an accepted condition of the input — copy it word for word: A converted plan that lost a line is refused.",
      },
    ],
  }

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:3877:41
    3875|       const at = lineOf("input.md", "## Success Criteria");
    3876|       converted("## Success Criteria", "", KEPT);
    3877|       expect(await compared(), earlier).toEqual(unreadAt(at));
       |                                         ^
    3878|       converted("## Success Criteria", "", KEPT, LOST);
    3879|       expect(await compared(), earlier).toEqual(unreadAt(at));

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests plan-check > plan-check reads the criteria after a session prompt that leaves a code fence open
AssertionError: expected { code: 1, problems: [ { …(3) } ] } to deeply equal { code: 1, problems: [ …(1) ] }

- Expected
+ Received

@@ -2,9 +2,9 @@
    "code": 1,
    "problems": [
      {
        "kind": "accepted",
        "line": 1,
-       "message": StringMatching /could not read the input.*\b10\b/,
+       "message": "the plan lost an accepted condition of the input — copy it word for word: A converted plan that lost a line is refused.",
      },
    ],
  }

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:3892:30
    3890|     const at = lineOf("input.md", "### Success Criteria");
    3891|     converted("## Success Criteria", "", KEPT);
    3892|     expect(await compared()).toEqual(unreadAt(at));
       |                              ^
    3893|     converted("## Success Criteria", "", KEPT, LOST);
    3894|     expect(await compared()).toEqual(unreadAt(at));

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests plan-check > plan-check reads the existing plan's criteria after a comment that leaves a code fence open
AssertionError: expected { code: 1, problems: [ { …(3) } ] } to deeply equal { code: 1, problems: [ …(1) ] }

- Expected
+ Received

@@ -2,9 +2,9 @@
    "code": 1,
    "problems": [
      {
        "kind": "accepted",
        "line": 1,
-       "message": StringMatching /could not read the input.*\b22\b/,
+       "message": "the plan lost an accepted condition of the input — copy it word for word: A converted plan that lost a line is refused.",
      },
    ],
  }

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:3907:30
    3905|     const at = lineOf("input.md", "# X Implementation Plan") + 2;
    3906|     converted("## Success Criteria", "", KEPT);
    3907|     expect(await compared()).toEqual(unreadAt(at));
       |                              ^
    3908|     converted("## Success Criteria", "", KEPT, LOST);
    3909|     expect(await compared()).toEqual(unreadAt(at));

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 333 passed (336)
   Start at  12:28:30
   Duration  20.42s (tests 98%, import 1%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-F2PGVF/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
