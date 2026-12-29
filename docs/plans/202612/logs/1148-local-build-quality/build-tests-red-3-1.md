Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1148-local-build-quality-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/commands/workflow/tests.test.ts` "closed workflow runs do not supply a slop base to the full gate" | red | failure: workflow-done: expected 'out: bkit:gate:static-unit in /privat…' not to contain 'slop-base=' |
| 5 | `.bkit/core/engine/commands/workflow/tests.test.ts` "a newer debug run prevents a completed build from supplying its slop base" | red | failure: expected 'out: bkit:gate:static-unit in /privat…' not to contain 'slop-base=' |
| 6 | `.bkit/core/engine/commands/workflow/tests-changed.test.ts` "a feature without an active run does not inherit the sole foreign run slop base" | red | failure: completed current run: expected '[bkit-tests] no active run with a ste…' not to contain 'slop-base=' |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (276 tests | 2 failed) 29335ms
   × closed workflow runs do not supply a slop base to the full gate 358ms
   × a newer debug run prevents a completed build from supplying its slop base 330ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 1070ms
   ✓ run-start slop defaults reject mutable refs even when they name an ancestor 21ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 517ms
   ✓ helper fallback accounting (4)
     ✓ helper budget excludes only the same continuously verified waiter 10ms
     ✓ helper budget charges held places running work and unknown observations 10ms
     ✓ helper budget does not bridge repeated invocations or reused process identities 9ms
     ✓ helper budget rejects mismatched snapshots and invalid clock continuity 9ms
   ✓ helper progress charges an unknown holder matching its verified waiter 20ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 42ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 77ms
     ✓ expires a persisted helper when the Darwin boot session changes 77ms
     ✓ expires conservatively for unreadable Darwin identity null 77ms
     ✓ expires conservatively for unreadable Darwin identity "" 75ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 76ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 16ms
     ✓ records the selected run's failed job count 15ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 16ms
     ✓ runs local gates only after current-generation remediation or soak 591ms
     ✓ rejects CI rounds without active matching debug selection 31ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 9ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 17ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 18ms
     ✓ no package.json, no scripts, or unparseable -> null 35ms
     ✓ debug's live-first chain stops at the deepest declared tier 17ms
     ✓ with no e2e gate, debug runs the integration gate build runs 19ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 201ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 165ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 10ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 164ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 168ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 167ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 169ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 162ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 60ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 21ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 32ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 177ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 216ms
     ✓ --gate and --log are required 9ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 165ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 157ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 157ms
     ✓ PASS is 0 failures with or without reports 202ms
     ✓ clears a previous attempt's reports before the gate runs 160ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 162ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 190ms
     ✓ a log under the outbox is named main-checkout relative in the record 189ms
     ✓ a log small enough is copied whole: not clamped, raw null 173ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 161ms
     ✓ --artifact needs --fid and --step 10ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 347ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 209ms
     ✓ numbers runs within the workflow's active run and per step 358ms
     ✓ tests run --file records the tested snapshot on its test-run row 231ms
     ✓ a FAIL test-run row records each failing case as file and name 203ms
     ✓ a PASS test-run row records no failed tests 367ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 233ms
     ✓ without --file no row is written and the output carries row null 156ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 15ms
     ✓ preserves the formal result when local evidence capture is unavailable 444ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 285ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 239ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 94ms
     ✓ the nothing-to-run row records the tested snapshot 105ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 97ms
     ✓ an empty selection whose raw log cannot be written records no PASS 96ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 401ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 348ms
     ✓ --since-pass-of skips failing runs and steps it does not name 455ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 359ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 278ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 45ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 272ms
     ✓ changed-since refuses a sha that names no commit 66ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 288ms
     ✓ a deleted file that no file mentions passes and the log says so 127ms
     ✓ a failed importer search runs the whole check 293ms
     ✓ --changed-since=feature-base starts at the feature's start commit 306ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 52ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 261ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 384ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 232ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 207ms
     ✓ a failing required push gate leaves the failed marker 196ms
     ✓ uncommitted code blocks the receipt until it is committed 280ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 235ms
     ✓ only the required push gate records a receipt 244ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 276ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 10ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 10ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 10ms
     ✓ keeps each case's classname and file attribute 10ms
     ✓ no testcase elements -> empty 10ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 11ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (9)
     ✓ a red is the named test failing or erroring 10ms
     ✓ state: no report (misspelled path) 10ms
     ✓ state: load error named after the file 10ms
     ✓ state: zero tests 10ms
     ✓ state: the named test passed (code written first) 10ms
     ✓ state: the named test skipped (filter matched nothing) 10ms
     ✓ state: other tests only 10ms
     ✓ a name only matches whole trailing segments 10ms
     ✓ green needs every case of the named test to pass 11ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 11ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 9ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 10ms
     ✓ narrows to one group's tasks 10ms
     ✓ reads no task from old-format task lines 10ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 10ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 10ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 10ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 10ms
   ✓ lockBaselines and takeovers (6)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 10ms
     ✓ lockBaselines reads a changedTests value that is not a list as no recorded change 10ms
     ✓ lockBaselines follows a takeover chain to the newest lines 10ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 10ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 10ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 11ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 11ms
   ✓ checkPlanText (7)
     ✓ sizes each group and task, and lists each problem with its line 10ms
     ✓ refuses a task that depends on itself 10ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 10ms
     ✓ reads a CRLF plan's Reuse Inventory 10ms
     ✓ flags adjacent unticked groups that fit in one group 10ms
     ✓ allows adjacent groups whose merged tasks or tests exceed caps 11ms
     ✓ ignores packing when an adjacent group has completed tasks 11ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 11ms
     ✓ the change-shape example in trackers.md parses 10ms
     ✓ change issue form example passes plan-check 15ms
     ✓ trackers.md change example shows every task field 11ms
     ✓ the shipped task form shows every plan cap with its settings default 10ms
     ✓ this repo's change form shows every plan cap with its settings default 10ms
     ✓ trackers.md shows each plan cap it names with its settings default 9ms
     ✓ README.md shows each plan cap it names with its settings default 10ms
     ✓ this repo's change form shows the caps this repo's package.json sets 10ms
   ✓ bkit tests plan-check (41)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 34ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 22ms
     ✓ states the caps the template and workflows doc name 9ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 20ms
     ✓ plan-check refuses a task without DONE WHEN 22ms
     ✓ plan-check refuses DEPENDS ON a later group 31ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 33ms
     ✓ plan-check matches a Markdown heading symbol 33ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 22ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 21ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 21ms
     ✓ plan-check skips existence on ticked tasks 21ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 30ms
     ✓ plan-check refuses an unmapped matrix row 19ms
     ✓ plan-check refuses a delete with no supersession row 37ms
     ✓ plan-check refuses a matrix row mapped to two tasks 20ms
     ✓ plan-check refuses rows left in the old column order under the template header 21ms
     ✓ plan-check refuses rows with an extra cell under the template header 20ms
     ✓ plan-check refuses a task no matrix row maps to 21ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 31ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 21ms
     ✓ plan-check refuses a matrix header with an extra leading # column 30ms
     ✓ plan-check refuses a matrix header with Task not last 19ms
     ✓ plan-check refuses synonym matrix column names 20ms
     ✓ plan-check refuses a matrix header with no closing pipe 21ms
     ✓ plan-check accepts the template matrix header in any letter case 18ms
     ✓ plan-check refuses a Task cell naming an undefined task 19ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 31ms
     ✓ plan-check refuses a group with 6 tasks 20ms
     ✓ plan-check refuses a group with 26 planned tests 20ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 20ms
     ✓ plan-check report lists groups, not a verdict 21ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 20ms
     ✓ plan-check follows bkit.workflows.tasks 30ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 32ms
     ✓ a missing plan file is a usage error 9ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 43ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 24ms
       ✓ refuses a missing or unfilled Ledger rows line 37ms
       ✓ passes when the plan parses and every key has a decision or deferral row 36ms
       ✓ leaves the Ledger rows line unchecked without the flag 20ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 10ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 9ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 9ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 9ms
     ✓ starts at the call when the name sits on its own line under an open paren 10ms
     ✓ is stack-agnostic: pytest 9ms
     ✓ is stack-agnostic: go 10ms
     ✓ is stack-agnostic: rspec 9ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 9ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 10ms
     ✓ falls back to a suite line when nothing else carries the name 9ms
     ✓ is null when the name is not in the file, or there is no file 9ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 10ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 9ms
       ✓ tells two templates apart by their literal text 10ms
       ✓ finds one block for every row of the table 9ms
       ✓ reads an object-row `$name` placeholder 9ms
       ✓ matches no name with a template that holds no literal text 10ms
       ✓ prefers a test that carries the name literally over a template that matches it 10ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 10ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 9ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 9ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 11ms
       ✓ counts neighbouring placeholders as one hole 9ms
       ✓ matches a template's literal pieces only in order 10ms
       ✓ is null when neither a line nor a template matches the name 9ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 39ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 35ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 45ms
         ✓ starts a backtick table at its opening line, and locks its rows 34ms
         ✓ is null when a shallower line comes before the line that opens the table 10ms
         ✓ finds no each-title in console.log 10ms
         ✓ finds no each-title in util.format 9ms
         ✓ finds no each-title in a trailing comment 9ms
         ✓ finds no each-title in a SQL `$1` string 10ms
         ✓ finds no each-title in it("costs $5") 9ms
         ✓ matches a broad each-title only when its table holds the hole's text 9ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 29ms
         ✓ is null for a table held in a variable 9ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 10ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 10ms
         ✓ takes `%#` and `%$` as digits, without the table check 10ms
         ✓ reads Jest's `%p` placeholder 9ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 47ms
   ✓ bkit tests red / green (48)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 249ms
     ✓ a planned test that passes is a vacuous gap, exit 1 188ms
     ✓ a planned test absent from a loaded report is a missing gap 182ms
     ✓ a file that fails to load is a red of kind red-not-loaded 222ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 229ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 63ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 304ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 206ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 185ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 45ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 345ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 309ms
       ✓ a later unproven result never replaces a proven red of the same lines 30ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 329ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 275ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 235ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 239ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 283ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 259ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 271ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 206ms
       ✓ a resumed tests red skips a taken-over entry 243ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 273ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 360ms
     ✓ green: a passed-accepted test is already landed, not a gap 258ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 227ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 42ms
     ✓ green refuses a plan with no task markers 35ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 256ms
     ✓ green: --group audits only that group's tasks 212ms
     ✓ green: --group naming a group with no tasks is refused 37ms
     ✓ green: a code fence never closed is the reason, not missing task markers 33ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 267ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 276ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 241ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 298ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 261ms
     ✓ green: lists each gap kind, with the runner output 235ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 354ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 97ms
       ✓ green clears an exception-only task from a human commit 74ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 286ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 243ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 203ms
     ✓ refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row 39ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 41ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 39ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 224ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 213ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 207ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 209ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 216ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 418ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 103ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > closed workflow runs do not supply a slop base to the full gate
