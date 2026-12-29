
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/test-proof.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/test-proof.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ✓ .bkit/core/engine/commands/workflow/test-identity.test.ts (2 tests) 117ms
 ✓ .bkit/core/engine/commands/workflow/test-proof.integration.test.ts (2 tests) 7216ms
   ✓ bkit tests replay integration (2)
     ✓ executes batched pre-fix replay and live candidate check end-to-end against a real git worktree 2408ms
     ✓ clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven 4806ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (306 tests) 97510ms
   ✓ closed workflow runs do not supply a slop base to the full gate 973ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 795ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 4744ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1285ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 312ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1058ms
   ✓ bkit tests run (14)
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 387ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 420ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 330ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 392ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 315ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 647ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 325ms
     ✓ PASS is 0 failures with or without reports 391ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 378ms
     ✓ a log under the outbox is named main-checkout relative in the record 359ms
     ✓ a log small enough is copied whole: not clamped, raw null 324ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 886ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 330ms
     ✓ numbers runs within the workflow's active run and per step 1035ms
     ✓ tests run --file records the tested snapshot on its test-run row 423ms
     ✓ a FAIL test-run row records each failing case as file and name 402ms
     ✓ a PASS test-run row records no failed tests 1018ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 514ms
     ✓ without --file no row is written and the output carries row null 303ms
     ✓ preserves the formal result when local evidence capture is unavailable 1667ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 814ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1701ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 615ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 397ms
     ✓ the nothing-to-run row records the tested snapshot 355ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 309ms
     ✓ an empty selection whose raw log cannot be written records no PASS 308ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1200ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 846ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1580ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1423ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 741ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 699ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 835ms
     ✓ a deleted file that no file mentions passes and the log says so 510ms
     ✓ a failed importer search runs the whole check 825ms
     ✓ --changed-since=feature-base starts at the feature's start commit 922ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 715ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 1131ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 572ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 494ms
     ✓ a failing required push gate leaves the failed marker 480ms
     ✓ uncommitted code blocks the receipt until it is committed 791ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 557ms
     ✓ only the required push gate records a receipt 711ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 661ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 751ms
     ✓ a planned test that passes is a vacuous gap, exit 1 318ms
     ✓ a planned test absent from a loaded report is a missing gap 309ms
     ✓ a file that fails to load is a red of kind red-not-loaded 495ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 321ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 388ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 621ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 313ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 777ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 359ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 349ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1163ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 557ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 854ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 666ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1381ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 634ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 632ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 679ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 531ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 669ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 386ms
       ✓ a resumed tests red skips a taken-over entry 534ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 724ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 978ms
     ✓ green: a passed-accepted test is already landed, not a gap 468ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 465ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 538ms
     ✓ green: --group audits only that group's tasks 433ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 727ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 888ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 715ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 725ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 648ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 469ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 902ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 565ms
     ✓ green: lists each gap kind, with the runner output 617ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1139ms
       ✓ green keeps an excepted existing test that fails as not-green 409ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 577ms
       ✓ green clears an exception-only task from a human commit 407ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 753ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 872ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 488ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 590ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1501ms
     ✓ bkit tests red / green red exits 81 on a load give-up, runs no lint or test file and writes no red row 308ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 510ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 436ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 407ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 382ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 438ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1174ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 438ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 419ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 448ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 541ms
     ✓ within one run, a change after the red is touched even when it is committed 359ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 395ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 571ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 376ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 345ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 578ms
   ✓ Step 7 red-failure capture and red-replayed folding (3)
     ✓ folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red 399ms
     ✓ invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs 316ms

 Test Files  3 passed (3)
   Affected  3 of 283 test files (related to 2 files)
      Tests  310 passed (310)
   Start at  16:39:21
   Duration  98.27s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798353523579-89995-75b7479e232e-koPtcJ/reports/vitest-25258.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/workflows/local-gate-audit.test.ts .bkit/core/engine/commands/workflow/test-proof.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (53 tests | 3 skipped) 126ms
 ✓ .bkit/core/engine/commands/workflow/test-proof.integration.test.ts (2 tests) 5092ms
   ✓ bkit tests replay integration (2)
     ✓ executes batched pre-fix replay and live candidate check end-to-end against a real git worktree 1756ms
     ✓ clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven 3333ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (306 tests) 84531ms
   ✓ closed workflow runs do not supply a slop base to the full gate 751ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 676ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3417ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1544ms
   ✓ Darwin helper clock identity (5)
     ✓ expires conservatively for unreadable Darwin identity null 600ms
     ✓ expires conservatively for unreadable Darwin identity "" 367ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1466ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 459ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 320ms
     ✓ PASS is 0 failures with or without reports 448ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 408ms
     ✓ a log under the outbox is named main-checkout relative in the record 372ms
     ✓ a log small enough is copied whole: not clamped, raw null 342ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 889ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 367ms
     ✓ numbers runs within the workflow's active run and per step 1028ms
     ✓ tests run --file records the tested snapshot on its test-run row 378ms
     ✓ a FAIL test-run row records each failing case as file and name 426ms
     ✓ a PASS test-run row records no failed tests 1062ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 352ms
     ✓ preserves the formal result when local evidence capture is unavailable 997ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 517ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1148ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 508ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 310ms
     ✓ the nothing-to-run row records the tested snapshot 336ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 302ms
     ✓ an empty selection whose raw log cannot be written records no PASS 306ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 917ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 700ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1074ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 781ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 473ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 504ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 561ms
     ✓ a deleted file that no file mentions passes and the log says so 364ms
     ✓ a failed importer search runs the whole check 557ms
     ✓ --changed-since=feature-base starts at the feature's start commit 644ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 542ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 883ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 387ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 495ms
     ✓ a failing required push gate leaves the failed marker 339ms
     ✓ uncommitted code blocks the receipt until it is committed 638ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 468ms
     ✓ only the required push gate records a receipt 552ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 601ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 482ms
     ✓ a file that fails to load is a red of kind red-not-loaded 491ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 302ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 514ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 724ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 359ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 324ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1048ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 628ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 912ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 596ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1129ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 598ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 644ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 762ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 629ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 834ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 389ms
       ✓ a resumed tests red skips a taken-over entry 587ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 900ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 1120ms
     ✓ green: a passed-accepted test is already landed, not a gap 471ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 489ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 548ms
     ✓ green: --group audits only that group's tasks 438ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 563ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 890ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 844ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 757ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 710ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 528ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 961ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 506ms
     ✓ green: lists each gap kind, with the runner output 626ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1167ms
       ✓ green accepts an honoured exception for a never-written test file 305ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 381ms
       ✓ green keeps an excepted existing test that fails as not-green 474ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 406ms
       ✓ green clears an exception-only task from a human commit 315ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 607ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 712ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 503ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 353ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1266ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 337ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 347ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 357ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 364ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 427ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1072ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 419ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 519ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 404ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 358ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 340ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 453ms
   ✓ Step 7 red-failure capture and red-replayed folding (3)
     ✓ captures scrubbed bounded failureMessage and failureDetail on tests red 304ms

 Test Files  3 passed (3)
      Tests  358 passed | 3 skipped (361)
   Start at  16:41:00
   Duration  85.41s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798353523579-89995-75b7479e232e-koPtcJ/reports/vitest-10389.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/test-proof.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/test-proof.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
