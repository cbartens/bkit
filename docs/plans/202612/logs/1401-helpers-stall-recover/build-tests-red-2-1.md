Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1401-helpers-stall-recover-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/tests.test.ts` "progress counts new report lines but not the run journal" | taken-over | taken over from TASK 2 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1401-helpers-stall-recover
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1401-helpers-stall-recover
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1401-helpers-stall-recover

 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (340 tests) 329735ms
   ✓ closed workflow runs do not supply a slop base to the full gate 6231ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 4969ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 18252ms
   ✓ run-start slop defaults reject mutable refs even when they name an ancestor 402ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 5465ms
   ✓ helper timer follows activity (4)
     ✓ progress extends the timer while the helper is active 3328ms
     ✓ progress counts new report lines but not the run journal 1494ms
     ✓ a running test restores the helper budget 1477ms
     ✓ a helper snapshot of schema 1 expires 935ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 643ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 1328ms
     ✓ expires a persisted helper when the Darwin boot session changes 843ms
     ✓ expires conservatively for unreadable Darwin identity null 881ms
     ✓ expires conservatively for unreadable Darwin identity "" 852ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 759ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 2874ms
     ✓ rejects CI rounds without active matching debug selection 419ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 1684ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 995ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 936ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 902ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 1130ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 1089ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 884ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 778ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 493ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 947ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 1922ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 871ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 1121ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 913ms
     ✓ PASS is 0 failures with or without reports 2356ms
     ✓ clears a previous attempt's reports before the gate runs 1008ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 1068ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 1093ms
     ✓ a log under the outbox is named main-checkout relative in the record 1372ms
     ✓ a log small enough is copied whole: not clamped, raw null 859ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 878ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 2411ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 944ms
     ✓ numbers runs within the workflow's active run and per step 2923ms
     ✓ tests run --file records the tested snapshot on its test-run row 1850ms
     ✓ a FAIL test-run row records each failing case as file and name 966ms
     ✓ a PASS test-run row records no failed tests 2324ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 978ms
     ✓ without --file no row is written and the output carries row null 1135ms
     ✓ preserves the formal result when local evidence capture is unavailable 3497ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 1657ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 3829ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 1558ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 1189ms
     ✓ the nothing-to-run row records the tested snapshot 1246ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 1067ms
     ✓ an empty selection whose raw log cannot be written records no PASS 1132ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 3420ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 2558ms
     ✓ --since-pass-of skips failing runs and steps it does not name 4486ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 3814ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 3802ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 844ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 2331ms
     ✓ changed-since refuses a sha that names no commit 723ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 4194ms
     ✓ a deleted file that no file mentions passes and the log says so 3430ms
     ✓ a failed importer search runs the whole check 2707ms
     ✓ --changed-since=feature-base starts at the feature's start commit 3810ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 973ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 2806ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 7470ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 3093ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 2490ms
     ✓ a failing required push gate leaves the failed marker 2240ms
     ✓ uncommitted code blocks the receipt until it is committed 2340ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 1463ms
     ✓ only the required push gate records a receipt 2530ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 2415ms
   ✓ parseJunit (5)
     ✓ no testcase elements -> empty 339ms
   ✓ bkit tests plan-check (69)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 623ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 322ms
     ✓ plan-check refuses a converted plan that lost a success criterion 811ms
     ✓ plan-check refuses a converted plan that lost an owner decision 400ms
     ✓ plan-check accepts a condition with other markers or quoted under Dropped 632ms
     ✓ plan-check accepts a condition wrapped over two plan lines 472ms
     ✓ plan-check accepts a criteria table with other separator padding 420ms
     ✓ plan-check accepts a condition the plan formatter rewrote 445ms
     ✓ plan-check accepts a condition with emphasis marks on part of a word 1059ms
     ✓ plan-check accepts rare Markdown forms that change nothing 699ms
     ✓ plan-check refuses a change inside rare Markdown forms 930ms
     ✓ plan-check says it could not read an input whose criteria heading the parser misses 605ms
     ✓ plan-check refuses a change in a wide table row, a link title or a decision below a table 969ms
     ✓ plan-check says it could not read an input whose open code block is closed by a later one 302ms
     ✓ plan-check accepts a criteria heading quoted in an indented or a four-mark code block 314ms
     ✓ plan-check accepts a bold Success criteria line that is no heading 336ms
     ✓ plan-check still finds a lost criterion after an unclosed fence in an earlier part 601ms
     ✓ plan-check reads the criteria after a session prompt that leaves a code fence open 425ms
     ✓ plan-check reads the existing plan's criteria after a comment that leaves a code fence open 310ms
     ✓ plan-check ignores a comment that runs on after text or a list marker 561ms
     ✓ plan-check ignores a comment block in every container and hides no condition after it 23081ms
     ✓ plan-check ends a comment inside a paragraph with that paragraph 1630ms
     ✓ plan-check ends a code fence with the quote or list item it opens in 6153ms
     ✓ plan-check reads on after a quoted heading in the criteria 433ms
     ✓ plan-check refuses a condition with words added before or after it 1057ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 469ms
     ✓ plan-check matches a Markdown heading symbol 492ms
     ✓ plan-check refuses a matrix header with an extra leading # column 333ms
     ✓ plan-check refuses a matrix header with Task not last 366ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 409ms
     ✓ plan-check follows bkit.workflows.plan.tasks 357ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 334ms
     ✓ --ledger-rows (4)
       ✓ passes when the plan parses and every key has a decision or deferral row 318ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 318ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a backtick table at its opening line, and locks its rows 358ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 381ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 876ms
     ✓ a planned test that passes is a vacuous gap, exit 1 453ms
     ✓ a planned test absent from a loaded report is a missing gap 587ms
     ✓ a file that fails to load is a red of kind red-not-loaded 854ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 976ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 487ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 972ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 495ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1802ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 664ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 1087ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 526ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 2593ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 915ms
       ✓ a later unproven result never replaces a proven red of the same lines 397ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 3206ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 2478ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 3480ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 1881ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 1756ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1538ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 1535ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 1909ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 623ms
       ✓ a resumed tests red skips a taken-over entry 1070ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 1149ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 3065ms
     ✓ green: a passed-accepted test is already landed, not a gap 1268ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 1122ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 393ms
     ✓ green refuses a plan with no task markers 457ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 1456ms
     ✓ green: --group audits only that group's tasks 1163ms
     ✓ green: --group naming a group with no tasks is refused 339ms
     ✓ green: a code fence never closed is the reason, not missing task markers 318ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 1721ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 1942ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 1859ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 1379ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 1258ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 929ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1439ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 942ms
     ✓ green: lists each gap kind, with the runner output 1149ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 3113ms
       ✓ green accepts an honoured exception for a never-written test file 505ms
       ✓ green keeps a missing test file with no exception as not-green 350ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 658ms
       ✓ green keeps an excepted existing test that fails as not-green 832ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 979ms
       ✓ green clears an exception-only task from a human commit 749ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 1387ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 1453ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 945ms
     ✓ refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row 312ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 389ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 428ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 1189ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 3140ms
     ✓ bkit tests red / green red exits 81 on a load give-up, runs no lint or test file and writes no red row 327ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 799ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 1372ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 935ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 1342ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 1062ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 3848ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 936ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 673ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 836ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 794ms
     ✓ within one run, a change after the red is touched even when it is committed 718ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 684ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 765ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 558ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 594ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 1200ms
   ✓ Step 7 red-failure capture and red-replayed folding (5)
     ✓ captures scrubbed bounded failureMessage and failureDetail on tests red 1122ms
     ✓ folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red 643ms
     ✓ invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs 461ms
     ✓ keeps unproved block-null test drifted and unproven when a sibling test in the same file clears as red-replayed 657ms
     ✓ refuses uncontained symlink paths on block-null live-hash checks in touchedTests and standing 417ms

 Test Files  1 passed (1)
      Tests  340 passed (340)
   Start at  17:38:57
   Duration  343.22s (tests 97%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-NZlTIH/junit.xml
```