AssertionError: workflow-done: expected 'out: bkit:gate:static-unit in /privat…' not to contain 'slop-base='

- Expected
+ Received

- slop-base=
+ out: bkit:gate:static-unit in <temp>/bkit-tests-ofDvrg
+ err: bkit:gate:static-unit
+ arg: 
+ slop-base=fced3adae305fe4f70a79c981968d1430df398f5
+ wait=60 who=bkit tests run bkit:gate:static-unit build-gate
+

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:167:38
    165|     expect(result.code).toBe(0);
    166|     expect(readLog()).toContain(`out: ${SHALLOW}`);
    167|     expect.soft(readLog(), type).not.toContain("slop-base=");
       |                                      ^
    168|     expect.soft(result.err, type).not.toContain("slop base:");
    169|   }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > closed workflow runs do not supply a slop base to the full gate
AssertionError: workflow-done: expected '[bkit-tests] running pnpm bkit:gate:s…' not to contain 'slop base:'

- Expected
+ Received

- slop base:
+ [bkit-tests] running pnpm bkit:gate:static-unit — full output in logs/test.md
+ [bkit-tests] slop base: fced3adae305fe4f70a79c981968d1430df398f5 — the run's start commit
+ [bkit-tests] out: bkit:gate:static-unit in <temp>/bkit-tests-ofDvrg
+ [bkit-tests] err: bkit:gate:static-unit
+ [bkit-tests] arg: 
+ [bkit-tests] slop-base=fced3adae305fe4f70a79c981968d1430df398f5
+ [bkit-tests] wait=60 who=bkit tests run bkit:gate:static-unit build-gate
+ [bkit-tests] no JUnit report in $BKIT_TEST_REPORT_DIR — failures unknown; turn on each test runner's JUnit reporter in the gate and point its output into $BKIT_TEST_REPORT_DIR (.bkit/workflows.md § Local gate scripts)
+ [bkit-tests] verdict PASS (exit 0)
+

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:168:39
    166|     expect(readLog()).toContain(`out: ${SHALLOW}`);
    167|     expect.soft(readLog(), type).not.toContain("slop-base=");
    168|     expect.soft(result.err, type).not.toContain("slop base:");
       |                                       ^
    169|   }
    170| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > closed workflow runs do not supply a slop base to the full gate
