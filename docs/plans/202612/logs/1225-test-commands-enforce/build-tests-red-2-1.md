Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1225-test-commands-enforce-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/tests.test.ts` "bkit tests red / green red exits 81 on a load give-up, runs no lint or test file and writes no red row" | red | failure: expected +0 to be 81 // Object.is equality |
| 6 | `.bkit/core/engine/commands/workflow/tests.test.ts` "bkit tests red / green green exits 81 on a load give-up and writes no audit row" | red | failure: expected 1 to be 81 // Object.is equality |
| 6 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0" | red | failure: expected true to be false // Object.is equality |
| 6 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason" | red | failure: expected true to be false // Object.is equality |
| 7 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-local-gate-audit (#437) every tests red and tests green call site routes exit 81 to a re-run of its block" | red | failure: .bkit/core/workflows/bkit-build.md: "{BKIT}" tests red --file="{STATUS}" --workflow=build --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-red-{GROUP}-{RED_ATTEMPT}.md" --writer-log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md": expected undefined to be defined |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

Found 0 warnings and 0 errors.
Finished in 517ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (283 tests | 2 failed) 73085ms
   ✓ closed workflow runs do not supply a slop base to the full gate 574ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 523ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2592ms
   ✓ run-start slop defaults reject mutable refs even when they name an ancestor 59ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1050ms
   ✓ helper fallback accounting (4)
     ✓ helper budget excludes only the same continuously verified waiter 25ms
     ✓ helper budget charges held places running work and unknown observations 24ms
     ✓ helper budget does not bridge repeated invocations or reused process identities 24ms
     ✓ helper budget rejects mismatched snapshots and invalid clock continuity 27ms
   ✓ helper progress charges an unknown holder matching its verified waiter 50ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 127ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 443ms
     ✓ expires a persisted helper when the Darwin boot session changes 405ms
     ✓ expires conservatively for unreadable Darwin identity null 335ms
     ✓ expires conservatively for unreadable Darwin identity "" 337ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 343ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 51ms
     ✓ records the selected run's failed job count 78ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 78ms
     ✓ runs local gates only after current-generation remediation or soak 1387ms
     ✓ rejects CI rounds without active matching debug selection 202ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 47ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 80ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 88ms
     ✓ no package.json, no scripts, or unparseable -> null 156ms
     ✓ debug's live-first chain stops at the deepest declared tier 95ms
     ✓ with no e2e gate, debug runs the integration gate build runs 82ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 287ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 361ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 49ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 312ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 317ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 335ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 298ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 247ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 266ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 104ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 181ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 217ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 474ms
     ✓ --gate and --log are required 36ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 338ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 315ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 264ms
     ✓ PASS is 0 failures with or without reports 468ms
     ✓ clears a previous attempt's reports before the gate runs 363ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 281ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 521ms
     ✓ a log under the outbox is named main-checkout relative in the record 417ms
     ✓ a log small enough is copied whole: not clamped, raw null 228ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 194ms
     ✓ --artifact needs --fid and --step 22ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 692ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 252ms
     ✓ numbers runs within the workflow's active run and per step 706ms
     ✓ tests run --file records the tested snapshot on its test-run row 290ms
     ✓ a FAIL test-run row records each failing case as file and name 290ms
     ✓ a PASS test-run row records no failed tests 672ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 259ms
     ✓ without --file no row is written and the output carries row null 165ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 32ms
     ✓ preserves the formal result when local evidence capture is unavailable 809ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 395ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 872ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 549ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 452ms
     ✓ the nothing-to-run row records the tested snapshot 499ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 458ms
     ✓ an empty selection whose raw log cannot be written records no PASS 416ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1297ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1062ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1619ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1159ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 743ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 201ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 933ms
     ✓ changed-since refuses a sha that names no commit 293ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 813ms
     ✓ a deleted file that no file mentions passes and the log says so 545ms
     ✓ a failed importer search runs the whole check 529ms
     ✓ --changed-since=feature-base starts at the feature's start commit 465ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 123ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 364ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 613ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 289ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 299ms
     ✓ a failing required push gate leaves the failed marker 259ms
     ✓ uncommitted code blocks the receipt until it is committed 466ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 304ms
     ✓ only the required push gate records a receipt 434ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 573ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 50ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 36ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 50ms
     ✓ keeps each case's classname and file attribute 38ms
     ✓ no testcase elements -> empty 26ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 31ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (9)
     ✓ a red is the named test failing or erroring 31ms
     ✓ state: no report (misspelled path) 61ms
     ✓ state: load error named after the file 57ms
     ✓ state: zero tests 27ms
     ✓ state: the named test passed (code written first) 27ms
     ✓ state: the named test skipped (filter matched nothing) 50ms
     ✓ state: other tests only 53ms
     ✓ a name only matches whole trailing segments 40ms
     ✓ green needs every case of the named test to pass 33ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 50ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 50ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 40ms
     ✓ narrows to one group's tasks 39ms
     ✓ reads no task from old-format task lines 35ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 68ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 44ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 43ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 29ms
   ✓ lockBaselines and takeovers (6)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 52ms
     ✓ lockBaselines reads a changedTests value that is not a list as no recorded change 64ms
     ✓ lockBaselines follows a takeover chain to the newest lines 46ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 33ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 29ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 59ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 64ms
   ✓ checkPlanText (7)
     ✓ sizes each group and task, and lists each problem with its line 42ms
     ✓ refuses a task that depends on itself 29ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 66ms
     ✓ reads a CRLF plan's Reuse Inventory 67ms
     ✓ flags adjacent unticked groups that fit in one group 41ms
     ✓ allows adjacent groups whose merged tasks or tests exceed caps 30ms
     ✓ ignores packing when an adjacent group has completed tasks 73ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 51ms
     ✓ the change-shape example in trackers.md parses 34ms
     ✓ change issue form example passes plan-check 42ms
     ✓ trackers.md change example shows every task field 61ms
     ✓ the shipped task form shows every plan cap with its settings default 56ms
     ✓ this repo's task form shows every plan cap with its settings default 39ms
     ✓ trackers.md shows each plan cap it names with its settings default 30ms
     ✓ README.md shows each plan cap it names with its settings default 43ms
     ✓ this repo's task form shows the caps this repo's package.json sets 43ms
   ✓ bkit tests plan-check (41)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 136ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 140ms
     ✓ states the caps the template and workflows doc name 42ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 78ms
     ✓ plan-check refuses a task without DONE WHEN 84ms
     ✓ plan-check refuses DEPENDS ON a later group 190ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 178ms
     ✓ plan-check matches a Markdown heading symbol 190ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 112ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 84ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 147ms
     ✓ plan-check skips existence on ticked tasks 74ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 157ms
     ✓ plan-check refuses an unmapped matrix row 116ms
     ✓ plan-check refuses a delete with no supersession row 200ms
     ✓ plan-check refuses a matrix row mapped to two tasks 84ms
     ✓ plan-check refuses rows left in the old column order under the template header 138ms
     ✓ plan-check refuses rows with an extra cell under the template header 75ms
     ✓ plan-check refuses a task no matrix row maps to 123ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 153ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 99ms
     ✓ plan-check refuses a matrix header with an extra leading # column 133ms
     ✓ plan-check refuses a matrix header with Task not last 110ms
     ✓ plan-check refuses synonym matrix column names 103ms
     ✓ plan-check refuses a matrix header with no closing pipe 95ms
     ✓ plan-check accepts the template matrix header in any letter case 113ms
     ✓ plan-check refuses a Task cell naming an undefined task 98ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 124ms
     ✓ plan-check refuses a group with 6 tasks 156ms
     ✓ plan-check refuses a group with 26 planned tests 95ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 107ms
     ✓ plan-check report lists groups, not a verdict 89ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 119ms
     ✓ plan-check follows bkit.workflows.tasks 179ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 167ms
     ✓ a missing plan file is a usage error 29ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 257ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 128ms
       ✓ refuses a missing or unfilled Ledger rows line 194ms
       ✓ passes when the plan parses and every key has a decision or deferral row 209ms
       ✓ leaves the Ledger rows line unchecked without the flag 141ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 29ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 29ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 53ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 59ms
     ✓ starts at the call when the name sits on its own line under an open paren 46ms
     ✓ is stack-agnostic: pytest 34ms
     ✓ is stack-agnostic: go 51ms
     ✓ is stack-agnostic: rspec 44ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 48ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 27ms
     ✓ falls back to a suite line when nothing else carries the name 30ms
     ✓ is null when the name is not in the file, or there is no file 64ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 40ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 29ms
       ✓ tells two templates apart by their literal text 28ms
       ✓ finds one block for every row of the table 34ms
       ✓ reads an object-row `$name` placeholder 90ms
       ✓ matches no name with a template that holds no literal text 33ms
       ✓ prefers a test that carries the name literally over a template that matches it 50ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 65ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 44ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 30ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 43ms
       ✓ counts neighbouring placeholders as one hole 82ms
       ✓ matches a template's literal pieces only in order 43ms
       ✓ is null when neither a line nor a template matches the name 47ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 210ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 168ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 151ms
         ✓ starts a backtick table at its opening line, and locks its rows 156ms
         ✓ is null when a shallower line comes before the line that opens the table 40ms
         ✓ finds no each-title in console.log 36ms
         ✓ finds no each-title in util.format 52ms
         ✓ finds no each-title in a trailing comment 46ms
         ✓ finds no each-title in a SQL `$1` string 32ms
         ✓ finds no each-title in it("costs $5") 36ms
         ✓ matches a broad each-title only when its table holds the hole's text 39ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 142ms
         ✓ is null for a table held in a variable 52ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 78ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 37ms
         ✓ takes `%#` and `%$` as digits, without the table check 30ms
         ✓ reads Jest's `%p` placeholder 28ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 239ms
   ❯ bkit tests red / green (54)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 471ms
     ✓ a planned test that passes is a vacuous gap, exit 1 300ms
     ✓ a planned test absent from a loaded report is a missing gap 357ms
     ✓ a file that fails to load is a red of kind red-not-loaded 524ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 495ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 246ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 769ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 495ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 412ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 241ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 897ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 629ms
       ✓ a later unproven result never replaces a proven red of the same lines 123ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 924ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 660ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1344ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 655ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 504ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 800ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 544ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 709ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 373ms
       ✓ a resumed tests red skips a taken-over entry 578ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 553ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 727ms
     ✓ green: a passed-accepted test is already landed, not a gap 320ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 328ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 116ms
     ✓ green refuses a plan with no task markers 98ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 313ms
     ✓ green: --group audits only that group's tasks 248ms
     ✓ green: --group naming a group with no tasks is refused 106ms
     ✓ green: a code fence never closed is the reason, not missing task markers 85ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 355ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 437ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 421ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 420ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 328ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 282ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 447ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 309ms
     ✓ green: lists each gap kind, with the runner output 295ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 575ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 235ms
       ✓ green clears an exception-only task from a human commit 179ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 331ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 315ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 242ms
     ✓ refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row 94ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 110ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 102ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 217ms
     × bkit tests red / green red exits 81 on a load give-up, runs no lint or test file and writes no red row 291ms
     × bkit tests red / green green exits 81 on a load give-up and writes no audit row 339ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 302ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 248ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 420ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 511ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1402ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 462ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests red / green > bkit tests red / green red exits 81 on a load give-up, runs no lint or test file and writes no red row
