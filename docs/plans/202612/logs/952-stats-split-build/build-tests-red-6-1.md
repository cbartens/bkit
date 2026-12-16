Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202612/952-stats-split-build-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 22 | `.bkit/core/engine/commands/workflow/tests.test.ts` "tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal" | red | failure: expected [ { step: 'tests-red', …(4) }, …(5) ] to deeply equal [ { step: 'tests-red', …(4) }, …(5) ] |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

Found 0 warnings and 0 errors.
Finished in 310ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (282 tests | 1 failed) 50400ms
   ✓ closed workflow runs do not supply a slop base to the full gate 577ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 559ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2350ms
   ✓ run-start slop defaults reject mutable refs even when they name an ancestor 50ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 950ms
   ✓ helper fallback accounting (4)
     ✓ helper budget excludes only the same continuously verified waiter 24ms
     ✓ helper budget charges held places running work and unknown observations 23ms
     ✓ helper budget does not bridge repeated invocations or reused process identities 25ms
     ✓ helper budget rejects mismatched snapshots and invalid clock continuity 24ms
   ✓ helper progress charges an unknown holder matching its verified waiter 46ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 126ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 192ms
     ✓ expires a persisted helper when the Darwin boot session changes 185ms
     ✓ expires conservatively for unreadable Darwin identity null 181ms
     ✓ expires conservatively for unreadable Darwin identity "" 193ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 179ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 35ms
     ✓ records the selected run's failed job count 36ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 37ms
     ✓ runs local gates only after current-generation remediation or soak 745ms
     ✓ rejects CI rounds without active matching debug selection 75ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 21ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 41ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 43ms
     ✓ no package.json, no scripts, or unparseable -> null 91ms
     ✓ debug's live-first chain stops at the deepest declared tier 46ms
     ✓ with no e2e gate, debug runs the integration gate build runs 43ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 173ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 175ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 25ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 177ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 181ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 179ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 176ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 170ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 149ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 53ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 79ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 144ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 308ms
     ✓ --gate and --log are required 23ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 234ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 167ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 176ms
     ✓ PASS is 0 failures with or without reports 323ms
     ✓ clears a previous attempt's reports before the gate runs 170ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 174ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 271ms
     ✓ a log under the outbox is named main-checkout relative in the record 270ms
     ✓ a log small enough is copied whole: not clamped, raw null 246ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 209ms
     ✓ --artifact needs --fid and --step 25ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 646ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 250ms
     ✓ numbers runs within the workflow's active run and per step 650ms
     ✓ tests run --file records the tested snapshot on its test-run row 291ms
     ✓ a FAIL test-run row records each failing case as file and name 329ms
     ✓ a PASS test-run row records no failed tests 671ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 267ms
     ✓ without --file no row is written and the output carries row null 177ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 34ms
     ✓ preserves the formal result when local evidence capture is unavailable 770ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 379ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 809ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 304ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 203ms
     ✓ the nothing-to-run row records the tested snapshot 225ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 207ms
     ✓ an empty selection whose raw log cannot be written records no PASS 223ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 694ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 571ms
     ✓ --since-pass-of skips failing runs and steps it does not name 848ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 620ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 395ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 110ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 417ms
     ✓ changed-since refuses a sha that names no commit 154ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 414ms
     ✓ a deleted file that no file mentions passes and the log says so 305ms
     ✓ a failed importer search runs the whole check 445ms
     ✓ --changed-since=feature-base starts at the feature's start commit 494ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 131ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 342ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 633ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 295ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 316ms
     ✓ a failing required push gate leaves the failed marker 265ms
     ✓ uncommitted code blocks the receipt until it is committed 480ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 323ms
     ✓ only the required push gate records a receipt 441ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 491ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 24ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 23ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 24ms
     ✓ keeps each case's classname and file attribute 27ms
     ✓ no testcase elements -> empty 24ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 28ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (9)
     ✓ a red is the named test failing or erroring 23ms
     ✓ state: no report (misspelled path) 25ms
     ✓ state: load error named after the file 28ms
     ✓ state: zero tests 26ms
     ✓ state: the named test passed (code written first) 23ms
     ✓ state: the named test skipped (filter matched nothing) 26ms
     ✓ state: other tests only 27ms
     ✓ a name only matches whole trailing segments 24ms
     ✓ green needs every case of the named test to pass 21ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 25ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 24ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 23ms
     ✓ narrows to one group's tasks 23ms
     ✓ reads no task from old-format task lines 24ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 23ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 23ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 22ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 25ms
   ✓ lockBaselines and takeovers (6)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 32ms
     ✓ lockBaselines reads a changedTests value that is not a list as no recorded change 24ms
     ✓ lockBaselines follows a takeover chain to the newest lines 24ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 25ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 24ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 27ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 23ms
   ✓ checkPlanText (7)
     ✓ sizes each group and task, and lists each problem with its line 24ms
     ✓ refuses a task that depends on itself 29ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 25ms
     ✓ reads a CRLF plan's Reuse Inventory 24ms
     ✓ flags adjacent unticked groups that fit in one group 24ms
     ✓ allows adjacent groups whose merged tasks or tests exceed caps 26ms
     ✓ ignores packing when an adjacent group has completed tasks 23ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 25ms
     ✓ the change-shape example in trackers.md parses 24ms
     ✓ change issue form example passes plan-check 35ms
     ✓ trackers.md change example shows every task field 26ms
     ✓ the shipped task form shows every plan cap with its settings default 23ms
     ✓ this repo's task form shows every plan cap with its settings default 22ms
     ✓ trackers.md shows each plan cap it names with its settings default 24ms
     ✓ README.md shows each plan cap it names with its settings default 26ms
     ✓ this repo's task form shows the caps this repo's package.json sets 23ms
   ✓ bkit tests plan-check (41)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 98ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 48ms
     ✓ states the caps the template and workflows doc name 22ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 39ms
     ✓ plan-check refuses a task without DONE WHEN 52ms
     ✓ plan-check refuses DEPENDS ON a later group 80ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 77ms
     ✓ plan-check matches a Markdown heading symbol 77ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 49ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 57ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 55ms
     ✓ plan-check skips existence on ticked tasks 50ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 73ms
     ✓ plan-check refuses an unmapped matrix row 51ms
     ✓ plan-check refuses a delete with no supersession row 77ms
     ✓ plan-check refuses a matrix row mapped to two tasks 50ms
     ✓ plan-check refuses rows left in the old column order under the template header 49ms
     ✓ plan-check refuses rows with an extra cell under the template header 55ms
     ✓ plan-check refuses a task no matrix row maps to 47ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 71ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 48ms
     ✓ plan-check refuses a matrix header with an extra leading # column 48ms
     ✓ plan-check refuses a matrix header with Task not last 45ms
     ✓ plan-check refuses synonym matrix column names 46ms
     ✓ plan-check refuses a matrix header with no closing pipe 54ms
     ✓ plan-check accepts the template matrix header in any letter case 51ms
     ✓ plan-check refuses a Task cell naming an undefined task 47ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 81ms
     ✓ plan-check refuses a group with 6 tasks 51ms
     ✓ plan-check refuses a group with 26 planned tests 48ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 52ms
     ✓ plan-check report lists groups, not a verdict 52ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 47ms
     ✓ plan-check follows bkit.workflows.tasks 73ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 74ms
     ✓ a missing plan file is a usage error 21ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 96ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 60ms
       ✓ refuses a missing or unfilled Ledger rows line 94ms
       ✓ passes when the plan parses and every key has a decision or deferral row 120ms
       ✓ leaves the Ledger rows line unchecked without the flag 63ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 24ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 34ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 26ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 27ms
     ✓ starts at the call when the name sits on its own line under an open paren 32ms
     ✓ is stack-agnostic: pytest 31ms
     ✓ is stack-agnostic: go 30ms
     ✓ is stack-agnostic: rspec 27ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 27ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 27ms
     ✓ falls back to a suite line when nothing else carries the name 26ms
     ✓ is null when the name is not in the file, or there is no file 24ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 25ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 23ms
       ✓ tells two templates apart by their literal text 25ms
       ✓ finds one block for every row of the table 26ms
       ✓ reads an object-row `$name` placeholder 33ms
       ✓ matches no name with a template that holds no literal text 26ms
       ✓ prefers a test that carries the name literally over a template that matches it 24ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 25ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 25ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 25ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 32ms
       ✓ counts neighbouring placeholders as one hole 26ms
       ✓ matches a template's literal pieces only in order 28ms
       ✓ is null when neither a line nor a template matches the name 28ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 137ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 102ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 115ms
         ✓ starts a backtick table at its opening line, and locks its rows 99ms
         ✓ is null when a shallower line comes before the line that opens the table 26ms
         ✓ finds no each-title in console.log 25ms
         ✓ finds no each-title in util.format 22ms
         ✓ finds no each-title in a trailing comment 23ms
         ✓ finds no each-title in a SQL `$1` string 26ms
         ✓ finds no each-title in it("costs $5") 25ms
         ✓ matches a broad each-title only when its table holds the hole's text 25ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 89ms
         ✓ is null for a table held in a variable 25ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 24ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 24ms
         ✓ takes `%#` and `%$` as digits, without the table check 25ms
         ✓ reads Jest's `%p` placeholder 29ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 128ms
   ❯ bkit tests red / green (53)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 297ms
     ✓ a planned test that passes is a vacuous gap, exit 1 224ms
     ✓ a planned test absent from a loaded report is a missing gap 202ms
     ✓ a file that fails to load is a red of kind red-not-loaded 310ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 345ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 160ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 477ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 218ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 204ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 98ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 561ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 320ms
       ✓ a later unproven result never replaces a proven red of the same lines 93ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 503ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 367ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 749ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 314ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 319ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 430ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 280ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 377ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 191ms
       ✓ a resumed tests red skips a taken-over entry 297ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 375ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 521ms
     ✓ green: a passed-accepted test is already landed, not a gap 272ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 280ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 95ms
     ✓ green refuses a plan with no task markers 81ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 273ms
     ✓ green: --group audits only that group's tasks 233ms
     ✓ green: --group naming a group with no tasks is refused 87ms
     ✓ green: a code fence never closed is the reason, not missing task markers 86ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 330ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 398ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 390ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 418ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 388ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 298ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 436ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 305ms
     ✓ green: lists each gap kind, with the runner output 296ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 541ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 241ms
       ✓ green clears an exception-only task from a human commit 191ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 324ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 302ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 227ms
     ✓ refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row 95ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 109ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 104ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 205ms
     × tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 966ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 257ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 236ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 276ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 297ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 791ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 254ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests red / green > tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal
