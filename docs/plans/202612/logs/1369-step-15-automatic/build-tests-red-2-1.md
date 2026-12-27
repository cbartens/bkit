Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1369-step-15-automatic-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/commands/workflow/tests.test.ts` "captures scrubbed bounded failureMessage and failureDetail on tests red" | taken-over | taken over from TASK 2 and passing after its rewrite: changed hands, not proven failing |
| 12 | `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` "clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven" | taken-over | taken over from TASK 5 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

Found 0 warnings and 0 errors.
Finished in 642ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (306 tests) 134650ms
   ✓ closed workflow runs do not supply a slop base to the full gate 1082ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 987ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 5192ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1854ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 349ms
     ✓ expires a persisted helper when the Darwin boot session changes 389ms
     ✓ expires conservatively for unreadable Darwin identity null 388ms
     ✓ expires conservatively for unreadable Darwin identity "" 353ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 361ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1312ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 332ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 308ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 344ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 382ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 347ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 343ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 376ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 368ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 791ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 478ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 485ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 589ms
     ✓ PASS is 0 failures with or without reports 750ms
     ✓ clears a previous attempt's reports before the gate runs 489ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 621ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 891ms
     ✓ a log under the outbox is named main-checkout relative in the record 568ms
     ✓ a log small enough is copied whole: not clamped, raw null 455ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 456ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1276ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 458ms
     ✓ numbers runs within the workflow's active run and per step 1368ms
     ✓ tests run --file records the tested snapshot on its test-run row 481ms
     ✓ a FAIL test-run row records each failing case as file and name 504ms
     ✓ a PASS test-run row records no failed tests 1319ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 544ms
     ✓ without --file no row is written and the output carries row null 314ms
     ✓ preserves the formal result when local evidence capture is unavailable 1738ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 828ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1896ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 700ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 435ms
     ✓ the nothing-to-run row records the tested snapshot 574ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 478ms
     ✓ an empty selection whose raw log cannot be written records no PASS 496ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1511ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1253ms
     ✓ --since-pass-of skips failing runs and steps it does not name 2049ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1548ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1019ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1051ms
     ✓ changed-since refuses a sha that names no commit 391ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1059ms
     ✓ a deleted file that no file mentions passes and the log says so 688ms
     ✓ a failed importer search runs the whole check 943ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1087ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 324ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 758ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 1640ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 675ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 696ms
     ✓ a failing required push gate leaves the failed marker 589ms
     ✓ uncommitted code blocks the receipt until it is committed 1202ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 691ms
     ✓ only the required push gate records a receipt 857ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 939ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 304ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 854ms
     ✓ a planned test that passes is a vacuous gap, exit 1 407ms
     ✓ a planned test absent from a loaded report is a missing gap 383ms
     ✓ a file that fails to load is a red of kind red-not-loaded 643ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 384ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 439ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 627ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 366ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 936ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 515ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 478ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1389ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 739ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1189ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 815ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1681ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 727ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 786ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1237ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 1131ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 1175ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 555ms
       ✓ a resumed tests red skips a taken-over entry 1256ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 1109ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 1911ms
     ✓ green: a passed-accepted test is already landed, not a gap 924ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 924ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 344ms
     ✓ green refuses a plan with no task markers 353ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 975ms
     ✓ green: --group audits only that group's tasks 696ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 1190ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 1252ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 1774ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 2081ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 1578ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 1236ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1959ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 1175ms
     ✓ green: lists each gap kind, with the runner output 889ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1818ms
       ✓ green accepts an honoured exception for a never-written test file 426ms
       ✓ green keeps a missing test file with no exception as not-green 357ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 445ms
       ✓ green keeps an excepted existing test that fails as not-green 662ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 777ms
       ✓ green clears an exception-only task from a human commit 462ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 892ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 811ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 778ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 497ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1532ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 511ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 513ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 514ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 531ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 592ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1878ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 578ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 512ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 664ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 664ms
     ✓ within one run, a change after the red is touched even when it is committed 658ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 428ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 626ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 534ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 611ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 1027ms
   ✓ Step 7 red-failure capture and red-replayed folding (3)
     ✓ captures scrubbed bounded failureMessage and failureDetail on tests red 773ms
     ✓ folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red 503ms
     ✓ invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs 585ms

 Test Files  1 passed (1)
      Tests  306 passed (306)
   Start at  15:44:58
   Duration  136.06s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-o5MoGu/junit.xml
```

## Lint output — `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/test-proof.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 524ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/test-proof.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ✓ .bkit/core/engine/commands/workflow/test-proof.integration.test.ts (2 tests) 14460ms
   ✓ bkit tests replay integration (2)
     ✓ executes batched pre-fix replay and live candidate check end-to-end against a real git worktree 4850ms
     ✓ clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven 9547ms

 Test Files  1 passed (1)
      Tests  2 passed (2)
   Start at  15:48:22
   Duration  15.98s (tests 97%, setup 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-6ND0gm/junit.xml
```