AssertionError: workflow-failed: expected 'out: bkit:gate:static-unit in /privat…' not to contain 'slop-base='

- Expected
+ Received

- slop-base=
+ out: bkit:gate:static-unit in <temp>/bkit-tests-ofDvrg
+ err: bkit:gate:static-unit
+ arg: 
+ slop-base=fced3adae305fe4f70a79c981968d1430df398f5
+ wait=60 who=bkit tests run bkit:gate:static-unit build-gate
+

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:167:38
    165|     expect(result.code).toBe(0);
    166|     expect(readLog()).toContain(`out: ${SHALLOW}`);
    167|     expect.soft(readLog(), type).not.toContain("slop-base=");
       |                                      ^
    168|     expect.soft(result.err, type).not.toContain("slop base:");
    169|   }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > closed workflow runs do not supply a slop base to the full gate
AssertionError: workflow-failed: expected '[bkit-tests] running pnpm bkit:gate:s…' not to contain 'slop base:'

- Expected
+ Received

- slop base:
+ [bkit-tests] running pnpm bkit:gate:static-unit — full output in logs/test.md
+ [bkit-tests] slop base: fced3adae305fe4f70a79c981968d1430df398f5 — the run's start commit
+ [bkit-tests] out: bkit:gate:static-unit in <temp>/bkit-tests-ofDvrg
+ [bkit-tests] err: bkit:gate:static-unit
+ [bkit-tests] arg: 
+ [bkit-tests] slop-base=fced3adae305fe4f70a79c981968d1430df398f5
+ [bkit-tests] wait=60 who=bkit tests run bkit:gate:static-unit build-gate
+ [bkit-tests] no JUnit report in $BKIT_TEST_REPORT_DIR — failures unknown; turn on each test runner's JUnit reporter in the gate and point its output into $BKIT_TEST_REPORT_DIR (.bkit/workflows.md § Local gate scripts)
+ [bkit-tests] verdict PASS (exit 0)
+

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:168:39
    166|     expect(readLog()).toContain(`out: ${SHALLOW}`);
    167|     expect.soft(readLog(), type).not.toContain("slop-base=");
    168|     expect.soft(result.err, type).not.toContain("slop base:");
       |                                       ^
    169|   }
    170| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > a newer debug run prevents a completed build from supplying its slop base
