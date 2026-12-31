Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 1

<!-- verdict:end -->

# Tests Red — group 2, attempt 5

Plan: `docs/plans/202612/1316-build-takeover-gaps-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check says it could not read an input whose criteria heading the parser misses" | vacuous | "plan-check says it could not read an input whose criteria heading the parser misses" passes at its red, so it proves nothing |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check says it could not read an input whose open code block is closed by a later one" | red | failure: ```js: expected { code: +0, problems: [] } to deeply equal { code: 1, problems: [ …(1) ] } |
| 13 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check reports a missed heading between comment marks that are no comment" | red | failure: Write `<!--` here.: expected { code: +0, problems: [] } to deeply equal { code: 1, problems: [ …(1) ] } |
| 13 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check accepts a criteria heading quoted in an indented or a four-mark code block" | red | failure: [" ## Success Criteria"," - X y z."]: expected { code: 1, problems: [ { …(3) } ] } to deeply equal { code: +0, problems: [] } |

## Gaps

- TASK 8 `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check says it could not read an input whose criteria heading the parser misses" `vacuous` — "plan-check says it could not read an input whose criteria heading the parser misses" passes at its red, so it proves nothing

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

````

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (330 tests | 3 failed) 17350ms
   ✓ closed workflow runs do not supply a slop base to the full gate 141ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 116ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 589ms
   ✓ run-start slop defaults reject mutable refs even when they name an ancestor 15ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 261ms
   ✓ helper fallback accounting (4)
     ✓ helper budget excludes only the same continuously verified waiter 9ms
     ✓ helper budget charges held places running work and unknown observations 8ms
     ✓ helper budget does not bridge repeated invocations or reused process identities 7ms
     ✓ helper budget rejects mismatched snapshots and invalid clock continuity 7ms
   ✓ helper progress charges an unknown holder matching its verified waiter 20ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 60ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 109ms
     ✓ expires a persisted helper when the Darwin boot session changes 105ms
     ✓ expires conservatively for unreadable Darwin identity null 106ms
     ✓ expires conservatively for unreadable Darwin identity "" 107ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 102ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 13ms
     ✓ records the selected run's failed job count 14ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 13ms
     ✓ runs local gates only after current-generation remediation or soak 165ms
     ✓ rejects CI rounds without active matching debug selection 31ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 7ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 12ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 14ms
     ✓ no package.json, no scripts, or unparseable -> null 27ms
     ✓ debug's live-first chain stops at the deepest declared tier 14ms
     ✓ with no e2e gate, debug runs the integration gate build runs 15ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 33ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 42ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 10ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 37ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 40ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 38ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 40ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 37ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 36ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 18ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 28ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 27ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 67ms
     ✓ --gate and --log are required 8ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 45ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 44ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 51ms
     ✓ PASS is 0 failures with or without reports 80ms
     ✓ clears a previous attempt's reports before the gate runs 47ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 38ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 124ms
     ✓ a log under the outbox is named main-checkout relative in the record 119ms
     ✓ a log small enough is copied whole: not clamped, raw null 76ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 57ms
     ✓ --artifact needs --fid and --step 9ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 173ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 61ms
     ✓ numbers runs within the workflow's active run and per step 179ms
     ✓ tests run --file records the tested snapshot on its test-run row 72ms
     ✓ a FAIL test-run row records each failing case as file and name 71ms
     ✓ a PASS test-run row records no failed tests 175ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 73ms
     ✓ without --file no row is written and the output carries row null 34ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 13ms
     ✓ preserves the formal result when local evidence capture is unavailable 210ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 105ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 227ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 81ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 73ms
     ✓ the nothing-to-run row records the tested snapshot 73ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 67ms
     ✓ an empty selection whose raw log cannot be written records no PASS 65ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 199ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 169ms
     ✓ --since-pass-of skips failing runs and steps it does not name 240ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 166ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 104ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 34ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 105ms
     ✓ changed-since refuses a sha that names no commit 41ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 113ms
     ✓ a deleted file that no file mentions passes and the log says so 92ms
     ✓ a failed importer search runs the whole check 114ms
     ✓ --changed-since=feature-base starts at the feature's start commit 126ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 35ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 97ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 162ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 69ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 72ms
     ✓ a failing required push gate leaves the failed marker 58ms
     ✓ uncommitted code blocks the receipt until it is committed 115ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 69ms
     ✓ only the required push gate records a receipt 88ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 101ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 7ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 7ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 7ms
     ✓ keeps each case's classname and file attribute 7ms
     ✓ no testcase elements -> empty 6ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 6ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (13)
     ✓ a red is the named test failing or erroring 7ms
     ✓ state: no report (misspelled path) 6ms
     ✓ state: load error named after the file 7ms
     ✓ state: zero tests 7ms
     ✓ state: the named test passed (code written first) 7ms
     ✓ state: the named test skipped (filter matched nothing) 6ms
     ✓ state: other tests only 7ms
     ✓ a name only matches whole trailing segments 7ms
     ✓ a failing case named after the file (4)
       ✓ is missing when the run printed a planned test name: the file ran 8ms
       ✓ stays red-not-loaded when the output names no planned test: a load error 7ms
       ✓ an error element is judged the same way 8ms
       ✓ a report with no cases stays red-not-loaded whatever the run printed 7ms
     ✓ green needs every case of the named test to pass 7ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 9ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 8ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 6ms
     ✓ narrows to one group's tasks 7ms
     ✓ reads no task from old-format task lines 6ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 7ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 6ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 6ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 6ms
   ✓ lockBaselines and takeovers (6)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 8ms
     ✓ lockBaselines reads a changedTests value that is not a list as no recorded change 7ms
     ✓ lockBaselines follows a takeover chain to the newest lines 7ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 7ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 7ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 8ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 8ms
   ✓ checkPlanText (7)
     ✓ sizes each group and task, and lists each problem with its line 8ms
     ✓ refuses a task that depends on itself 8ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 6ms
     ✓ reads a CRLF plan's Reuse Inventory 7ms
     ✓ flags adjacent unticked groups that fit in one group 8ms
     ✓ allows adjacent groups whose merged tasks or tests exceed caps 7ms
     ✓ ignores packing when an adjacent group has completed tasks 9ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 12ms
     ✓ the change-shape example in trackers.md parses 8ms
     ✓ change issue form example passes plan-check 18ms
     ✓ trackers.md change example shows every task field 11ms
     ✓ the shipped task form shows every plan cap with its settings default 8ms
     ✓ this repo's task form shows every plan cap with its settings default 6ms
     ✓ trackers.md shows each plan cap it names with its settings default 7ms
     ✓ README.md shows each plan cap it names with its settings default 7ms
     ✓ this repo's task form shows the caps this repo's package.json sets 8ms
   ❯ bkit tests plan-check (63)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 30ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 19ms
     ✓ states the caps the template and workflows doc name 8ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 16ms
     ✓ plan-check refuses a converted plan that lost a success criterion 65ms
     ✓ plan-check refuses a converted plan that lost an owner decision 21ms
     ✓ plan-check accepts a condition with other markers or quoted under Dropped 34ms
     ✓ plan-check accepts a condition wrapped over two plan lines 31ms
     ✓ plan-check accepts a criteria table with other separator padding 34ms
     ✓ plan-check accepts a condition the plan formatter rewrote 33ms
     ✓ plan-check accepts a condition with emphasis marks on part of a word 91ms
     ✓ plan-check ignores a multi-line HTML comment in the criteria 30ms
     ✓ plan-check accepts rare Markdown forms that change nothing 63ms
     ✓ plan-check refuses a change inside rare Markdown forms 66ms
     ✓ plan-check says it could not read an input whose criteria heading the parser misses 39ms
     ✓ plan-check refuses a change in a wide table row, a link title or a decision below a table 77ms
     ✓ plan-check accepts a link text with emphasis and an escaped bracket 28ms
     × plan-check says it could not read an input whose open code block is closed by a later one 33ms
     × plan-check reports a missed heading between comment marks that are no comment 23ms
     × plan-check accepts a criteria heading quoted in an indented or a four-mark code block 29ms
     ✓ plan-check ignores a comment that runs on after text or a list marker 54ms
     ✓ plan-check ignores a comment block in every container and hides no condition after it 1504ms
     ✓ plan-check ends a comment inside a paragraph with that paragraph 110ms
     ✓ plan-check ends a code fence with the quote or list item it opens in 431ms
     ✓ plan-check reads on after a quoted heading in the criteria 40ms
     ✓ plan-check refuses a condition with words added before or after it 74ms
     ✓ plan-check refuses a task without DONE WHEN 17ms
     ✓ plan-check refuses DEPENDS ON a later group 29ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 30ms
     ✓ plan-check matches a Markdown heading symbol 28ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 16ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 18ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 19ms
     ✓ plan-check skips existence on ticked tasks 17ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 28ms
     ✓ plan-check refuses an unmapped matrix row 17ms
     ✓ plan-check refuses a delete with no supersession row 28ms
     ✓ plan-check refuses a matrix row mapped to two tasks 18ms
     ✓ plan-check refuses rows left in the old column order under the template header 19ms
     ✓ plan-check refuses rows with an extra cell under the template header 17ms
     ✓ plan-check refuses a task no matrix row maps to 18ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 28ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 17ms
     ✓ plan-check refuses a matrix header with an extra leading # column 17ms
     ✓ plan-check refuses a matrix header with Task not last 17ms
     ✓ plan-check refuses synonym matrix column names 17ms
     ✓ plan-check refuses a matrix header with no closing pipe 19ms
     ✓ plan-check accepts the template matrix header in any letter case 17ms
     ✓ plan-check refuses a Task cell naming an undefined task 18ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 27ms
     ✓ plan-check refuses a group with 6 tasks 17ms
     ✓ plan-check refuses a group with 26 planned tests 18ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 18ms
     ✓ plan-check report lists groups, not a verdict 17ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 16ms
     ✓ plan-check follows bkit.workflows.plan.tasks 32ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 27ms
     ✓ a missing plan file is a usage error 6ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 42ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 23ms
       ✓ refuses a missing or unfilled Ledger rows line 34ms
       ✓ passes when the plan parses and every key has a decision or deferral row 35ms
       ✓ leaves the Ledger rows line unchecked without the flag 18ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 6ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 6ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 6ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 8ms
     ✓ starts at the call when the name sits on its own line under an open paren 7ms
     ✓ is stack-agnostic: pytest 8ms
     ✓ is stack-agnostic: go 6ms
     ✓ is stack-agnostic: rspec 6ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 6ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 7ms
     ✓ falls back to a suite line when nothing else carries the name 7ms
     ✓ is null when the name is not in the file, or there is no file 8ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 8ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 7ms
       ✓ tells two templates apart by their literal text 6ms
       ✓ finds one block for every row of the table 7ms
       ✓ reads an object-row `$name` placeholder 6ms
       ✓ matches no name with a template that holds no literal text 7ms
       ✓ prefers a test that carries the name literally over a template that matches it 8ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 7ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 6ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 7ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 13ms
       ✓ counts neighbouring placeholders as one hole 7ms
       ✓ matches a template's literal pieces only in order 8ms
       ✓ is null when neither a line nor a template matches the name 7ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 34ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 30ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 27ms
         ✓ starts a backtick table at its opening line, and locks its rows 27ms
         ✓ is null when a shallower line comes before the line that opens the table 6ms
         ✓ finds no each-title in console.log 6ms
         ✓ finds no each-title in util.format 7ms
         ✓ finds no each-title in a trailing comment 7ms
         ✓ finds no each-title in a SQL `$1` string 7ms
         ✓ finds no each-title in it("costs $5") 7ms
         ✓ matches a broad each-title only when its table holds the hole's text 7ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 23ms
         ✓ is null for a table held in a variable 7ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 7ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 8ms
         ✓ takes `%#` and `%$` as digits, without the table check 7ms
         ✓ reads Jest's `%p` placeholder 7ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 34ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 76ms
     ✓ a planned test that passes is a vacuous gap, exit 1 39ms
     ✓ a planned test absent from a loaded report is a missing gap 37ms
     ✓ a file that fails to load is a red of kind red-not-loaded 62ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 39ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 37ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 62ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 40ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 72ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 43ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 42ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 31ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 146ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 68ms
       ✓ a later unproven result never replaces a proven red of the same lines 18ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 104ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 75ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 169ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 78ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 72ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 100ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 75ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 98ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 50ms
       ✓ a resumed tests red skips a taken-over entry 78ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 90ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 119ms
     ✓ green: a passed-accepted test is already landed, not a gap 54ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 56ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 28ms
     ✓ green refuses a plan with no task markers 25ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 67ms
     ✓ green: --group audits only that group's tasks 42ms
     ✓ green: --group naming a group with no tasks is refused 26ms
     ✓ green: a code fence never closed is the reason, not missing task markers 21ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 83ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 99ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 99ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 100ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 71ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 62ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 111ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 77ms
     ✓ green: lists each gap kind, with the runner output 76ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 123ms
       ✓ green accepts an honoured exception for a never-written test file 41ms
       ✓ green keeps a missing test file with no exception as not-green 33ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 44ms
       ✓ green keeps an excepted existing test that fails as not-green 50ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 68ms
       ✓ green clears an exception-only task from a human commit 53ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 84ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 79ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 58ms
     ✓ refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row 25ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 33ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 32ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 53ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 224ms
     ✓ bkit tests red / green red exits 81 on a load give-up, runs no lint or test file and writes no red row 31ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 59ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 63ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 58ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 60ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 73ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 184ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 71ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 70ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 75ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 74ms
     ✓ within one run, a change after the red is touched even when it is committed 52ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 45ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 65ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 48ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 53ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 99ms
   ✓ Step 7 red-failure capture and red-replayed folding (5)
     ✓ captures scrubbed bounded failureMessage and failureDetail on tests red 39ms
     ✓ folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red 39ms
     ✓ invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs 24ms
     ✓ keeps unproved block-null test drifted and unproven when a sibling test in the same file clears as red-replayed 34ms
     ✓ refuses uncontained symlink paths on block-null live-hash checks in touchedTests and standing 35ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests plan-check > plan-check says it could not read an input whose open code block is closed by a later one
