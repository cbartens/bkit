Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 2

Plan: `docs/plans/202611/1052-gate-evidence-plan-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/workflow/tests.test.ts` "retries status append lock when a competing holder releases between stat and read" | red | failure: ENOENT: no such file or directory, open '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-zPosIE/docs/plans/202611/logs/1-x/status.jsonl.bkit-lock' |
| 4 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses to append a test-run row unlocked when the status lock stays held past timeout" | red | failure: expected '{"type":"workflow-started","workflow"…' to be '{"type":"workflow-started","workflow"…' // Object.is equality |
| 5 | `.bkit/core/engine/commands/workflow/tests.test.ts` "reports its own execution logBytes even when a concurrent run replaces the shared compatibility log" | red | failure: expected 2040 to be 242 // Object.is equality |
| 5 | `.bkit/core/engine/commands/workflow/tests.test.ts` "publishes compatibility reports atomically without mixing or crashing on a concurrent clear" | red | failure: ENOENT: no such file or directory, copyfile '/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796117573590-86834-431512c6bc51-tkoCWO/reports/tier/b.xml' -> '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-Mvm4hY/logs/test.md.reports/tier/b.xml' |
| 6 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "refuses to overwrite symlink targets at log or artifact paths during tests run" | red | failure: expected 'symlink-gate-output\n' to be 'KEEP_EXTERNAL_LOG\n' // Object.is equality |
| 7 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "does not match an original failure missing classname to a named rerun class" | red | failure: expected { verdict: 'PASS', …(7) } to match object { verdict: 'unknown', …(4) } (7 matching properties omitted from actual) |
| 8 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "keeps source verified after a prior checkout-relative diagnostic output is removed" | red | failure: expected { verdict: 'unknown', …(7) } to match object { verdict: 'PASS', …(2) } (5 matching properties omitted from actual) |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