AssertionError: expected [ { step: 'tests-red', …(4) }, …(5) ] to deeply equal [ { step: 'tests-red', …(4) }, …(5) ]

- Expected
+ Received

  [
    {
-     "lockWaitMs": 3200,
+     "lockWaitMs": 0,
      "outcome": "gave-up",
      "slots": 2,
      "step": "tests-red",
-     "testMs": 0,
+     "testMs": 309,
    },
    {
      "lockWaitMs": 0,
      "outcome": "refused",
      "slots": null,
      "step": "tests-red",
-     "testMs": 0,
+     "testMs": 85,
    },
    {
-     "lockWaitMs": 1400,
+     "lockWaitMs": 0,
      "outcome": "acquired",
      "slots": 2,
      "step": "tests-red",
-     "testMs": 250,
+     "testMs": 58,
    },
    {
-     "lockWaitMs": 2700,
+     "lockWaitMs": 0,
      "outcome": "gave-up",
      "slots": 2,
      "step": "tests-green",
-     "testMs": 0,
+     "testMs": 93,
    },
    {
      "lockWaitMs": 0,
      "outcome": "refused",
      "slots": null,
      "step": "tests-green",
-     "testMs": 0,
+     "testMs": 87,
    },
    {
-     "lockWaitMs": 900,
+     "lockWaitMs": 0,
      "outcome": "acquired",
      "slots": 2,
      "step": "tests-green",
-     "testMs": 180,
+     "testMs": 56,
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:6630:19
    6628|       slots: s.slots,
    6629|     }));
    6630|     expect(spans).toEqual([
       |                   ^
    6631|       { step: "tests-red", outcome: "gave-up", lockWaitMs: 3200, testM…
    6632|       { step: "tests-red", outcome: "refused", lockWaitMs: 0, testMs: …

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 281 passed (282)
   Start at  07:17:31
   Duration  51.08s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Ccp7rq/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
