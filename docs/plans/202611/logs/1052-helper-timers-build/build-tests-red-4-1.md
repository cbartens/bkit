Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202611/1052-gate-evidence-plan-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 14 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR" | red | failure: expected 'Error: status target /private/var/fol…' not to contain 'LOCK_TARGET_SECRET_SENTINEL_1052' |
| 15 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "refuses to append to symlinked status file targets during tests run" | red | failure: expected false to be true // Object.is equality |
| 16 | `.bkit/core/engine/commands/workflow/junit.test.ts` "reportFailures skips live and dangling symlinked xml files while preserving recursive order" | red | failure: expected [ 'real-fail', 'leaked-leaf', …(1) ] to deeply equal [ 'real-fail' ] |
| 17 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "refuses to overwrite symlink targets under the base rerun log directory" | red | failure: expected false to be true // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

Found 0 warnings and 0 errors.
Finished in 445ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (273 tests | 1 failed) 80233ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1641ms
   ✓ helper fallback accounting (4)
     ✓ helper budget excludes only the same continuously verified waiter 27ms
     ✓ helper budget charges held places running work and unknown observations 24ms
     ✓ helper budget does not bridge repeated invocations or reused process identities 27ms
     ✓ helper budget rejects mismatched snapshots and invalid clock continuity 30ms
   ✓ helper progress charges an unknown holder matching its verified waiter 65ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 159ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 240ms
     ✓ expires a persisted helper when the Darwin boot session changes 291ms
     ✓ expires conservatively for unreadable Darwin identity null 285ms
     ✓ expires conservatively for unreadable Darwin identity "" 262ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 236ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 51ms
     ✓ records the selected run's failed job count 53ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 50ms
     ✓ runs local gates only after current-generation remediation or soak 1237ms
     ✓ rejects CI rounds without active matching debug selection 84ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 30ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 63ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 73ms
     ✓ no package.json, no scripts, or unparseable -> null 125ms
     ✓ debug's live-first chain stops at the deepest declared tier 63ms
     ✓ with no e2e gate, debug runs the integration gate build runs 64ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 408ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 418ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 32ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 402ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 422ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 454ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 450ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 650ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 178ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 72ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 118ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 440ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 550ms
     ✓ --gate and --log are required 32ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 983ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 428ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 771ms
     ✓ PASS is 0 failures with or without reports 605ms
     ✓ clears a previous attempt's reports before the gate runs 565ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 422ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 707ms
     ✓ a log under the outbox is named main-checkout relative in the record 456ms
     ✓ a log small enough is copied whole: not clamped, raw null 410ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 374ms
     ✓ --artifact needs --fid and --step 27ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 940ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 557ms
     ✓ numbers runs within the workflow's active run and per step 1347ms
     ✓ tests run --file records the tested snapshot on its test-run row 705ms
     ✓ a FAIL test-run row records each failing case as file and name 655ms
     ✓ a PASS test-run row records no failed tests 1378ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 630ms
     ✓ without --file no row is written and the output carries row null 592ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 50ms
     ✓ preserves the formal result when local evidence capture is unavailable 1358ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 713ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 641ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 395ms
     ✓ the nothing-to-run row records the tested snapshot 361ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 282ms
     ✓ an empty selection whose raw log cannot be written records no PASS 334ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1276ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1122ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1375ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1209ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 861ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 150ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 734ms
     ✓ changed-since refuses a sha that names no commit 235ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 792ms
     ✓ a deleted file that no file mentions passes and the log says so 323ms
     ✓ a failed importer search runs the whole check 648ms
     ✓ --changed-since=feature-base starts at the feature's start commit 714ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 156ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 668ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 566ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 573ms
     ✓ a failing required push gate leaves the failed marker 580ms
     ✓ uncommitted code blocks the receipt until it is committed 739ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 516ms
     ✓ only the required push gate records a receipt 908ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 792ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 29ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 30ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 65ms
     ✓ keeps each case's classname and file attribute 60ms
     ✓ no testcase elements -> empty 29ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 34ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (9)
     ✓ a red is the named test failing or erroring 31ms
     ✓ state: no report (misspelled path) 28ms
     ✓ state: load error named after the file 27ms
     ✓ state: zero tests 33ms
     ✓ state: the named test passed (code written first) 33ms
     ✓ state: the named test skipped (filter matched nothing) 30ms
     ✓ state: other tests only 25ms
     ✓ a name only matches whole trailing segments 28ms
     ✓ green needs every case of the named test to pass 29ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 31ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 34ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 35ms
     ✓ narrows to one group's tasks 29ms
     ✓ reads no task from old-format task lines 27ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 28ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 25ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 27ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 25ms
   ✓ lockBaselines and takeovers (5)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 33ms
     ✓ lockBaselines follows a takeover chain to the newest lines 35ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 28ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 28ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 31ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 27ms
   ✓ checkPlanText (7)
     ✓ sizes each group and task, and lists each problem with its line 65ms
     ✓ refuses a task that depends on itself 27ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 26ms
     ✓ reads a CRLF plan's Reuse Inventory 29ms
     ✓ flags adjacent unticked groups that fit in one group 28ms
     ✓ allows adjacent groups whose merged tasks or tests exceed caps 29ms
     ✓ ignores packing when an adjacent group has completed tasks 26ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 28ms
     ✓ the change-shape example in trackers.md parses 26ms
     ✓ change issue form example passes plan-check 36ms
     ✓ trackers.md change example shows every task field 27ms
     ✓ the shipped change form shows every plan cap with its settings default 25ms
     ✓ this repo's change form shows every plan cap with its settings default 25ms
     ✓ trackers.md shows each plan cap it names with its settings default 21ms
     ✓ README.md shows each plan cap it names with its settings default 28ms
     ✓ this repo's change form shows the caps this repo's package.json sets 28ms
   ✓ bkit tests plan-check (41)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 94ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 62ms
     ✓ states the caps the template and workflows doc name 30ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 50ms
     ✓ plan-check refuses a task without DONE WHEN 60ms
     ✓ plan-check refuses DEPENDS ON a later group 95ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 102ms
     ✓ plan-check matches a Markdown heading symbol 92ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 59ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 64ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 76ms
     ✓ plan-check skips existence on ticked tasks 52ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 88ms
     ✓ plan-check refuses an unmapped matrix row 60ms
     ✓ plan-check refuses a delete with no supersession row 96ms
     ✓ plan-check refuses a matrix row mapped to two tasks 57ms
     ✓ plan-check refuses rows left in the old column order under the template header 59ms
     ✓ plan-check refuses rows with an extra cell under the template header 51ms
     ✓ plan-check refuses a task no matrix row maps to 52ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 81ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 58ms
     ✓ plan-check refuses a matrix header with an extra leading # column 59ms
     ✓ plan-check refuses a matrix header with Task not last 58ms
     ✓ plan-check refuses synonym matrix column names 59ms
     ✓ plan-check refuses a matrix header with no closing pipe 58ms
     ✓ plan-check accepts the template matrix header in any letter case 56ms
     ✓ plan-check refuses a Task cell naming an undefined task 53ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 83ms
     ✓ plan-check refuses a group with 6 tasks 51ms
     ✓ plan-check refuses a group with 26 planned tests 58ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 63ms
     ✓ plan-check report lists groups, not a verdict 63ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 58ms
     ✓ plan-check follows bkit.workflows.tasks 87ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 85ms
     ✓ a missing plan file is a usage error 25ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 120ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 81ms
       ✓ refuses a missing or unfilled Ledger rows line 108ms
       ✓ passes when the plan parses and every key has a decision or deferral row 104ms
       ✓ leaves the Ledger rows line unchecked without the flag 54ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 25ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 24ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 29ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 27ms
     ✓ starts at the call when the name sits on its own line under an open paren 30ms
     ✓ is stack-agnostic: pytest 30ms
     ✓ is stack-agnostic: go 27ms
     ✓ is stack-agnostic: rspec 26ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 27ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 25ms
     ✓ falls back to a suite line when nothing else carries the name 29ms
     ✓ is null when the name is not in the file, or there is no file 27ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 31ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 27ms
       ✓ tells two templates apart by their literal text 25ms
       ✓ finds one block for every row of the table 24ms
       ✓ reads an object-row `$name` placeholder 24ms
       ✓ matches no name with a template that holds no literal text 22ms
       ✓ prefers a test that carries the name literally over a template that matches it 22ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 28ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 26ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 26ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 32ms
       ✓ counts neighbouring placeholders as one hole 25ms
       ✓ matches a template's literal pieces only in order 28ms
       ✓ is null when neither a line nor a template matches the name 26ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 121ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 100ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 95ms
         ✓ starts a backtick table at its opening line, and locks its rows 94ms
         ✓ is null when a shallower line comes before the line that opens the table 30ms
         ✓ finds no each-title in console.log 28ms
         ✓ finds no each-title in util.format 27ms
         ✓ finds no each-title in a trailing comment 27ms
         ✓ finds no each-title in a SQL `$1` string 25ms
         ✓ finds no each-title in it("costs $5") 27ms
         ✓ matches a broad each-title only when its table holds the hole's text 28ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 88ms
         ✓ is null for a table held in a variable 25ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 27ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 28ms
         ✓ takes `%#` and `%$` as digits, without the table check 28ms
         ✓ reads Jest's `%p` placeholder 28ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 89ms
   ✓ blockedTests (3)
     ✓ reads the file, name, reason and task from a TASK or Gap BLOCKED test line 27ms
     ✓ reads a name holding escaped backticks whole, with real backticks 44ms
     ✓ ignores a BLOCKED line that names no test 30ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 673ms
     ✓ a planned test that passes is a vacuous gap, exit 1 413ms
     ✓ a planned test absent from a loaded report is a missing gap 454ms
     ✓ a file that fails to load is a red of kind red-not-loaded 502ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 513ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 166ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 647ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 369ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 396ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 148ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 805ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 423ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 589ms
       ✓ a later unproven result never replaces a proven red of the same lines 122ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1157ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 943ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 872ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 600ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1012ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 550ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 756ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 575ms
       ✓ a resumed tests red skips a taken-over entry 613ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 874ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 826ms
     ✓ green: a passed-accepted test is already landed, not a gap 505ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 571ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 531ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 563ms
       ✓ green leaves a changed test the plan no longer names out of changed 952ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 636ms
       ✓ green lists a changed test when test-first is not enforced 179ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 417ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 534ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 134ms
     ✓ green refuses a plan with no task markers 115ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 520ms
     ✓ green: --group audits only that group's tasks 866ms
     ✓ green: --group naming a group with no tasks is refused 104ms
     ✓ green: a code fence never closed is the reason, not missing task markers 100ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 628ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 746ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 719ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1142ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 817ms
     ✓ green: lists each gap kind, with the runner output 553ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1042ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 316ms
       ✓ green clears an exception-only task from a human commit 233ms
   ❯ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 698ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 1153ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 890ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 732ms
     × refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1448ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests run — status lock and compatibility publication > refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR
AssertionError: expected 'Error: status target /private/var/fol…' not to contain 'LOCK_TARGET_SECRET_SENTINEL_1052'

Expected: "LOCK_TARGET_SECRET_SENTINEL_1052"
Received: "Error: status target /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-bZh0Cg/docs/plans/202611/logs/1-x/status.jsonl is locked by another writer (LOCK_TARGET_SECRET_SENTINEL_1052); if that process is gone, remove /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-bZh0Cg/docs/plans/202611/logs/1-x/status.jsonl.bkit-lock"

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:6055:44
    6053|
    6054|     expect(symlinkOutcome.failedClosed).toBe(true);
    6055|     expect(symlinkOutcome.surfaceText).not.toContain(secretSentinel);
       |                                            ^
    6056|     expect(symlinkOutcome.slept).toBe(0);
    6057|     expect(symlinkOutcome.targetReads).toBe(0);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 272 passed (273)
   Start at  00:37:07
   Duration  80.96s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-OQdE0l/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-base.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 489ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-base.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (53 tests | 2 failed) 132940ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1986ms
     ✓ isolates two overlapping executed gates sharing requested output paths 4606ms
     ✓ keeps a queue-only contender from changing another gate's evidence 4688ms
   ✓ unchanged failed-file diagnosis (25)
     ✓ retains the formal count when one report disappears or another report takes its place 4169ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 6379ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2798ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1294ms
     ✓ uses tested on a local formal row with no source discriminator 3280ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 6602ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 6493ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 6274ms
     ✓ diagnostic comparison runs each unchanged failed file once 1733ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1521ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 745ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1280ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1561ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2684ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1350ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 5647ms
     ✓ does not attribute a later report generation to the original suite 2836ms
     ✓ compares distinct classes in one file with one runner invocation 2325ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 5781ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1506ms
     ✓ keeps gate generations separate across resume and reused log retries 2593ms
     ✓ recognizes passing reports and custom logs by captured provenance 1851ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 6490ms
     ✓ rejects source edits and unsafe generated output claims 8280ms
     ✓ invalidates passing observations when source or capture changes during comparison 4728ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 815ms
     ✓ a failing file absent at the base commit is the branch's 431ms
     ✓ no JUnit report reads unknown 181ms
     ✓ an undeclared bkit:test:file reads unknown 322ms
     ✓ a failed base install reads unknown and removes the worktree 409ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 564ms
     ✓ copies the worktreeCopy entries into the base checkout 626ms
     ✓ no origin/dev ref reads unknown 230ms
     ✓ a base file run that writes no report reads unknown 564ms
     ✓ a missing required flag is a usage error 173ms
     ✓ a passing CI run at the exact base sha settles none without a local run 311ms
     ✓ a CI run that cannot settle the base falls back to the local run 3161ms
     ✓ a pull_request-event CI run at the base sha does not settle none 746ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 637ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 624ms
     ✓ the base test run does not inherit the hooks-off git config 618ms
     ✓ adopt follows the run's runtimeWorktrees 1185ms
     ✓ worktreeInstall off reads unknown 257ms
     ✓ preserves pinned plain base numbers and nested-report case order 2978ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 2858ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 6132ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 3182ms
     ✓ refuses to overwrite a symlink target at --out 2945ms
   ❯ group 4 symlinked status file and base rerun log containment (2)
     × refuses to append to symlinked status file targets during tests run 839ms
     × refuses to overwrite symlink targets under the base rerun log directory 671ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > group 4 symlinked status file and base rerun log containment > refuses to append to symlinked status file targets during tests run
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:3548:7
    3546|         localArgs(leafSymRel, "evidence/sym-leaf.log"),
    3547|       ),
    3548|     ).toBe(true);
       |       ^
    3549|     expect(fs.readFileSync(extLeafVictim, "utf8")).toBe(seedStatus);
    3550|     expect(fs.existsSync(enteredMarker)).toBe(false);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > group 4 symlinked status file and base rerun log containment > refuses to overwrite symlink targets under the base rerun log directory
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:3738:7
    3736|         "--workflow=build",
    3737|       ),
    3738|     ).toBe(true);
       |       ^
    3739|     expect(fs.readFileSync(extBaseDirVictim0, "utf8")).toBe("KEEP_EXT_…
    3740|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 51 passed (53)
   Start at  00:38:32
   Duration  133.93s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-oZYzpA/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/junit.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/junit.test.ts

Found 0 warnings and 0 errors.
Finished in 288ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/junit.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/junit.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts (15 tests | 1 failed) 939ms
   ✓ logEnv (1)
     ✓ drops pnpm's silent reporter and keeps every other variable and reporter 3ms
   ✓ parseJunit (1)
     ✓ reads classname and file as null when a case carries neither 2ms
   ✓ reportFailures (1)
     ✓ lists failures and errors, [] for a clean report and null with no report 4ms
   ✓ runGateUnderLock (8)
     ✓ a gate that ran and passed returns its exit code and lock outcome gate 151ms
     ✓ a gate that ran and failed returns its exit code and lock outcome gate 99ms
     ✓ a gate that could not take the busy lock (the wait … returns its exit code and lock outcome lock-wait 85ms
     ✓ a gate that could not take the lock at all (refused) returns its exit code and lock outcome could-not-run 117ms
     ✓ a gate that was stopped at the hold limit returns its exit code and lock outcome could-not-run 110ms
     ✓ drops pnpm's silent reporter from the gate's environment, as runToLog does 110ms
     ✓ a missing command exits 127 and says so in the log 96ms
     ✓ copies the status file to forwardStatusTo before reading it 122ms
   ✓ underTestsLock (1)
     ✓ names a fresh status file in the env it hands over and classifies a collapsed exit from the file alone 1ms
   ❯ JUnit report symlink containment (3)
     ✓ inventoryJunitReports and readFailureReports skip symlinked xml files and symlinked subdirectories 12ms
     ✓ checkoutRelPath resolves symlinked directories before checking checkout containment 7ms
     × reportFailures skips live and dangling symlinked xml files while preserving recursive order 16ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/junit.test.ts > JUnit report symlink containment > reportFailures skips live and dangling symlinked xml files while preserving recursive order
AssertionError: expected [ 'real-fail', 'leaked-leaf', …(1) ] to deeply equal [ 'real-fail' ]

- Expected
+ Received

  [
    "real-fail",
+   "leaked-leaf",
+   "real-fail",
  ]

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts:308:61
    306|     fs.symlinkSync(path.join(externalDir, "sub"), path.join(reportsDir…
    307|
    308|     expect(reportFailures(liveOnlyDir)?.map((c) => c.name)).toEqual(["…
       |                                                             ^
    309|
    310|     const found = reportFailures(reportsDir);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 14 passed (15)
   Start at  00:40:47
   Duration  1.24s (tests 90%, setup 4%, transform 3%, import 3%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-7t7g02/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