Found 0 warnings and 0 errors.
Finished in 331ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (272 tests | 4 failed) 70369ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1657ms
   ✓ helper fallback accounting (4)
     ✓ helper budget excludes only the same continuously verified waiter 27ms
     ✓ helper budget charges held places running work and unknown observations 28ms
     ✓ helper budget does not bridge repeated invocations or reused process identities 26ms
     ✓ helper budget rejects mismatched snapshots and invalid clock continuity 24ms
   ✓ helper progress charges an unknown holder matching its verified waiter 53ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 134ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 183ms
     ✓ expires a persisted helper when the Darwin boot session changes 212ms
     ✓ expires conservatively for unreadable Darwin identity null 215ms
     ✓ expires conservatively for unreadable Darwin identity "" 194ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 216ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 33ms
     ✓ records the selected run's failed job count 31ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 34ms
     ✓ runs local gates only after current-generation remediation or soak 1131ms
     ✓ rejects CI rounds without active matching debug selection 36ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 26ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 54ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 52ms
     ✓ no package.json, no scripts, or unparseable -> null 101ms
     ✓ debug's live-first chain stops at the deepest declared tier 56ms
     ✓ with no e2e gate, debug runs the integration gate build runs 52ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 453ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 772ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 21ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 539ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 325ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 951ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 419ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 597ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 120ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 55ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 93ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 350ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 485ms
     ✓ --gate and --log are required 30ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 374ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 979ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 562ms
     ✓ PASS is 0 failures with or without reports 425ms
     ✓ clears a previous attempt's reports before the gate runs 933ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 366ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 843ms
     ✓ a log under the outbox is named main-checkout relative in the record 729ms
     ✓ a log small enough is copied whole: not clamped, raw null 328ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 339ms
     ✓ --artifact needs --fid and --step 20ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 912ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 452ms
     ✓ numbers runs within the workflow's active run and per step 845ms
     ✓ tests run --file records the tested snapshot on its test-run row 476ms
     ✓ a FAIL test-run row records each failing case as file and name 411ms
     ✓ a PASS test-run row records no failed tests 795ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 645ms
     ✓ without --file no row is written and the output carries row null 299ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 29ms
     ✓ preserves the formal result when local evidence capture is unavailable 985ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 614ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 606ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 257ms
     ✓ the nothing-to-run row records the tested snapshot 266ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 259ms
     ✓ an empty selection whose raw log cannot be written records no PASS 244ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 960ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 783ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1316ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 932ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 759ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 126ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 654ms
     ✓ changed-since refuses a sha that names no commit 171ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 643ms
     ✓ a deleted file that no file mentions passes and the log says so 286ms
     ✓ a failed importer search runs the whole check 1168ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1002ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 129ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 845ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 693ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 515ms
     ✓ a failing required push gate leaves the failed marker 595ms
     ✓ uncommitted code blocks the receipt until it is committed 809ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 549ms
     ✓ only the required push gate records a receipt 563ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 725ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 29ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 29ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 25ms
     ✓ keeps each case's classname and file attribute 26ms
     ✓ no testcase elements -> empty 24ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 25ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (9)
     ✓ a red is the named test failing or erroring 23ms
     ✓ state: no report (misspelled path) 23ms
     ✓ state: load error named after the file 23ms
     ✓ state: zero tests 20ms
     ✓ state: the named test passed (code written first) 23ms
     ✓ state: the named test skipped (filter matched nothing) 25ms
     ✓ state: other tests only 24ms
     ✓ a name only matches whole trailing segments 28ms
     ✓ green needs every case of the named test to pass 30ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 29ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 25ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 26ms
     ✓ narrows to one group's tasks 24ms
     ✓ reads no task from old-format task lines 27ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 29ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 24ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 26ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 27ms
   ✓ lockBaselines and takeovers (5)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 24ms
     ✓ lockBaselines follows a takeover chain to the newest lines 26ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 26ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 27ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 29ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 37ms
   ✓ checkPlanText (7)
     ✓ sizes each group and task, and lists each problem with its line 33ms
     ✓ refuses a task that depends on itself 31ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 26ms
     ✓ reads a CRLF plan's Reuse Inventory 30ms
     ✓ flags adjacent unticked groups that fit in one group 32ms
     ✓ allows adjacent groups whose merged tasks or tests exceed caps 30ms
     ✓ ignores packing when an adjacent group has completed tasks 62ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 33ms
     ✓ the change-shape example in trackers.md parses 30ms
     ✓ change issue form example passes plan-check 38ms
     ✓ trackers.md change example shows every task field 28ms
     ✓ the shipped change form shows every plan cap with its settings default 25ms
     ✓ this repo's change form shows every plan cap with its settings default 26ms
     ✓ trackers.md shows each plan cap it names with its settings default 26ms
     ✓ README.md shows each plan cap it names with its settings default 28ms
     ✓ this repo's change form shows the caps this repo's package.json sets 35ms
   ✓ bkit tests plan-check (41)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 112ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 72ms
     ✓ states the caps the template and workflows doc name 33ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 53ms
     ✓ plan-check refuses a task without DONE WHEN 57ms
     ✓ plan-check refuses DEPENDS ON a later group 102ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 100ms
     ✓ plan-check matches a Markdown heading symbol 107ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 76ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 70ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 76ms
     ✓ plan-check skips existence on ticked tasks 63ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 110ms
     ✓ plan-check refuses an unmapped matrix row 71ms
     ✓ plan-check refuses a delete with no supersession row 101ms
     ✓ plan-check refuses a matrix row mapped to two tasks 93ms
     ✓ plan-check refuses rows left in the old column order under the template header 74ms
     ✓ plan-check refuses rows with an extra cell under the template header 67ms
     ✓ plan-check refuses a task no matrix row maps to 63ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 92ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 73ms
     ✓ plan-check refuses a matrix header with an extra leading # column 61ms
     ✓ plan-check refuses a matrix header with Task not last 60ms
     ✓ plan-check refuses synonym matrix column names 63ms
     ✓ plan-check refuses a matrix header with no closing pipe 55ms
     ✓ plan-check accepts the template matrix header in any letter case 57ms
     ✓ plan-check refuses a Task cell naming an undefined task 59ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 107ms
     ✓ plan-check refuses a group with 6 tasks 75ms
     ✓ plan-check refuses a group with 26 planned tests 109ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 59ms
     ✓ plan-check report lists groups, not a verdict 58ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 58ms
     ✓ plan-check follows bkit.workflows.tasks 92ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 100ms
     ✓ a missing plan file is a usage error 29ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 121ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 71ms
       ✓ refuses a missing or unfilled Ledger rows line 107ms
       ✓ passes when the plan parses and every key has a decision or deferral row 117ms
       ✓ leaves the Ledger rows line unchecked without the flag 79ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 31ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 29ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 29ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 27ms
     ✓ starts at the call when the name sits on its own line under an open paren 28ms
     ✓ is stack-agnostic: pytest 27ms
     ✓ is stack-agnostic: go 25ms
     ✓ is stack-agnostic: rspec 24ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 24ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 27ms
     ✓ falls back to a suite line when nothing else carries the name 32ms
     ✓ is null when the name is not in the file, or there is no file 25ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 26ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 25ms
       ✓ tells two templates apart by their literal text 24ms
       ✓ finds one block for every row of the table 24ms
       ✓ reads an object-row `$name` placeholder 24ms
       ✓ matches no name with a template that holds no literal text 26ms
       ✓ prefers a test that carries the name literally over a template that matches it 24ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 26ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 25ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 22ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 28ms
       ✓ counts neighbouring placeholders as one hole 22ms
       ✓ matches a template's literal pieces only in order 23ms
       ✓ is null when neither a line nor a template matches the name 21ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 94ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 86ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 92ms
         ✓ starts a backtick table at its opening line, and locks its rows 97ms
         ✓ is null when a shallower line comes before the line that opens the table 26ms
         ✓ finds no each-title in console.log 26ms
         ✓ finds no each-title in util.format 24ms
         ✓ finds no each-title in a trailing comment 26ms
         ✓ finds no each-title in a SQL `$1` string 24ms
         ✓ finds no each-title in it("costs $5") 22ms
         ✓ matches a broad each-title only when its table holds the hole's text 26ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 85ms
         ✓ is null for a table held in a variable 23ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 24ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 24ms
         ✓ takes `%#` and `%$` as digits, without the table check 28ms
         ✓ reads Jest's `%p` placeholder 25ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 92ms
   ✓ blockedTests (3)
     ✓ reads the file, name, reason and task from a TASK or Gap BLOCKED test line 27ms
     ✓ reads a name holding escaped backticks whole, with real backticks 25ms
     ✓ ignores a BLOCKED line that names no test 27ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 816ms
     ✓ a planned test that passes is a vacuous gap, exit 1 444ms
     ✓ a planned test absent from a loaded report is a missing gap 339ms
     ✓ a file that fails to load is a red of kind red-not-loaded 423ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 846ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 139ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 616ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 652ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 441ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 116ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 781ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 421ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 509ms
       ✓ a later unproven result never replaces a proven red of the same lines 88ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 914ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 481ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 441ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 470ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 727ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 431ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 558ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 433ms
       ✓ a resumed tests red skips a taken-over entry 968ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 628ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 742ms
     ✓ green: a passed-accepted test is already landed, not a gap 494ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 476ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 671ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 451ms
       ✓ green leaves a changed test the plan no longer names out of changed 552ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 554ms
       ✓ green lists a changed test when test-first is not enforced 127ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 391ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 486ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 112ms
     ✓ green refuses a plan with no task markers 102ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 452ms
     ✓ green: --group audits only that group's tasks 423ms
     ✓ green: --group naming a group with no tasks is refused 100ms
     ✓ green: a code fence never closed is the reason, not missing task markers 91ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 675ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 574ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 739ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 605ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 779ms
     ✓ green: lists each gap kind, with the runner output 522ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 773ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 264ms
       ✓ green clears an exception-only task from a human commit 197ms
   ❯ bkit tests run — status lock and compatibility publication (4)
     × retries status append lock when a competing holder releases between stat and read 462ms
     × refuses to append a test-run row unlocked when the status lock stays held past timeout 805ms
     × reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 426ms
     × publishes compatibility reports atomically without mixing or crashing on a concurrent clear 544ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests run — status lock and compatibility publication > retries status append lock when a competing holder releases between stat and read