AssertionError: expected +0 to be 81 // Object.is equality

- Expected
+ Received

- 81
+ 0

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:6566:20
    6564|
    6565|     const r = await red();
    6566|     expect(r.code).toBe(81);
       |                    ^
    6567|     expect(fs.existsSync(argsLog)).toBe(false);
    6568|     expect(fs.existsSync(path.join(cwd, STATUS))).toBe(false);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests red / green > bkit tests red / green green exits 81 on a load give-up and writes no audit row
AssertionError: expected 1 to be 81 // Object.is equality

- Expected
+ Received

- 81
+ 1

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:6594:20
    6592|
    6593|     const r = await green();
    6594|     expect(r.code).toBe(81);
       |                    ^
    6595|     expect(fs.existsSync(argsLog)).toBe(false);
    6596|     expect(fs.existsSync(path.join(cwd, "logs/green.md"))).toBe(false);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 281 passed (283)
   Start at  10:14:28
   Duration  73.76s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-LDHfjT/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests-base.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-base.test.ts

Found 0 warnings and 0 errors.
Finished in 270ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests-base.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-base.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce

 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts (15 tests | 2 failed) 18573ms
   ✓ baseVerdict (6)
     ✓ all when every failing case also fails at base 3ms
     ✓ some with the base-red and branch counts 0ms
     ✓ none when each case passes, is absent, or its file is absent at base 0ms
     ✓ unknown with a reason when no case is base-red and one is undetermined 1ms
     ✓ some with an undetermined case names it in the reason 0ms
     ✓ unknown when a red gate has no failing case 0ms
   ✓ caseFile (3)
     ✓ resolves from file, then a classname path, then one matching tracked basename 1ms
     ✓ a classname matching two tracked basenames leaves the case undetermined 0ms
     ✓ an untracked or outside-repo file attribute leaves the case undetermined 1ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 10123ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3838ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2057ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 844ms
   ❯ tests base — load limit (2)
     × tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 992ms
     × tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 710ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.test.ts > tests base — load limit > tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts:876:39
    874|     ]);
    875|     expect(res.code).toBe(0);
    876|     expect(fs.existsSync(markerFile)).toBe(false);
       |                                       ^
    877|     expect(res.json).toMatchObject({
    878|       diagnostic: {

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.test.ts > tests base — load limit > tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts:895:39
    893|     const res = await invoke(["base", `--log=${log}`, `--file=${status…
    894|     expect(res.code).toBe(0);
    895|     expect(fs.existsSync(markerFile)).toBe(false);
       |                                       ^
    896|     expect(res.json).toMatchObject({
    897|       verdict: "unknown",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 13 passed (15)
   Start at  10:15:45
   Duration  19.82s (tests 95%, import 2%, transform 2%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-r0NaTb/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/local-gate-audit.test.ts

Found 0 warnings and 0 errors.
Finished in 192ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/local-gate-audit.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce

 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (53 tests | 1 failed | 3 skipped) 98ms
   ❯ bkit-local-gate-audit (#437) (41)
     ✓ configured helper fallback consumes exact wait accounting and preserves unverified expiry 7ms
     ✓ build helpers complete required checks before finalizing and stop after verdict 2ms
     ✓ no-fix remediation returns to workflow-owned gates and diagnostic passes retain red routing 4ms
     ✓ a build close push retry does not repeat workflow close or lose its outputs 2ms
     ✓ every prompt that runs bkit tests changed routes exit 81 to a re-run of the command 2ms
     ✓ no toolchain command is inlined at a call site (2)
       ✓ `pnpm turbo` appears nowhere unexempted — names a task runner instead of a bkit:gate* script 9ms
       ✓ `--filter='...[origin/dev]'` appears nowhere unexempted — turbo affected-selector inlined at a call site 8ms
     ✓ every call site dispatches through a named gate (9)
       ✓ .bkit/templates/.husky/pre-commit runs `pnpm bkit:gate:format` 0ms
       ✓ .bkit/templates/.husky/pre-push runs `bkit ci push-gate --gate=bkit:gate:static-unit` 0ms
       ✓ .bkit/templates/.husky/pre-push runs `bkit ci push-gate --gate=bkit:gate:static` 1ms
       ✓ .bkit/templates/.husky/pre-push runs `bkit ci push-gate --gate=bkit:gate:min` 0ms
       ✓ .bkit/core/prompts/bkit-build-plan-tasks.md runs `--fallback=bkit:gate:static`` 0ms
       ✓ .bkit/core/prompts/bkit-build-plan-gaps-remediate.md runs `--fallback=bkit:gate:static-unit`` 0ms
       ✓ .bkit/core/prompts/bkit-debug-failure-remediate.md runs `--fallback=bkit:gate:static-unit`` 0ms
       ✓ .bkit/core/prompts/bkit-debug-failure-soak.md runs `--fallback=bkit:gate:static-unit`` 0ms
       ✓ .bkit/core/prompts/bkit-ship-conflict-resolve.md runs `pnpm bkit:gate:install-static-unit-build` 0ms
     ✓ every gate a call site names is one install actually seeds 1ms
     ✓ workflows run the local gate only through `bkit tests run` 2ms
     ✓ every tests run call site routes exit 81 to a re-run of its block 11ms
     × bkit-local-gate-audit (#437) every tests red and tests green call site routes exit 81 to a re-run of its block 12ms
     ✓ every branches push call site routes exit 81 to a re-run of its block 10ms
     ✓ a tests run command a workflow hands a subagent in Context is re-run on exit 81 by that subagent's prompt 7ms
     ✓ every `tests run` call site of a workflow is probed 1ms
     ✓ bkit-build.md build-run-tests runs the deepest declared gate (through integration) (4)
       ✓ passes every candidate, in descending depth, at each of its 1 call site(s) 0ms
       ↓ routes the engine's gate list where a block passes {GATE_FLAGS}
       ✓ falls back to a gate install actually seeds, so the chain terminates 0ms
       ✓ never swallows a could-not-run exit, so an undeclared gate fails loud 0ms
     ✓ bkit-build.md build-group-gate- runs the deepest declared gate (through unit) (4)
       ✓ passes every candidate, in descending depth, at each of its 1 call site(s) 0ms
       ↓ routes the engine's gate list where a block passes {GATE_FLAGS}
       ✓ falls back to a gate install actually seeds, so the chain terminates 0ms
       ✓ never swallows a could-not-run exit, so an undeclared gate fails loud 0ms
     ✓ bkit-build.md build-holistic-gate  runs the deepest declared gate (through unit) (4)
       ✓ passes every candidate, in descending depth, at each of its 1 call site(s) 0ms
       ↓ routes the engine's gate list where a block passes {GATE_FLAGS}
       ✓ falls back to a gate install actually seeds, so the chain terminates 0ms
       ✓ never swallows a could-not-run exit, so an undeclared gate fails loud 0ms
     ✓ bkit-debug.md tests run runs the deepest declared gate (through live) (4)
       ✓ passes every candidate, in descending depth, at each of its 1 call site(s) 0ms
       ✓ routes the engine's gate list where a block passes {GATE_FLAGS} 1ms
       ✓ falls back to a gate install actually seeds, so the chain terminates 0ms
       ✓ never swallows a could-not-run exit, so an undeclared gate fails loud 0ms
     ✓ only debug reaches the live tier, and only its deepest gate carries the `live` word 0ms
     ✓ the seeded gates chain only scripts that exist here or are themselves gates 1ms
   ✓ diff and test base (1)
     ✓ build workflow names origin/dev only on the migration scan 1ms
   ✓ holistic gate scope (5)
     ✓ Step 10 runs the holistic gate from the newest passing holistic run on every round 1ms
     ✓ the Holistic gate command writes a build-holistic-gate fix row from the same passing runs 1ms
     ✓ holistic verify runs no tests and takes no Test base 1ms
     ✓ holistic remediate runs the Holistic gate command until it exits 0 1ms
     ✓ the holistic remediate gate re-runs on exit 81 0ms
   ✓ group gate scope (5)
     ✓ group gate runs the changed-files scope from GROUP_BASE 1ms
     ✓ the remediate group gate runs the changed-files scope from GROUP_BASE 1ms
     ✓ Step 8's group gate tests from the newest passing run of the gate or its fix run 1ms
     ✓ the remediate Group gate command writes a build-group-gate fix row from the same passing runs 1ms
     ✓ both group-gate sites re-derive GROUP_BASE before the changed-since gate 2ms
   ✓ debug soak gate scope (1)
     ✓ soak runs the changed-files gate 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > bkit-local-gate-audit (#437) > bkit-local-gate-audit (#437) every tests red and tests green call site routes exit 81 to a re-run of its block
AssertionError: .bkit/core/workflows/bkit-build.md: "{BKIT}" tests red --file="{STATUS}" --workflow=build --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-red-{GROUP}-{RED_ATTEMPT}.md" --writer-log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md": expected undefined to be defined
 ❯ expectExit81Route .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:97:22
     95| function expectExit81Route(route: string, site: string): void {
     96|   const wait = route.split("\n").find((line) => /exit\s+`?81\b/i.test(…
     97|   expect(wait, site).toBeDefined();
       |                      ^
     98|   expect(wait, site).toMatch(/end (?:the )?turn/i);
     99|   expect(wait, site).toMatch(/re-run (?:this |the )?block/i);
 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:423:7

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 49 passed | 3 skipped (53)
   Start at  10:16:06
   Duration  431ms (tests 42%, import 22%, transform 18%, setup 17%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-c9Vy3B/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