AssertionError: expected 'out: bkit:gate:static-unit in /privat…' not to contain 'slop-base='

- Expected
+ Received

- slop-base=
+ out: bkit:gate:static-unit in <temp>/bkit-tests-eatWO1
+ err: bkit:gate:static-unit
+ arg: 
+ slop-base=113b30ee8fa25e4c852d3a3058085e31bc56ec2c
+ wait=60 who=bkit tests run bkit:gate:static-unit build-gate
+

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:189:30
    187|   expect(build.code).toBe(0);
    188|   expect(readLog()).toContain(`out: ${SHALLOW}`);
    189|   expect.soft(readLog()).not.toContain("slop-base=");
       |                              ^
    190|   expect.soft(build.err).not.toContain("slop base:");
    191|   const debug = await invoke("debug");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > a newer debug run prevents a completed build from supplying its slop base
AssertionError: expected '[bkit-tests] running pnpm bkit:gate:s…' not to contain 'slop base:'

- Expected
+ Received

- slop base:
+ [bkit-tests] running pnpm bkit:gate:static-unit — full output in logs/test.md
+ [bkit-tests] slop base: 113b30ee8fa25e4c852d3a3058085e31bc56ec2c — the run's start commit
+ [bkit-tests] out: bkit:gate:static-unit in <temp>/bkit-tests-eatWO1
+ [bkit-tests] err: bkit:gate:static-unit
+ [bkit-tests] arg: 
+ [bkit-tests] slop-base=113b30ee8fa25e4c852d3a3058085e31bc56ec2c
+ [bkit-tests] wait=60 who=bkit tests run bkit:gate:static-unit build-gate
+ [bkit-tests] no JUnit report in $BKIT_TEST_REPORT_DIR — failures unknown; turn on each test runner's JUnit reporter in the gate and point its output into $BKIT_TEST_REPORT_DIR (.bkit/workflows.md § Local gate scripts)
+ [bkit-tests] verdict PASS (exit 0)
+

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:190:30
    188|   expect(readLog()).toContain(`out: ${SHALLOW}`);
    189|   expect.soft(readLog()).not.toContain("slop-base=");
    190|   expect.soft(build.err).not.toContain("slop base:");
       |                              ^
    191|   const debug = await invoke("debug");
    192|   expect(debug.code).toBe(0);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 274 passed (276)
   Start at  08:48:04
   Duration  29.58s (tests 99%)