Error: ENOENT: no such file or directory, open '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-zPosIE/docs/plans/202611/logs/1-x/status.jsonl.bkit-lock'
 ❯ Proxy.<anonymous> .bkit/core/engine/commands/workflow/tests.test.ts:5721:14
    5719|         fs.rmSync(lockPath, { force: true });
    5720|       }
    5721|       return realReadFileSync(...args);
       |              ^
    5722|     });
    5723|     syncBuiltinESMExports();
 ❯ withStatusAppendLock .bkit/core/engine/commands/workflow/tests.ts:315:49
 ❯ Object.run .bkit/core/engine/commands/workflow/tests.ts:3136:17
 ❯ runCommand .bkit/core/engine/commands/lib.ts:982:29
 ❯ run .bkit/core/engine/commands/workflow/tests.test.ts:108:22
 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:5779:25

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests run — status lock and compatibility publication > refuses to append a test-run row unlocked when the status lock stays held past timeout
AssertionError: expected '{"type":"workflow-started","workflow"…' to be '{"type":"workflow-started","workflow"…' // Object.is equality

- Expected
+ Received

- {"type":"workflow-started","workflow":"build","at":"2026-11-01T00:00:00Z"}
+ {"type":"workflow-started","workflow":"build","at":"2026-11-01T00:00:00Z"}
+ {"type":"test-run","workflow":"build","at":"2026-12-01T09:32:53Z","step":"build-group-gate-1","attempt":2,"run":1,"verdict":"PASS","exitCode":0,"failures":0,"scope":"pnpm bkit:gate:static-unit-integration","log":"logs/test.md","source":"local","tested":"c5a27fb8f987e31a9a173a682817773ff6b400e7","localEvidence":{"version":1,"id":"gen-1796117572374-86834-a8dba76db01b","manifest":"gate-evidence/gen-1796117572374-86834-a8dba76db01b/manifest.json","sha256":"a25629e31b116b9162e029798a86681c26208dce441cbe0d888085d5a504df9f"}}


 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:5821:49
    5819|     const outcome = await runUnderHeldLockTimeout(lockPath);
    5820|     expect(outcome.lockChecks).toBeGreaterThanOrEqual(2);
    5821|     expect(fs.readFileSync(statusFull, "utf8")).toBe(initialStatus);
       |                                                 ^
    5822|     expect(outcome.failedClosed).toBe(true);
    5823|     expect(fs.readFileSync(lockPath, "utf8")).toBe(holderBody);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests run — status lock and compatibility publication > reports its own execution logBytes even when a concurrent run replaces the shared compatibility log