AssertionError: ```js: expected { code: +0, problems: [] } to deeply equal { code: 1, problems: [ …(1) ] }

- Expected
+ Received

  {
-   "code": 1,
-   "problems": [
-     ObjectContaining {
-       "message": StringMatching /could not read the input.*\b8\b/,
-     },
-   ],
+   "code": 0,
+   "problems": [],
  }

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:3800:39
    3798|       // The first missed line of the input is the hidden heading.
    3799|       const at = lineOf("input.md", "## Success Criteria");
    3800|       expect(await compared(), marks).toEqual(unreadAt(at));
       |                                       ^
    3801|     }
    3802|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests plan-check > plan-check reports a missed heading between comment marks that are no comment
AssertionError: Write `<!--` here.: expected { code: +0, problems: [] } to deeply equal { code: 1, problems: [ …(1) ] }

- Expected
+ Received

  {
-   "code": 1,
-   "problems": [
-     ObjectContaining {
-       "message": StringMatching /could not read the input.*\b6\b/,
-     },
-   ],
+   "code": 0,
+   "problems": [],
  }

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:3816:41
    3814|       );
    3815|       const at = lineOf("input.md", "## Success Criteria");
    3816|       expect(await compared(), opening).toEqual(unreadAt(at));
       |                                         ^
    3817|     }
    3818|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests plan-check > plan-check accepts a criteria heading quoted in an indented or a four-mark code block
AssertionError: ["    ## Success Criteria","    - X y z."]: expected { code: 1, problems: [ { …(3) } ] } to deeply equal { code: +0, problems: [] }

- Expected
+ Received

  {
-   "code": 0,
-   "problems": [],
+   "code": 1,
+   "problems": [
+     {
+       "kind": "accepted",
+       "line": 1,
+       "message": "could not read the input: its line 5 looks like a Success Criteria heading or an owner decision, but Markdown does not read it as one — correct that line or the lines above it in the input",
+     },
+   ],
  }

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:3831:56
    3829|     ]) {
    3830|       writeRaw("Build it.", "", ...quoted, ...criteria);
    3831|       expect(await compared(), JSON.stringify(quoted)).toEqual(HELD);
       |                                                        ^
    3832|     }
    3833|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 327 passed (330)
   Start at  10:17:25
   Duration  17.91s (tests 98%, import 1%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-vwJho4/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````
