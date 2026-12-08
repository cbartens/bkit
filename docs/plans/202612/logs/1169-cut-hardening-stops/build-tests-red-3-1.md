Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1169-cut-hardening-stops-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/commands/workflow/tests.test.ts` "a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task" | taken-over | taken over from TASK 5 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (272 tests) 113793ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1676ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1209ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 422ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 420ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 401ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 414ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 485ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 856ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 688ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 664ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 999ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 1071ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 817ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 880ms
     ✓ PASS is 0 failures with or without reports 1067ms
     ✓ clears a previous attempt's reports before the gate runs 699ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 635ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 1028ms
     ✓ a log under the outbox is named main-checkout relative in the record 557ms
     ✓ a log small enough is copied whole: not clamped, raw null 509ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 496ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1235ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 606ms
     ✓ numbers runs within the workflow's active run and per step 1309ms
     ✓ tests run --file records the tested snapshot on its test-run row 628ms
     ✓ a FAIL test-run row records each failing case as file and name 808ms
     ✓ a PASS test-run row records no failed tests 1318ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 608ms
     ✓ without --file no row is written and the output carries row null 462ms
     ✓ preserves the formal result when local evidence capture is unavailable 1594ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 872ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 846ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 438ms
     ✓ the nothing-to-run row records the tested snapshot 475ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 437ms
     ✓ an empty selection whose raw log cannot be written records no PASS 441ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1410ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1185ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1608ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1441ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1008ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 964ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1116ms
     ✓ a deleted file that no file mentions passes and the log says so 525ms
     ✓ a failed importer search runs the whole check 1442ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1271ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 1121ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 1195ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 959ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 871ms
     ✓ a failing required push gate leaves the failed marker 779ms
     ✓ uncommitted code blocks the receipt until it is committed 1158ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 714ms
     ✓ only the required push gate records a receipt 847ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 759ms
   ✓ bkit tests red / green (48)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 657ms
     ✓ a planned test that passes is a vacuous gap, exit 1 526ms
     ✓ a planned test absent from a loaded report is a missing gap 552ms
     ✓ a file that fails to load is a red of kind red-not-loaded 922ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 662ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 902ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 530ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 678ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1407ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 729ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1154ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 902ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 866ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 875ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1078ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 1497ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 1317ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 829ms
       ✓ a resumed tests red skips a taken-over entry 1272ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 1297ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 1874ms
     ✓ green: a passed-accepted test is already landed, not a gap 1121ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 1148ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 327ms
     ✓ green refuses a plan with no task markers 309ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 972ms
     ✓ green: --group audits only that group's tasks 717ms
     ✓ green: --group naming a group with no tasks is refused 331ms
     ✓ green: a code fence never closed is the reason, not missing task markers 321ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 1166ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 1449ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 1090ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1481ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 1067ms
     ✓ green: lists each gap kind, with the runner output 1070ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 3412ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 951ms
       ✓ green clears an exception-only task from a human commit 568ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 1157ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 1035ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 849ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 344ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 403ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 1117ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 1314ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 1254ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 1023ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 1143ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 3039ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 1065ms

 Test Files  1 passed (1)
      Tests  272 passed (272)
   Start at  16:12:17
   Duration  114.46s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-4BDEWB/junit.xml
```
