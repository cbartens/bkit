
> @cbartens/bkit@6.4.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/894-show-progress-line
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/manage/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/manage/SKILL.md .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/workflow/latest-progress.test.ts .bkit/core/engine/commands/workflow/latest-progress.ts .bkit/core/engine/commands/workflow/progress.integration.test.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/status.ts .bkit/core/engine/commands/workflow/step-table.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/render/__snapshots__/bkit-build.none.txt .bkit/core/workflows/bkit-build.md .bkit/instructions.md .bkit/version .bkit/workflows.md .claude/commands/bkit-build.md .claude/commands/manage.md .cursor/commands/bkit-build.md .cursor/commands/manage.md .opencode/commands/bkit-build.md .opencode/commands/manage.md CHANGELOG.md DETAILS.md dist/commands/lib.js dist/commands/workflow/latest-progress.js dist/commands/workflow/status.js dist/commands/workflow/steps.js docs/capabilities.md docs/observability.md docs/testing.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests --reporter=default --reporter=junit --reporter=json --outputFile.json=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-related-JsI65Y/related.json .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/manage/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/manage/SKILL.md .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/workflow/latest-progress.test.ts .bkit/core/engine/commands/workflow/latest-progress.ts .bkit/core/engine/commands/workflow/progress.integration.test.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/status.ts .bkit/core/engine/commands/workflow/step-table.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/render/__snapshots__/bkit-build.none.txt .bkit/core/workflows/bkit-build.md .bkit/instructions.md .bkit/version .bkit/workflows.md .claude/commands/bkit-build.md .claude/commands/manage.md .cursor/commands/bkit-build.md .cursor/commands/manage.md .opencode/commands/bkit-build.md .opencode/commands/manage.md CHANGELOG.md DETAILS.md dist/commands/lib.js dist/commands/workflow/latest-progress.js dist/commands/workflow/status.js dist/commands/workflow/steps.js docs/capabilities.md docs/observability.md docs/testing.md

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/894-show-progress-line

 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (35 tests) 115747ms
   ✓ loops next emits executable gate flags and workflow pause discriminators 716ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 1159ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 1850ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 1698ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 7299ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 2243ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 3289ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 8088ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 6158ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 5905ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 13660ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 12279ms
   ✓ a rerun decided in an earlier attempt does not decide the current round 2001ms
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 3795ms
   ✓ post-fix progress includes intermediate commits since the preceding step 14464ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 9435ms
   ✓ only tests pause early on stuck or worse progress 7737ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 2133ms
   ✓ loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows 1933ms
   ✓ loops next counts fix rounds for verify and tests and continues tests on stuck or worse when ask is false 6325ms
   ✓ loops next emits completedFixes + 1 for post-fix pauseAttempt at the loop limit 1543ms
   ✓ loops next counts verify rounds that only restored loosened tests towards the limit 934ms
   ✓ loops next counts a restore round and a gap fix round once each 596ms
   ✓ counters progress counts restore rounds when it places a granted verify round 500ms
stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > does not silently overwrite consumer drift in --non-interactive mode
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > conflict list has relPath and both content versions for AI-actionable diff
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file
[bkit-upgrade] upgrade: .claude/agents/bkit-test.md

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 166176ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 34189ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 12297ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 6620ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 3404ms
     ✓ node — with no report path the test file is left as it was 27256ms
     ✓ bats — with no report path the test file is left as it was 18516ms
     ✓ node — with no report path the test file is left as it was 9978ms
     ✓ vitest — with no report path the test file is left as it was 5895ms
     ✓ a run naming files of two kinds is refused as a usage error 2864ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 2875ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 4536ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 1866ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 1016ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 1885ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 1210ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 31745ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (342 tests) 240400ms
   ✓ closed workflow runs do not supply a slop base to the full gate 2171ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 2233ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 9736ms
   ✓ run-start slop defaults reject mutable refs even when they name an ancestor 310ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 3176ms
   ✓ helper timer follows activity (6)
     ✓ progress extends the timer while the helper is active 2455ms
     ✓ progress counts a tracked folder replaced with a file 1180ms
     ✓ progress counts new report lines but not the run journal 1755ms
     ✓ a running test restores the helper budget 1415ms
     ✓ a helper snapshot of schema 1 expires 853ms
     ✓ progress ignores the snapshot of another helper 3748ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 525ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 1997ms
     ✓ expires a persisted helper when the Darwin boot session changes 2181ms
     ✓ expires conservatively for unreadable Darwin identity null 1000ms
     ✓ expires conservatively for unreadable Darwin identity "" 1067ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 1271ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 2100ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 562ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 876ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 551ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 766ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 650ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 639ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 624ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 383ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 593ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 1433ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 604ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 587ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 784ms
     ✓ PASS is 0 failures with or without reports 1067ms
     ✓ clears a previous attempt's reports before the gate runs 663ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 682ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 711ms
     ✓ a log under the outbox is named main-checkout relative in the record 708ms
     ✓ a log small enough is copied whole: not clamped, raw null 623ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 510ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1768ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 809ms
     ✓ numbers runs within the workflow's active run and per step 2369ms
     ✓ tests run --file records the tested snapshot on its test-run row 728ms
     ✓ a FAIL test-run row records each failing case as file and name 826ms
     ✓ a PASS test-run row records no failed tests 1826ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 1090ms
     ✓ without --file no row is written and the output carries row null 603ms
     ✓ preserves the formal result when local evidence capture is unavailable 2416ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 1215ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 2240ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 939ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 1226ms
     ✓ the nothing-to-run row records the tested snapshot 1568ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 810ms
     ✓ an empty selection whose raw log cannot be written records no PASS 783ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 2557ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 2091ms
     ✓ --since-pass-of skips failing runs and steps it does not name 3913ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 2714ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 2035ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 718ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1563ms
     ✓ changed-since refuses a sha that names no commit 414ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1168ms
     ✓ a deleted file that no file mentions passes and the log says so 1171ms
     ✓ a failed importer search runs the whole check 2010ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1796ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 563ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 1101ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 2605ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 1381ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 1295ms
     ✓ a failing required push gate leaves the failed marker 1074ms
     ✓ uncommitted code blocks the receipt until it is committed 3162ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 1781ms
     ✓ only the required push gate records a receipt 2011ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 1528ms
   ✓ bkit tests plan-check (69)
     ✓ plan-check refuses a converted plan that lost a success criterion 784ms
     ✓ plan-check accepts a condition with emphasis marks on part of a word 916ms
     ✓ plan-check accepts rare Markdown forms that change nothing 610ms
     ✓ plan-check refuses a change inside rare Markdown forms 761ms
     ✓ plan-check says it could not read an input whose criteria heading the parser misses 313ms
     ✓ plan-check refuses a change in a wide table row, a link title or a decision below a table 776ms
     ✓ plan-check says it could not read an input whose open code block is closed by a later one 322ms
     ✓ plan-check reports a missed heading between comment marks that are no comment 356ms
     ✓ plan-check still finds a lost criterion after an unclosed fence in an earlier part 489ms
     ✓ plan-check says it could not read an input whose code block holds a line that leaves its list item 301ms
     ✓ plan-check says it could not read an input whose code block closes outside its list item 317ms
     ✓ plan-check ignores a comment that runs on after text or a list marker 415ms
     ✓ plan-check ignores a comment block in every container and hides no condition after it 17354ms
     ✓ plan-check ends a comment inside a paragraph with that paragraph 1835ms
     ✓ plan-check ends a code fence with the quote or list item it opens in 4020ms
     ✓ plan-check refuses a condition with words added before or after it 758ms
     ✓ plan-check refuses an unmapped matrix row 306ms
     ✓ plan-check refuses a delete with no supersession row 477ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 323ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 390ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 516ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 311ms
         ✓ starts a backtick table at its opening line, and locks its rows 351ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 443ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 1031ms
     ✓ a planned test that passes is a vacuous gap, exit 1 591ms
     ✓ a planned test absent from a loaded report is a missing gap 554ms
     ✓ a file that fails to load is a red of kind red-not-loaded 859ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 843ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 889ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 1417ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 450ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1441ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 600ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 585ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 2480ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 2238ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1437ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 1051ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1914ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 914ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 970ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1903ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 1309ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 1795ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 1098ms
       ✓ a resumed tests red skips a taken-over entry 1016ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 1765ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 2916ms
     ✓ green: a passed-accepted test is already landed, not a gap 1051ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 1050ms
     ✓ green refuses a plan with no task markers 360ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 998ms
     ✓ green: --group audits only that group's tasks 635ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 919ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 1266ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 1968ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 1287ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 1230ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 858ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1354ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 855ms
     ✓ green: lists each gap kind, with the runner output 1002ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1262ms
       ✓ green accepts an honoured exception for a never-written test file 415ms
       ✓ green keeps a missing test file with no exception as not-green 360ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 372ms
       ✓ green keeps an excepted existing test that fails as not-green 518ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 594ms
       ✓ green clears an exception-only task from a human commit 507ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 1028ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 763ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 643ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 330ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 578ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 2456ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 525ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 533ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 433ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 971ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 718ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 2264ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 1378ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 895ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 826ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 731ms
     ✓ within one run, a change after the red is touched even when it is committed 532ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 646ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 819ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 583ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 569ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 1103ms
   ✓ Step 7 red-failure capture and red-replayed folding (5)
     ✓ captures scrubbed bounded failureMessage and failureDetail on tests red 454ms
     ✓ folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red 350ms
     ✓ invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs 309ms
     ✓ keeps unproved block-null test drifted and unproven when a sibling test in the same file clears as red-replayed 446ms
[machine-lock] passed TERM on to bkit tests run bkit:gate:changed 894-show-progress-line build-run-tests; waiting for it to finish before releasing its lock
 ELIFECYCLE  Command failed with exit code 143.