AssertionError: expected 2040 to be 242 // Object.is equality

- Expected
+ Received

- 242
+ 2040

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:5915:33
    5913|       expect(expectedBytes).toBeGreaterThan(0);
    5914|       expect(expectedBytes).not.toBe(Buffer.byteLength(competingBody));
    5915|       expect(res.json.logBytes).toBe(expectedBytes);
       |                                 ^
    5916|     } finally {
    5917|       hook.restore();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests run — status lock and compatibility publication > publishes compatibility reports atomically without mixing or crashing on a concurrent clear
Error: ENOENT: no such file or directory, copyfile '/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796117573590-86834-431512c6bc51-tkoCWO/reports/tier/b.xml' -> '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-Mvm4hY/logs/test.md.reports/tier/b.xml'
 ❯ Object.run .bkit/core/engine/commands/workflow/tests.ts:3278:16
    3276|             const dest = path.join(compatReports, ...rep.rel.split("/"…
    3277|             fs.mkdirSync(path.dirname(dest), { recursive: true });
    3278|             fs.copyFileSync(path.join(execReports, ...rep.rel.split("/…
       |                ^
    3279|           }
    3280|
 ❯ runCommand .bkit/core/engine/commands/lib.ts:982:29
 ❯ run .bkit/core/engine/commands/workflow/tests.test.ts:108:22
 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:5936:25

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 268 passed (272)
   Start at  19:31:42
   Duration  71.47s (tests 99%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-GYDOCf/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-base.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 251ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-base.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (49 tests | 2 failed) 90178ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1326ms
     ✓ isolates two overlapping executed gates sharing requested output paths 2641ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1951ms
   ✓ unchanged failed-file diagnosis (25)
     ✓ retains the formal count when one report disappears or another report takes its place 2562ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 4350ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2017ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1073ms
     ✓ uses tested on a local formal row with no source discriminator 2570ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 5045ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 3687ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 4802ms
     ✓ diagnostic comparison runs each unchanged failed file once 1518ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1295ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 669ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1016ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1269ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2203ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1496ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 4336ms
     ✓ does not attribute a later report generation to the original suite 1906ms
     ✓ compares distinct classes in one file with one runner invocation 1941ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 4272ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1227ms
     ✓ keeps gate generations separate across resume and reused log retries 2599ms
     ✓ recognizes passing reports and custom logs by captured provenance 1788ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 4853ms
     ✓ rejects source edits and unsafe generated output claims 6431ms
     ✓ invalidates passing observations when source or capture changes during comparison 3318ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 587ms
     ✓ a failing file absent at the base commit is the branch's 318ms
     ✓ no JUnit report reads unknown 146ms
     ✓ an undeclared bkit:test:file reads unknown 267ms
     ✓ a failed base install reads unknown and removes the worktree 347ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 492ms
     ✓ copies the worktreeCopy entries into the base checkout 467ms
     ✓ no origin/dev ref reads unknown 177ms
     ✓ a base file run that writes no report reads unknown 648ms
     ✓ a missing required flag is a usage error 148ms
     ✓ a passing CI run at the exact base sha settles none without a local run 288ms
     ✓ a CI run that cannot settle the base falls back to the local run 2723ms
     ✓ a pull_request-event CI run at the base sha does not settle none 520ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 530ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 506ms
     ✓ the base test run does not inherit the hooks-off git config 474ms
     ✓ adopt follows the run's runtimeWorktrees 1024ms
     ✓ worktreeInstall off reads unknown 215ms
     ✓ preserves pinned plain base numbers and nested-report case order 2653ms
   ❯ group 2 output containment and removed diagnostic receipts (2)
     × refuses to overwrite symlink targets at log or artifact paths during tests run 489ms
     × keeps source verified after a prior checkout-relative diagnostic output is removed 2994ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > group 2 output containment and removed diagnostic receipts > refuses to overwrite symlink targets at log or artifact paths during tests run
AssertionError: expected 'symlink-gate-output\n' to be 'KEEP_EXTERNAL_LOG\n' // Object.is equality

- Expected
+ Received

- KEEP_EXTERNAL_LOG
+ symlink-gate-output


 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:2955:50
    2953|       log: "docs/plans/202611/logs/1-x/sym-gate.log",
    2954|     });
    2955|     expect(fs.readFileSync(externalLog, "utf8")).toBe("KEEP_EXTERNAL_L…
       |                                                  ^
    2956|     expect(symLogRejected).toBe(true);
    2957|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > group 2 output containment and removed diagnostic receipts > keeps source verified after a prior checkout-relative diagnostic output is removed
AssertionError: expected { verdict: 'unknown', …(7) } to match object { verdict: 'PASS', …(2) }
(5 matching properties omitted from actual)

- Expected
+ Received

  {
    "evidenceStatus": "complete",
-   "sourceStatus": "verified",
-   "verdict": "PASS",
+   "sourceStatus": "changed",
+   "verdict": "unknown",
  }

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:3089:42
    3087|     const afterRemoval = await runDiag(f.out);
    3088|     expect(afterRemoval.code, afterRemoval.err).toBe(0);
    3089|     expect(afterRemoval.json.diagnostic).toMatchObject({
       |                                          ^
    3090|       verdict: "PASS",
    3091|       sourceStatus: "verified",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 47 passed (49)
   Start at  19:32:56
   Duration  91.02s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-coaLar/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests-base.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-base.test.ts

Found 0 warnings and 0 errors.
Finished in 288ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests-base.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-base.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts (12 tests | 1 failed) 12541ms
   ✓ baseVerdict (6)
     ✓ all when every failing case also fails at base 3ms
     ✓ some with the base-red and branch counts 1ms
     ✓ none when each case passes, is absent, or its file is absent at base 0ms
     ✓ unknown with a reason when no case is base-red and one is undetermined 0ms
     ✓ some with an undetermined case names it in the reason 0ms
     ✓ unknown when a red gate has no failing case 0ms
   ✓ caseFile (3)
     ✓ resolves from file, then a classname path, then one matching tracked basename 0ms
     ✓ a classname matching two tracked basenames leaves the case undetermined 0ms
     ✓ an untracked or outside-repo file attribute leaves the case undetermined 0ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 7063ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3880ms
   ❯ diagnostic sameCase null classname contract (1)
     × does not match an original failure missing classname to a named rerun class 1590ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.test.ts > diagnostic sameCase null classname contract > does not match an original failure missing classname to a named rerun class
AssertionError: expected { verdict: 'PASS', …(7) } to match object { verdict: 'unknown', …(4) }
(7 matching properties omitted from actual)

- Expected
+ Received

  {
    "evidenceStatus": "complete",
    "files": [
      {
        "file": "tests/a.test.ts",
-       "verdict": "unknown",
+       "verdict": "PASS",
      },
    ],
    "formalFailures": 1,
    "originalCases": [
-     {
+     ObjectContaining {
        "classname": null,
        "file": "tests/a.test.ts",
        "name": "works",
      },
    ],
-   "verdict": "unknown",
+   "verdict": "PASS",
  }

 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts:627:24
    625|       '<testsuite><testcase file="tests/a.test.ts" classname="OtherSui…
    626|     );
    627|     expect(namedRerun).toMatchObject({
       |                        ^
    628|       verdict: "unknown",
    629|       evidenceStatus: "complete",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  19:34:29
   Duration  13.01s (tests 97%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-keuZQz/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