JUNIT report written to <temp>/bkit-test-report-wT461E/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests-changed.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-changed.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tests-changed.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-changed.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/commands/workflow/tests-changed.test.ts (40 tests | 1 failed) 8277ms
   ✓ changedFiles (3)
     ✓ lists modified, staged and untracked files, and leaves out ignored and deleted ones 51ms
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 96ms
     ✓ leaves out bkit bookkeeping records while keeping source and non-bookkeeping docs 45ms
   ✓ snapshotTree / changedBetween (6)
     ✓ the tested snapshot holds uncommitted and untracked files 71ms
     ✓ snapshotting leaves the index and working tree as they were 93ms
     ✓ a checkout with no commit yet snapshots with no parent 38ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 109ms
     ✓ changedBetween is null when the snapshot is gone 55ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 123ms
   ✓ deletedFiles (2)
     ✓ deletedFiles lists a file removed since the base 85ms
     ✓ deletedFiles leaves out deleted bkit bookkeeping records 59ms
   ✓ importersOf (5)
     ✓ importersOf lists the unchanged files that mention a deleted file's name 60ms
     ✓ importersOf leaves out a file that no longer exists 53ms
     ✓ importersOf returns null when the base tree cannot be searched 62ms
     ✓ importersOf returns null when a blob is unreadable even though another file matched 58ms
     ✓ importersOf leaves out bkit bookkeeping records that mention a deleted file 58ms
   ✓ tests changed (14)
     ✓ tests changed with a --lock-wait-s that is not a whole number exits 2 and runs no gate 30ms
     ✓ runs bkit:gate:changed with the changed files as its arguments 325ms
     ✓ counts files committed since --base 259ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 321ms
     ✓ runs nothing and exits 0 when no file changed 125ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 118ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 325ms
     ✓ runs the --fallback gate even when no file changed, as it did before 310ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 116ms
     ✓ exits 4 when the gate could not run 322ms
     ✓ changed-since exits 81 with the holder read from the status file 314ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 300ms
     ✓ exits 1 when the gate exits 75 and writes no status file 299ms
     ✓ refuses a --base that names no commit 48ms
   ❯ tests changed default base (10)
     × a feature without an active run does not inherit the sole foreign run slop base 556ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 717ms
     ✓ lists a file the subagent committed after the last step-done commit 310ms
     ✓ lists the same file when it is left uncommitted 287ms
     ✓ leaves out a file only the previous step's own commit touched 310ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 299ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 368ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 325ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 371ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 404ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-changed.test.ts > tests changed default base > a feature without an active run does not inherit the sole foreign run slop base
AssertionError: completed current run: expected '[bkit-tests] no active run with a ste…' not to contain 'slop-base='

- Expected
+ Received

- slop-base=
+ [bkit-tests] no active run with a step-done row — measuring from HEAD
+ [bkit-tests] 1 changed file(s): src/a.ts
+ [bkit-tests] bkit:gate:changed is not declared — running the whole bkit:gate:static gate
+ [bkit-tests] running pnpm bkit:gate:static
+ [bkit-tests] slop base: 63ead835b552f56416f0a4df6f0580f9d64d9cd8 — the run's start commit
+ [bkit-tests] ran bkit:gate:static
+ [bkit-tests] slop-base=63ead835b552f56416f0a4df6f0580f9d64d9cd8
+

 ❯ .bkit/core/engine/commands/workflow/tests-changed.test.ts:533:58
    531|     expect(closed.json).toMatchObject({ files: ["src/a.ts"], gate: STA…
    532|     expect(closed.err).toContain(`ran ${STATIC}`);
    533|     expect.soft(closed.err, "completed current run").not.toContain("sl…
       |                                                          ^
    534|     fs.rmSync(path.join(cwd, current));
    535|     const absent = await changed([`--fallback=${STATIC}`]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-changed.test.ts > tests changed default base > a feature without an active run does not inherit the sole foreign run slop base
AssertionError: absent current journal: expected '[bkit-tests] no active run with a ste…' not to contain 'slop-base='

- Expected
+ Received

- slop-base=
+ [bkit-tests] no active run with a step-done row — measuring from HEAD
+ [bkit-tests] 1 changed file(s): src/a.ts
+ [bkit-tests] bkit:gate:changed is not declared — running the whole bkit:gate:static gate
+ [bkit-tests] running pnpm bkit:gate:static
+ [bkit-tests] slop base: 63ead835b552f56416f0a4df6f0580f9d64d9cd8 — the run's start commit
+ [bkit-tests] ran bkit:gate:static
+ [bkit-tests] slop-base=63ead835b552f56416f0a4df6f0580f9d64d9cd8
+

 ❯ .bkit/core/engine/commands/workflow/tests-changed.test.ts:539:59
    537|     expect(absent.json).toMatchObject({ files: ["src/a.ts"], gate: STA…
    538|     expect(absent.err).toContain(`ran ${STATIC}`);
    539|     expect.soft(absent.err, "absent current journal").not.toContain("s…
       |                                                           ^
    540|
    541|     write(current, JSON.stringify(started(b)) + "\n");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 39 passed (40)
   Start at  08:48:35
   Duration  8.49s (tests 98%, import 1%, transform 1%)

JUNIT report written to <temp>/bkit-test-report-NxZBUp/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
