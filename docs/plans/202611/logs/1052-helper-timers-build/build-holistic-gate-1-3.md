
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts dist/commands/workflow/tests.js docs/failures.jsonl docs/plans/202611/logs/1052-helper-timers-build/build-holistic-gate-1-2.md docs/plans/202611/logs/1052-helper-timers-build/build-plan-gaps-remediate-holistic-1-2-log.md docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-holistic-1-3.md docs/plans/202611/logs/1052-helper-timers-build/status.jsonl


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts dist/commands/workflow/tests.js docs/failures.jsonl docs/plans/202611/logs/1052-helper-timers-build/build-holistic-gate-1-2.md docs/plans/202611/logs/1052-helper-timers-build/build-plan-gaps-remediate-holistic-1-2-log.md docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-holistic-1-3.md docs/plans/202611/logs/1052-helper-timers-build/status.jsonl

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 93242ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 16914ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 3066ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 2181ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1618ms
     ✓ node — with no report path the test file is left as it was 16799ms
     ✓ bats — with no report path the test file is left as it was 4029ms
     ✓ node — with no report path the test file is left as it was 4443ms
     ✓ vitest — with no report path the test file is left as it was 2243ms
     ✓ a run naming files of two kinds is refused as a usage error 999ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 974ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1068ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 781ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 1612ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 3058ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 1823ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 31619ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 111638ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 2074ms
   ✓ preserves the requested event for selected-workflow verification 1363ms
   ✓ requires selected other-workflow success at the exact pushed head 2074ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1863ms
     ✓ saves the failed job count without the capstone job 531ms
     ✓ a CI selection keeps the failed job names, capstone left out 1051ms
     ✓ counts the capstone job when it is the only failed job 523ms
     ✓ saves no failed job count when no job failed 513ms
     ✓ filters branch and PR discovery by configured workflow and exact head 1574ms
     ✓ freezes explicit workflow run attempt and all failed job pages 788ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1465ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 2187ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 410ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 457ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 591ms
     ✓ rejects a workflow result count smaller than its returned records 585ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 1091ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1510ms
     ✓ checks the named repository base and fails closed on missing evidence 764ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 916ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 666ms
     ✓ rejects MCP capstone jobs belonging to another run 2143ms
     ✓ accepts a green capstone at the head (exit 0) and says so 306ms
     ✓ --fetch refreshes origin/<branch> before gating 731ms
     ✓ skipped lanes (16 is opt-in) (5)
       ✓ refuses a skipped lane named in bkit.testing.ciRequired (16) 442ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 388ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 340ms
       ✓ --validated without --month / --fid is a usage error (2) 334ms
       ✓ a validated sha that is not an ancestor refuses (17) 348ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 720ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 863ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1285ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 864ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 1607ms
     ✓ a failed re-trigger push names the cause in the log 1429ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1682ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 3355ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 1425ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 937ms
     ✓ gh-error: every poll errored 515ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 1080ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 1004ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 586ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 950ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 1274ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 567ms
     ✓ CLI: verdict JSON, body scan, exit codes 1936ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 1632ms
     ✓ CLI: dispatch without a run's invocation is refused, and nothing is polled or committed 690ms
     ✓ CLI: --poll-result=found is not a dispatch flag: a turn loop records what it saw with runs handoff 991ms
     ✓ CLI: --attempts=3 is not a dispatch flag: a turn loop records what it saw with runs handoff 607ms
     ✓ CLI: --all-errored is not a dispatch flag: a turn loop records what it saw with runs handoff 703ms
     ✓ CLI: --retriggered is not a dispatch flag: a turn loop records what it saw with runs handoff 521ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1668ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 1379ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 1296ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1249ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 778ms
     ✓ re-trigger on dev only uses the record of its own FID 837ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 809ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 850ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1278ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ without --repo no call gains a --repo flag 381ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1822ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 748ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 747ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 474ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 407ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 607ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 530ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 798ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 1193ms
     ✓ debug: a failure test run is a failed run 1093ms
     ✓ debug: a timed_out test run is a failed run 1015ms
     ✓ debug: a startup_failure test run is a failed run 1090ms
     ✓ debug: a test run still in progress or cancelled is not returned 804ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 1019ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 972ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1474ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 531ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 724ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 948ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 880ms
     ✓ --file and --step go together 693ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 4269ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 580ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 725ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 1070ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 1428ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 1222ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 1185ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 1903ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 1884ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 993ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (262 tests) 145802ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1260ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 366ms
     ✓ expires a persisted helper when the Darwin boot session changes 340ms
     ✓ expires conservatively for unreadable Darwin identity null 368ms
     ✓ expires conservatively for unreadable Darwin identity "" 467ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 443ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1421ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 527ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 699ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 490ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 661ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 554ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 591ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 574ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 311ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 458ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 871ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 578ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 763ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 786ms
     ✓ PASS is 0 failures with or without reports 871ms
     ✓ clears a previous attempt's reports before the gate runs 990ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 718ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 1008ms
     ✓ a log under the outbox is named main-checkout relative in the record 815ms
     ✓ a log small enough is copied whole: not clamped, raw null 644ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 815ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1536ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 848ms
     ✓ numbers runs within the workflow's active run and per step 1931ms
     ✓ tests run --file records the tested snapshot on its test-run row 770ms
     ✓ a FAIL test-run row records each failing case as file and name 953ms
     ✓ a PASS test-run row records no failed tests 2363ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 944ms
     ✓ without --file no row is written and the output carries row null 537ms
   ✓ bkit tests run --changed-since (19)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 1353ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 992ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 480ms
     ✓ the nothing-to-run row records the tested snapshot 689ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 440ms
     ✓ an empty selection whose raw log cannot be written records no PASS 711ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1916ms
     ✓ --since-pass-of skips failing runs and steps it does not name 3011ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 2285ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 978ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 379ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1342ms
     ✓ changed-since refuses a sha that names no commit 524ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1524ms
     ✓ a deleted file that no file mentions passes and the log says so 1088ms
     ✓ a failed importer search runs the whole check 1458ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1978ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 1330ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 1368ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 1887ms
     ✓ a failing required push gate leaves the failed marker 952ms
     ✓ uncommitted code blocks the receipt until it is committed 2052ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 1280ms
     ✓ only the required push gate records a receipt 2102ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 1526ms
   ✓ bkit tests plan-check (40)
     ✓ plan-check refuses an UPDATE symbol missing from its file 326ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 300ms
     ✓ --ledger-rows (4)
       ✓ passes when the plan parses and every key has a decision or deferral row 340ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 338ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 338ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 491ms
         ✓ starts a backtick table at its opening line, and locks its rows 1403ms
         ✓ is null when a shallower line comes before the line that opens the table 491ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 1866ms
     ✓ a planned test that passes is a vacuous gap, exit 1 1142ms
     ✓ a planned test absent from a loaded report is a missing gap 806ms
     ✓ a file that fails to load is a red of kind red-not-loaded 1053ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 1052ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 520ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1700ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 1356ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 791ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 360ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 2957ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 1790ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 1677ms
       ✓ a later unproven result never replaces a proven red of the same lines 374ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 2132ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 2376ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 1712ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 1264ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1824ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 2535ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 2792ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 883ms
       ✓ a resumed tests red skips a taken-over entry 2496ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 1974ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 2694ms
     ✓ green: a passed-accepted test is already landed, not a gap 1664ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 1276ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 1444ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 1448ms
       ✓ green leaves a changed test the plan no longer names out of changed 1676ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 1902ms
       ✓ green lists a changed test when test-first is not enforced 377ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 758ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 836ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 312ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 1572ms
     ✓ green: --group audits only that group's tasks 800ms
     ✓ green: a code fence never closed is the reason, not missing task markers 391ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 1201ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 1117ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 852ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1303ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 967ms
     ✓ green: lists each gap kind, with the runner output 719ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1442ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 432ms
       ✓ green clears an exception-only task from a human commit 350ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 176838ms
   ✓ bkit worktrees setup — usage (9)
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=202610","--worktrees=true"] 340ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ adopts the main checkout even when called from a linked worktree 547ms
     ✓ design refuses to work in place on dev 401ms
     ✓ plan refuses to work in place on dev 319ms
     ✓ design and plan in place on main are refused 349ms
     ✓ still adopts a cloud session branch whose upstream is main 495ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 2733ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 719ms
     ✓ the adopted linked worktree holds the log directory 492ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 592ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 3057ms
     ✓ says so when the adopted worktree has no hooks directory 1112ms
     ✓ does not report a ~ hooks directory that exists 915ms
     ✓ names no package install for a missing hooks directory outside the checkout 1051ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 1100ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 1690ms
     ✓ may debug in place on dev 652ms
     ✓ adopts in place when the session is already on feat/{fid} 1294ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1987ms
     ✓ debug in place on dev from a linked worktree records its own checkout 2032ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1630ms
     ✓ a new run of the same FID rewrites startSha 2616ms
     ✓ a resume of the same FID reuses the record 2402ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 2495ms
       ✓ drops a commit id that is not on the branch 3891ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 3996ms
       ✓ writes an empty commit list when the run has no run-commits row 4646ms
       ✓ ignores a row from before the open run started 3205ms
       ✓ restores the commits from the row on origin/dev when the handover landed 3520ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 4502ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 6698ms
       ✓ ignores the row on origin/dev when the run there is closed 5318ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 4430ms
         ✓ wins over the row on origin/dev, which is then not needed 7546ms
         ✓ wins over the row in the checkout's own log while the run is open 6468ms
         ✓ still drops a commit id that is not on the branch 5782ms
         ✓ is ignored and removed when the checkout's log shows the run closed 6225ms
         ✓ is ignored when it was parked for another workflow 6022ms
         ✓ is removed once the record is rebuilt 5849ms
         ✓ is removed when the live record already stands for the open run 3568ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 1573ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 1739ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 2243ms
     ✓ a stale record without a lock is replaced 2246ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 1467ms
     ✓ refuses inherited unpublished dev commits in every ship mode 3856ms
     ✓ names inherited commits and ship recovery in the refusal 883ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 1044ms
     ✓ ship names a missing feat branch 352ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 1291ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 399ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 406ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.minFreeGb after the max steps 307ms
       ✓ checks no disk when there are no cleanup step files 499ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 686ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 575ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 358ms
     ✓ stages the tree when a copy entry points outside the checkout, which setup skips too 403ms
     ✓ never commits an entry only the main checkout's copy list names 578ms
   ✓ paths (2)
     ✓ resolves the same marker from inside the worktree 368ms
   ✓ bkit worktrees remove (20)
     ✓ answers absent when there is no worktree 324ms
     ✓ leaves a worktree without the marker in place 881ms
     ✓ preserves a marked worktree with uncommitted changes and its marker 949ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 566ms
     ✓ tells a caller inside the removed worktree where to cd 795ms
     ✓ fails with its own exit code when git cannot remove a marked path 716ms
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 4151ms
       ✓ preserves staged-only mode during landed cleanup 4086ms
       ✓ preserves staged-only type during landed cleanup 3951ms
       ✓ preserves staged-only deletion during landed cleanup 1703ms
       ✓ removes landed staged content when both index and working contents are on dev 1463ms
       ✓ deletes the proved local and remote branch at their landed tips 1955ms
       ✓ retains the remote branch when origin refuses its conditional deletion 2329ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 4692ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 3759ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 1326ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 841ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 500ms
   ✓ bkit worktrees setup --detect (3)
     ✓ refuses --detect with --worktrees 338ms
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 2191ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 1654ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (26 tests) 61801ms
   ✓ unchanged failed-file diagnosis (8)
     ✓ diagnostic comparison preserves an explicit original file during class fallback 7077ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 2862ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 11422ms
     ✓ diagnostic comparison runs each unchanged failed file once 3669ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 4105ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 3938ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 2010ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 1556ms
   ✓ bkit tests base (18)
     ✓ reports all from a local run at the merge-base 1274ms
     ✓ a failing file absent at the base commit is the branch's 756ms
     ✓ no JUnit report reads unknown 309ms
     ✓ an undeclared bkit:test:file reads unknown 666ms
     ✓ a failed base install reads unknown and removes the worktree 816ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 1038ms
     ✓ copies the worktreeCopy entries into the base checkout 1156ms
     ✓ no origin/dev ref reads unknown 493ms
     ✓ a base file run that writes no report reads unknown 1347ms
     ✓ a passing CI run at the exact base sha settles none without a local run 718ms
     ✓ a CI run that cannot settle the base falls back to the local run 5861ms
     ✓ a pull_request-event CI run at the base sha does not settle none 987ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 1144ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 1971ms
     ✓ the base test run does not inherit the hooks-off git config 2258ms
     ✓ adopt follows the run's runtimeWorktrees 3298ms
     ✓ worktreeInstall off reads unknown 764ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (206 tests) 161421ms
   ✓ test-round completion evidence (3)
     ✓ finishes validated CI evidence rounds without local clamp records 572ms
     ✓ finishes a CI round only with its own failed job count 541ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 472ms
     ✓ done --group writes group on the row 372ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 557ms
     ✓ carries extra fields, parsed as JSON when they are JSON 436ms
     ✓ reports a failed commit with exit 8 without writing the row 859ms
     ✓ a failed commit leaves no row staged in the index 713ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 1191ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 1066ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 1668ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 958ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 1392ms
   ✓ bkit steps verdict (11)
     ✓ returns the verdict and every header field 366ms
     ✓ reads a header with a leftover Fingerprint line 640ms
     ✓ a missing artifact exits 4 430ms
     ✓ empty artifact exits 0 814ms
     ✓ pending artifact exits 1 568ms
     ✓ no marker artifact exits 2 801ms
     ✓ disallowed artifact exits 3 327ms
     ✓ takes the allowed values from the subagent's own prompt, or from --allowed 333ms
     ✓ only reads above the marker 398ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 1577ms
     ✓ fails when no row was written for the step 432ms
     ✓ --ref reads the status file as committed on that ref, not from disk 1829ms
     ✓ --ref exits 3 when the ref does not carry the status file 1298ms
     ✓ fails on a placeholder left in the artifact 938ms
     ✓ fails when the row's verdict differs from the artifact's 1375ms
     ✓ fails when the row does not list the artifact, or carries another attempt 434ms
     ✓ fails on a missing artifact 551ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 503ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a diagnose row missing its strategy, passes with it 420ms
     ✓ fails a run-tests row missing its scope, and an empty scope 539ms
     ✓ names every missing field at once 321ms
   ✓ bkit steps finish (21)
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 862ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 386ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 1521ms
     ✓ rejects --attempt with --attempt-of, and --agent with --verdict 314ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 764ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 1488ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 1291ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 936ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 1260ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1936ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 1174ms
     ✓ --post needs --number; without --post there is no tracker key 344ms
   ✓ bkit steps stub (4)
     ✓ copies the prior version under a PENDING header 635ms
     ✓ --strip-header drops the prior version's own header 497ms
     ✓ refuses --result-file as an unknown flag 361ms
     ✓ exits 4 when the prior version is missing or empty 491ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ checks held placeholders without a status file (Step 1) 396ms
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 399ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 826ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 645ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 424ms
     ✓ --attempt-of checks the row carries the derived counter 348ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 1384ms
     ✓ writeStepRow refuses when a recorded path changed 1550ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 669ms
     ✓ writeStepRow appends its commit sha to the record 1461ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1681ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (46)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 701ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 670ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 892ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1813ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 713ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 2291ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 1339ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 1631ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 1300ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 3095ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 933ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 1004ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 1544ms
     ✓ the tests step's finish passes its own group's and taken-over tests 2806ms
     ✓ lets a code step through when its log's BLOCKED line names the changed planned test, and records the change on its row 1260ms
     ✓ lets a code step through when its BLOCKED line names the changed test by the last segment of its name 1279ms
     ✓ lets a gaps-remediate step through when its log's Gap BLOCKED line names the changed planned test 968ms
     ✓ records only the changed test when a BLOCKED line also names an unchanged one 1369ms
     ✓ refuses only the changed planned tests no BLOCKED line of the log names 589ms
     ✓ the refusal names the BLOCKED line the engine reads 646ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 1356ms
     ✓ refuses a later code step that changes a BLOCKED change again 769ms
     ✓ records the newer lines when a later code step re-changes a recorded test under a new BLOCKED line 1118ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1191ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 634ms
     ✓ the refusal of a restored BLOCKED change names the recorded change as the lines to put back 712ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ refuses a challenge PASS with a HIGH task block 301ms
     ✓ refuses a challenge CONCERNS with a CRITICAL task block 341ms
     ✓ refuses a report the old render wrote whose Failures counted an OPTIONAL item 316ms
   ✓ bkit steps finish — a build code step makes the generated output current first (26)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 2777ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 1548ms
     ✓ a step that is not a code step never runs bkit:generate 1081ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1915ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1928ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1991ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1563ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1974ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 2273ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 2092ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 2194ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 1046ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 2568ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1591ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1748ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1046ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1875ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 50740ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1280ms
     ✓ counts files committed since --base 798ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1177ms
     ✓ runs nothing and exits 0 when no file changed 762ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 940ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 674ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 627ms
     ✓ staging failure: exit 4 and no commit is created, no false success 877ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 555ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 508ms
> [bkit] TRUNCATED HERE — 55 lines omitted. Dropped content was NOT read.
     ✓ stays on origin/dev when local dev has diverged from it, and says so 2071ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1597ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2957ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1159ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 777ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ design installs dependencies like build and debug 1142ms
     ✓ plan installs dependencies like build and debug 1189ms
     ✓ design stops on a failed install (5) 1402ms
     ✓ plan stops on a failed install (5) 1223ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 1218ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1312ms
     ✓ fails without minting when origin cannot be reached 417ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 1446ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1832ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 3278ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 2762ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 2710ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 2937ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 2709ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 3689ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 3775ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 3939ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 4593ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 5708ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 4491ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ build: a submodule with a changed commit survives resume 10172ms
     ✓ build: a submodule with an inner edit survives resume 5586ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 3613ms
     ✓ build: a staged edit outside the record never rides into the carry commit 4468ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 3747ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 3639ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 7164ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 1215ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (133 tests) 14058ms
   ✓ bkit decisions counts (26)
     ✓ carries the attempt, max and progress numbers in the row's loop 614ms
     ✓ Try again is offered for every base verdict 941ms
     ✓ base check prints how many failing tests are also red on base 451ms
   ✓ bkit decisions apply --by=owner and pending (9)
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 417ms
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 696ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1329ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 358ms
     ✓ challenge gate without --base sizes only the branch's own lines 583ms
 ✓ .bkit/core/engine/commands/lib.test.ts (79 tests) 5926ms
   ✓ repo facts on a real repository (5)
     ✓ a host-made linked worktree holds the run 385ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1353ms
     ✓ runGit names ENOBUFS when output passes the limit 1099ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1130ms
> [bkit] TRUNCATED HERE — 85 lines omitted. Dropped content was NOT read.
No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ an OPEN decision of an earlier run never resurfaces 327ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 311ms
   ✓ bkit workflows fail (47)
     ✓ aborts a rebase only when one is in progress 686ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 1365ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 804ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 474ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 367ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 812ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 475ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 335ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 914ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 726ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 340ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 312ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 379ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 357ms
     ✓ skips an error file in the log folder that is a directory 366ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 326ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 359ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 307ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 505ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 766ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 537ms
     ✓ bkit workflows fail treats an empty --next-step as absent 827ms
     ✓ a debug run in SOAK mode always needs a handover 343ms
   ✓ bkit workflows close (26)
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 361ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 353ms
     ✓ an unwritable stats path is logged and never fails the close 348ms
     ✓ appends the completeness row before the workflow-done row 606ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 481ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 1290ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1349ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 812ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 725ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 1042ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 781ms
     ✓ --number without --outbox is a usage error 544ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 867ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 631ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 778ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 4423ms
     ✓ --flush with nothing to record commits and pushes nothing 1589ms
     ✓ --flush carries the named worktree's logs into the dev commit 2308ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2448ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3997ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2314ms
     ✓ closePr titles the PR by the record it carries 2373ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 17346ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 5898ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 7059ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 5784ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 5102ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 4863ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 4740ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 5681ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 7617ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 18495ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 4931ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 4739ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 8227ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 4904ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 3465ms
     ✓ a close that landed releases the lock 4303ms
     ✓ removes the worktree before it releases the lock 3518ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 463ms
     ✓ names the branch, not the remote-tracking ref, in each URL 750ms
   ✓ --post on fail / links (4)
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 611ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 519ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 931ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 522ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 4296ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2749ms
       ✓ a run closed by workflow-failed keeps no parked copy 2929ms
       ✓ a run closed by workflow-done keeps no parked copy 2553ms
       ✓ a FAILED run gets no row 2900ms
       ✓ a DONE run gets no row 2556ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2686ms
   ✓ bkit workflows input (10)
     ✓ a run with no issue holds the prompt alone 448ms
> [bkit] TRUNCATED HERE — 74 lines omitted. Dropped content was NOT read.
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 346ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 507ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 302ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
   ✓ test-round completion evidence (3)
     ✓ finishes validated CI evidence rounds without local clamp records 457ms
     ✓ finishes a CI round only with its own failed job count 389ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 344ms
     ✓ done --group writes group on the row 324ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 414ms
     ✓ reports a failed commit with exit 8 without writing the row 460ms
     ✓ a failed commit leaves no row staged in the index 542ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 800ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 718ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 641ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 493ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 803ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 492ms
     ✓ --ref reads the status file as committed on that ref, not from disk 390ms
     ✓ --ref exits 3 when the ref does not carry the status file 449ms
     ✓ fails on a placeholder left in the artifact 380ms
     ✓ fails when the row's verdict differs from the artifact's 348ms
     ✓ fails on a missing artifact 307ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 373ms
   ✓ bkit steps finish (21)
     ✓ fills <done> from the artifact's first DONE line, else the fallback 475ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 701ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1357ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 723ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 323ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 705ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 596ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 446ms
     ✓ --attempt-of checks the row carries the derived counter 609ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
> [bkit] TRUNCATED HERE — 58 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 830ms
     ✓ a step that is not a code step never runs bkit:generate 623ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1341ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1829ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1331ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1325ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1394ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1151ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 737ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1308ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 1013ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1005ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 888ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1337ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1141ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1691ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (262 tests) 110900ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1411ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 308ms
   ✓ Darwin helper clock identity (5)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ runs local gates only after current-generation remediation or soak 1240ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 526ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 1044ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 667ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 714ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 499ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 1783ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 651ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 407ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 927ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 1213ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 697ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 462ms
     ✓ PASS is 0 failures with or without reports 935ms
     ✓ clears a previous attempt's reports before the gate runs 986ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 945ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 1140ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1331ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 1071ms
     ✓ numbers runs within the workflow's active run and per step 1764ms
     ✓ tests run --file records the tested snapshot on its test-run row 672ms
     ✓ a FAIL test-run row records each failing case as file and name 969ms
     ✓ a PASS test-run row records no failed tests 2166ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 681ms
     ✓ without --file no row is written and the output carries row null 705ms
   ✓ bkit tests run --changed-since (19)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ an empty selection whose raw log cannot be written records no PASS 778ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1843ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1951ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1644ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1081ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1335ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1433ms
     ✓ a deleted file that no file mentions passes and the log says so 1006ms
     ✓ a failed importer search runs the whole check 1188ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1088ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 676ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 1030ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 675ms
     ✓ a failing required push gate leaves the failed marker 663ms
     ✓ uncommitted code blocks the receipt until it is committed 1436ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 1163ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 615ms
     ✓ a planned test absent from a loaded report is a missing gap 798ms
     ✓ a file that fails to load is a red of kind red-not-loaded 1108ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 775ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 914ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 567ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 938ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 903ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 1046ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 1115ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1109ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ green with no gaps prints verdict PASS and an empty gaps 783ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1158ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 887ms
     ✓ green: lists each gap kind, with the runner output 1092ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1636ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 541ms
       ✓ green clears an exception-only task from a human commit 397ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 350331ms
   ✓ ship feature reconciliation wiring (2)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1962ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 2560ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 3351ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1966ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 1475ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ design installs dependencies like build and debug 1516ms
     ✓ plan installs dependencies like build and debug 1692ms
     ✓ design stops on a failed install (5) 1753ms
     ✓ plan stops on a failed install (5) 1368ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 989ms
     ✓ tracks origin/feat/{fid} when only the remote has it 2177ms
     ✓ fails without minting when origin cannot be reached 477ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 1342ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1607ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 2774ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1916ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 3708ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 3030ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1933ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 3784ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 4006ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 3909ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 3822ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 4463ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 4494ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ build: a submodule with a changed commit survives resume 5116ms
     ✓ build: a submodule with an inner edit survives resume 4802ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 3754ms
     ✓ build: a staged edit outside the record never rides into the carry commit 3581ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 3463ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 3038ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 3603ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 649ms
> [bkit] TRUNCATED HERE — 47 lines omitted. Dropped content was NOT read.
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 392ms
     ✓ openDecision gate ignores a Gate line below the header 374ms
   ✓ bkit workflows fail (47)
     ✓ writes workflow-failed, releases its lock, and reports no handover 391ms
     ✓ aborts a rebase only when one is in progress 836ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 765ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 830ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 444ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 361ms
     ✓ --max-exceeded says a handover is due without any sentinel 326ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 458ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 389ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 438ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 782ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 786ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 636ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 706ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 637ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 659ms
     ✓ skips an error file in the log folder that is a directory 559ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 655ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 574ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 635ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 343ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 529ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 467ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 665ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 395ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 453ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 551ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 394ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 580ms
     ✓ a debug run in SOAK mode always needs a handover 358ms
   ✓ bkit workflows close (26)
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 1021ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 976ms
     ✓ an unwritable stats path is logged and never fails the close 1023ms
     ✓ appends the completeness row before the workflow-done row 1266ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 1279ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 1054ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1680ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 978ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 791ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 780ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 663ms
     ✓ --number without --outbox is a usage error 695ms
     ✓ --flush is ship only 326ms
   ✓ bkit workflows handover (61)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 354ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 312ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1737ms
     ✓ --flush with nothing to record commits and pushes nothing 1113ms
     ✓ --flush carries the named worktree's logs into the dev commit 1949ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2667ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3181ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3356ms
     ✓ closePr titles the PR by the record it carries 3401ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 17830ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 5091ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 7015ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3903ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3737ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3105ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3983ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 4128ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 5707ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 16103ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3449ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3440ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 5933ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 4163ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2413ms
     ✓ a close that landed releases the lock 3162ms
     ✓ removes the worktree before it releases the lock 3003ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 301ms
   ✓ --post on fail / links (4)
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 305ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 641ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 301ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 3559ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2916ms
       ✓ a run closed by workflow-failed keeps no parked copy 3335ms
       ✓ a run closed by workflow-done keeps no parked copy 2562ms
       ✓ a FAILED run gets no row 3027ms
       ✓ a DONE run gets no row 2765ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2637ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 444ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ --summary prints the file and keeps a copy in --outbox 688ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 853ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 302ms
     ✓ a folder outside the outbox sessions folder is kept 310ms
   ✓ bkit workflows start — the run's progress link (3)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ .husky/pre-push: empty stdin → gates still run 828ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 678ms
     ✓ .bkit/templates/.husky/pre-push: first and last lines name the log 537ms
     ✓ .bkit/templates/.husky/pre-push: the hook body runs once 761ms
     ✓ .husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 458ms
     ✓ .husky/pre-push: first and last lines name the log 586ms
     ✓ .husky/pre-push: the hook body runs once 505ms
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 1029ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 1338ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 794ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 826ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 737ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 1005ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 872ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 662ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 553ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 1089ms
     ✓ .husky/pre-push: a gate fails → no disk prune 709ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 732ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 1063ms
     ✓ a stale register stops the push before any gate runs 660ms
     ✓ bkit check fails → the push stops before any gate runs 686ms
     ✓ the dependency audit runs before any gate, when its script is present 1326ms
     ✓ no dependency-audit script → skipped, the gates still run 658ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 934ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 1210ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 1221ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 921ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 1316ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 1499ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 1267ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 1010ms
   ✓ graphify register pre-push gate (18)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ branch with an open PR into dev, register current → push goes on 679ms
     ✓ branch with no open PR → no check, push goes on 777ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 794ms
     ✓ branch with an open PR, graphify not installed → loud NOT-checked warning naming the PR 519ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 1169ms
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ trusted .envrc → the gate sees its variables 1882ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 585ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 1081ms
     ✓ untrusted .envrc still prints the direnv allow line 635ms
     ✓ no .envrc → no direnv call 1059ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 2793ms
     ✓ gh not on PATH → warns, gates run for both hook copies 2475ms
     ✓ base fetch fails → warns, gates run 3496ms
     ✓ dev push → no PR lookup 2625ms
     ✓ min push of a conflicting PR → blocked 3826ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 2500ms
     ✓ saves the failed job count without the capstone job 767ms
     ✓ a CI selection keeps the failed job names, capstone left out 1566ms
     ✓ counts the capstone job when it is the only failed job 675ms
     ✓ saves no failed job count when no job failed 680ms
     ✓ counts fallback evidence jobs without the capstone job 404ms
     ✓ rejects ambiguous cross-repository and malformed attempt references 321ms
     ✓ filters branch and PR discovery by configured workflow and exact head 1386ms
     ✓ freezes explicit workflow run attempt and all failed job pages 1031ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1650ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 2553ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 2320ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 2490ms
     ✓ checks the named repository base and fails closed on missing evidence 1151ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 1060ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 1142ms
     ✓ rejects MCP capstone jobs belonging to another run 1870ms
     ✓ accepts a green capstone at the head (exit 0) and says so 308ms
     ✓ --fetch refreshes origin/<branch> before gating 1115ms
     ✓ exit 12 failed steps (10)
       ✓ a job that concluded 'timed_out' with no failed step is {job}/ and unregenerable 415ms
       ✓ a job that concluded 'cancelled' with no failed step is {job}/ and unregenerable 467ms
       ✓ a timed-out step counts as failed 362ms
       ✓ bkit.testing.ciGenerated adds steps to the floor 552ms
       ✓ refusals other than a failed run carry no failed steps 503ms
     ✓ --repo scopes --pr resolution (2)
       ✓ reads the head from the named repo, not the checkout's own PR 861ms
     ✓ tells an API error (20) from no run (10) 344ms
     ✓ config (5)
       ✓ a configured capstone that is a job in the run passes; one that is not is absent (13) 344ms
     ✓ --capstone-only (ship post-merge) (6)
       ✓ a failed run whose capstone passed passes: other jobs do not count 351ms
       ✓ a run still in progress whose capstone already passed passes 311ms
       ✓ a cancelled capstone is 15; a completed run without the capstone is 13 899ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
       ✓ bookkeeping-only commits on a green head pass without CI at the head 1389ms
       ✓ a source change past the validated head refuses (17) and names the path 2214ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 1077ms
       ✓ --validated without --month / --fid is a usage error (2) 676ms
       ✓ a validated sha that is not an ancestor refuses (17) 455ms
   ✓ bkit runs mirror (18)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 608ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 1727ms
     ✓ a failed re-trigger push names the cause in the log 1667ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 2297ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 3214ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 1443ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 879ms
     ✓ gh-error: every poll errored 685ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 1318ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 1400ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 752ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1336ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ CLI: --poll-result=found is not a dispatch flag: a turn loop records what it saw with runs handoff 673ms
     ✓ CLI: --attempts=3 is not a dispatch flag: a turn loop records what it saw with runs handoff 522ms
     ✓ CLI: --all-errored is not a dispatch flag: a turn loop records what it saw with runs handoff 513ms
     ✓ CLI: --retriggered is not a dispatch flag: a turn loop records what it saw with runs handoff 526ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 1657ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1417ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 694ms
     ✓ re-trigger on dev only uses the record of its own FID 838ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 928ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ exits 1 when the PR head cannot be read, 80 when gh needs auth 400ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 362ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 528ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 462ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 441ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 761ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 769ms
     ✓ debug: a failure test run is a failed run 1163ms
     ✓ debug: a timed_out test run is a failed run 761ms
     ✓ debug: a startup_failure test run is a failed run 652ms
     ✓ debug: a test run still in progress or cancelled is not returned 692ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 819ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 861ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 2085ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 513ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 524ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 622ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 670ms
     ✓ --file and --step go together 1486ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 3360ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 1470ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 834ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 819ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 1228ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 981ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 779ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 898ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 2746ms
     ✓ vitest — with no report path the test file is left as it was 1966ms
     ✓ a run naming files of two kinds is refused as a usage error 1291ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1834ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1432ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 763ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 1013ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30976ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (26 tests) 34459ms
   ✓ unchanged failed-file diagnosis (8)
     ✓ diagnostic comparison preserves an explicit original file during class fallback 3981ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 1903ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 4407ms
     ✓ diagnostic comparison runs each unchanged failed file once 1593ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 994ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2082ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1477ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 2113ms
   ✓ bkit tests base (18)
     ✓ reports all from a local run at the merge-base 1234ms
     ✓ a failing file absent at the base commit is the branch's 533ms
     ✓ no JUnit report reads unknown 318ms
     ✓ an undeclared bkit:test:file reads unknown 842ms
     ✓ a failed base install reads unknown and removes the worktree 611ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 786ms
     ✓ copies the worktreeCopy entries into the base checkout 698ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a CI run that cannot settle the base falls back to the local run 3993ms
     ✓ a pull_request-event CI run at the base sha does not settle none 856ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 749ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 565ms
     ✓ the base test run does not inherit the hooks-off git config 607ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 769ms
     ✓ refuses a code conflict and aborts the rebase on the spot 675ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1514ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 664ms
     ✓ produces byte-identical output to merge=union 1569ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 923ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1368ms
     ✓ refuses a lockfile whose regenerate command fails 943ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 985ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1369ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 811ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 964ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1022ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1542ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 724ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 614ms
       ✓ runs (0) with the landed path count once dev moved 1061ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 585ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1139ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1962ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2921ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 771ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1426ms
     ✓ --mode=abort pushes when the branch has no open PR 1228ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 1022ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 715ms
     ✓ --open-pr carries the MCP answer and skips gh 864ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 2208ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1696ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3932ms
     ✓ skip-ci HEAD on the replay is refused 1265ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2696ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 838ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1810ms
     ✓ a fetch that fails exits 10 711ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 607ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 563ms
     ✓ scan-diff attributes deletion to its old test ins… 589ms
     ✓ scan-diff consumes each moved assertion once and … 663ms
     ✓ scan-diff does not match identical assertions fro… 610ms
     ✓ scan-diff does not match the same leaf test name … 536ms
     ✓ scan-diff does not match a same-named test with d… 567ms
     ✓ scan-diff does not match a same-named test with c… 579ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 643ms
     ✓ --paths with no match exits 1 823ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 569ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 778ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 794ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1111ms
     ✓ scan-diff ignores a removed comment in a test file 1023ms
     ✓ scan-diff ignores an assertion moved within the file 941ms
     ✓ scan-diff still reports a removed assertion 818ms
     ✓ scan-diff reports an assertion re-added only outside the test file 868ms
     ✓ scan-diff finds an added pytest mark skip 1007ms
     ✓ scan-diff finds an added unittest skip 950ms
     ✓ scan-diff finds an added bare skip call 1079ms
     ✓ scan-diff ignores a quoted skip in a documentation file 973ms
     ✓ scan-diff ignores a marker literal in a non-test source file 779ms
     ✓ scan-diff ignores an assertion whose expectation changed 679ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 795ms
     ✓ scan-diff reports a deleted test file 1048ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 726ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 5674ms
     ✓ publishes local code with a CI running head before bookkeeping 5691ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 7986ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3649ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2549ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1994ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 3017ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1955ms
     ✓ --merge-docs skips an empty bkit:generate script 1360ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1085ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2260ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2052ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 2836ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1869ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 3642ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1116ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 709ms
     ✓ exits 10 when the fetch fails 594ms
     ✓ refuses --merge-docs with --head, and an unknown --head 784ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 1134ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1382ms
     ✓ a failed install stops ship (16) 1250ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1341ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1048ms
     ✓ exits 10 when the fetch fails 1028ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 680ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2406ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2464ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2065ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1418ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 4971ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 656ms
     ✓ reports undeclared and runs nothing with an empty script 519ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 826ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 724ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 533ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ keeps published build completion and PR links in one terminal comment 10490ms
     ✓ continues after the prepared completion source disappears 5261ms
     ✓ records preparation and session association failures despite successful delivery 4900ms
     ✓ associates startup and run across restart or starts fresh safely 5871ms
     ✓ keeps successive phase runs separate in adopted and worktree execution 18657ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts (71 tests) 117420ms
   ✓ bkit-cloud.yml ctx step — extracted bash (#363) (47)
     ✓ dev path — FID recovery + success/failure routing (T3, T4) (3)
       ✓ dev CI failure dispatches debug with FID recovered from the squash-merge commit scope 3948ms
       ✓ dev CI success is a no-op — skip=true, no dispatch, no counter write 394ms
       ✓ a non-conventional squash subject (no scope) fails safe — no-op, no dispatch, no crash 2326ms
     ✓ T16: a Linear-shaped commit scope (bar-123-slug) under the linear tracker dispatches 3050ms
     ✓ T16: a Jira-shaped commit scope under the github tracker has no issue — no dispatch 3295ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
       ✓ refuses to dispatch uncounted when package.json cannot be read 1042ms
       ✓ 4 dev-dispatch rows with the SAME headSha count as ONE cycle — cap not tripped 2162ms
       ✓ 4 DISTINCT failed headShas exhaust the default cap (2 + 2) — 5th dispatch no-ops with an operator-review notice 2469ms
       ✓ the set debug limits size the cap; an invalid limit takes its default of 2 3859ms
     ✓ fix/** is not a routed surface (3)
       ✓ a fix/ branch reaching the ctx step (CI success) no-ops — no dispatch, no counter row 1890ms
       ✓ a fix/ branch reaching the ctx step (CI failure) no-ops — no dispatch, no counter row 1874ms
     ✓ feat/** path — FID recovery + cap exemption (T13, H1 regression) (6)
       ✓ T13/H1: a marker-less feat/** PR recovers the FULL FID slug from the branch (not truncated to '363') 3164ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
       ✓ F3: a non-FID-shaped branch (feat/renovate-bump) no-ops cleanly instead of aborting the step 1613ms
       ✓ an issue-less marker resolves no issue — the step no-ops (/bkit-auto stays issue-only) 1620ms
       ✓ feat/** failure dispatches debug and is NOT subject to the dispatch cap 2175ms
     ✓ feat/** path — build-still-running guard (5)
       ✓ a build started minutes ago with no workflow-done no-ops the failure dispatch 2754ms
       ✓ a build started minutes ago with no workflow-done no-ops the success dispatch 3575ms
       ✓ a build whose newest row is over 30 min old is abandoned — dispatch proceeds 2660ms
       ✓ a finished build (workflow-done after workflow-started) does not block dispatch 2623ms
       ✓ a branch with no status.jsonl dispatches as before 2070ms
     ✓ M1 regression: an unparseable status.jsonl fails CLOSED (refuses to dispatch), not open 2589ms
     ✓ T17: a counter write that cannot land on origin/dev fails closed — skip=true, no phase/arg emitted 4278ms
     ✓ kill switch: bkit:auto revoked on the issue halts the dev dispatch even with cap budget remaining 3281ms
     ✓ stale-run guard: a dev CI run whose head_sha is not the latest completed CI head no-ops 4205ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ Debug CI evidence sequence (8)
     ✓ finishes local-only rounds through the actual Debug Step 3 commands 9126ms
     ✓ records the failed job count and reads an uncounted local round as unknown 9516ms
     ✓ finishes replacement CI evidence with the unchanged debug run number 5568ms
     ✓ finishes the first CI evidence round of the second debug run 3284ms
> [bkit] TRUNCATED HERE — 69 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1025ms
     ✓ counts files committed since --base 561ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1433ms
     ✓ runs nothing and exits 0 when no file changed 431ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 1017ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ prMarker writes a FID-only marker with github wired and no issue 331ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 346ms
     ✓ retries a failed create once, and exits 5 when it fails twice 400ms
     ✓ exits 5 when the open-PR probe errors 313ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 355ms
     ✓ prs open still opens against any other base 376ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ --number reads one PR, mergeable included 358ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 469ms
     ✓ exits 4 when gh errors and 80 when it needs auth 688ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 440ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ takes an explicit --subject 373ms
     ✓ runs no merge when the PR is already MERGED 463ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 548ms
     ✓ prs merge refuses a PR whose base is main 377ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 440ms
     ✓ prs merge refuses when the PR base is unknown 388ms
     ✓ prs merge reads the base from the one pr view it already makes 499ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ asks gh to refresh the PR head server-side 482ms
     ✓ exits 80 when gh needs auth, and logs the MCP tool for the fallback 393ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 355ms
     ✓ never reads dev's required checks without --only-if-required 383ms
   ✓ bkit prs update-branch --only-if-required (6)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 421ms
     ✓ is not green when a check failed, naming it (exit 1) 423ms
     ✓ counts an unfinished check run and a PENDING commit status as pending 511ms
     ✓ is not green on an empty rollup (total 0) 304ms
     ✓ treats NEUTRAL and SKIPPED conclusions as passing 469ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 581ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 326ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts (23 tests) 54992ms
   ✓ tests lock through a consumer's wrapped gate (15)
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ tests run exits 4 naming the queue folder when a regular file blocks it 1012ms
     ✓ tests run with --lock-wait-s=0 exits 81 at once against a held lock 1922ms
     ✓ a gate that itself exits 75 is a FAIL verdict, not a lock wait 1734ms
     ✓ the gate runs with BKIT_TEST_WORKERS and LOCAL_STACK_LOCK_OWNER_tests set, and a nested run --lock tests inside it does not wait 1799ms
   ✓ bkit tests helper progress (2)
> [bkit] TRUNCATED HERE — 442 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 158 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 155 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 206 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 172 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 176 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 457 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 162 lines omitted. Dropped content was NOT read.
     ✓ gh exit 1 (gh: Not Found (HTTP 404)) -> not-found 422ms
     ✓ gh exit 1 (gh: Bad credentials (HTTP 401)) -> auth 426ms
     ✓ gh exit 1 (error connecting to api.github.com) -> network 456ms
     ✓ gh exit 4 (To get started with GitHub CLI, please run:  gh auth login) -> auth 458ms
     ✓ fetches the issue and its comments as GitHub returns them 471ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 448ms
     ✓ invalidates missing corrupt and unsupported progress cache 1200ms
     ✓ contains cache read and write failures as standalone degradation 721ms
     ✓ uses legacy receipts and contains receipt failures 575ms
     ✓ skips issue-less runs and tracker none 319ms
     ✓ records an engine-action row and skips the same key + body on a re-run 526ms
     ✓ a recent identical comment counts as done (the final close comment) 441ms
     ✓ a failed post reports done false with the reason and never leaks a token 484ms
   ✓ label writes (4)
     ✓ github: reads names; POSTs the added labels as JSON, DELETEs each removed one 727ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ github: a recent comment carrying the same marker hash is done 482ms
     ✓ a different marker hash posts 463ms
     ✓ a status.jsonl write that fails after the post is done with a warning, never done false 399ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (103 tests) 47638ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 758ms
     ✓ names each net-new and worsened finding in the log and the JSON 869ms
     ✓ fails on a net score rise with no net count change 715ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 517ms
     ✓ treats a net score at or below 0.001 as float noise 753ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 566ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 361ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 502ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 522ms
     ✓ exits 4 on a dropped net field instead of silently passing 571ms
     ✓ exits 4 on no summary instead of silently passing 640ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 825ms
   ✓ bkit ci slop — real slop-scan (4)
     ✓ a genuinely new finding fails the gate 1010ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1530ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 823ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ explicit globs can select ignored prose and nested checkout files 493ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 406ms
     ✓ fails (exit 1) when vale reports alerts 436ms
     ✓ exits 6 on a vale runtime error 472ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 391ms
     ✓ falls back to vale sync when the main worktree has none 433ms
     ✓ fails when vale sync cannot restore the required styles 439ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 581ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
   ✓ bkit ci min-push (44)
     ✓ exits 0 when every changed file is a plan log or a ledger 329ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 528ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 489ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 387ms
> [bkit] TRUNCATED HERE — 64 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 47 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 161 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-3.md
[bkit-install] write: .claude/agents/bkit-design-generate.md
[bkit-install] write: .claude/agents/bkit-design-organise.md
[bkit-install] write: .claude/agents/bkit-design-review-1.md
[bkit-install] write: .claude/agents/bkit-design-review-2.md
[bkit-install] write: .claude/agents/bkit-design-spike.md
[bkit-install] write: .claude/agents/bkit-design-update.md
[bkit-install] write: .claude/agents/bkit-plan-generate.md
[bkit-install] write: .claude/agents/bkit-plan-review-1.md
[bkit-install] write: .claude/agents/bkit-plan-review-2.md
[bkit-install] write: .claude/agents/bkit-plan-scope-check.md
[bkit-install] write: .claude/agents/bkit-plan-update.md
[bkit-install] write: .claude/agents/bkit-ship-conflict-resolve.md
[bkit-install] write: .claude/agents/bkit-ship-deferred-sweep.md
[bkit-install] write: .claude/agents/bkit-ship-update-docs.md
[bkit-install] write: .claude/agents/bkit-utility-compress-markdown.md
[bkit-install] write: .claude/agents/bkit-utility-update-decisions.md
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
[bkit-install] write: .claude/agents/bkit-utility-update-tracker.md
[bkit-install] claude: CLAUDE.md
[bkit-install] claude: .claude/settings.json
[bkit-install] claude: .claude/hooks/bkit-preflight.sh
[bkit-install] claude: .claude/hooks/bkit-gateguard.cjs
[bkit-install] claude: .claude/hooks/bkit-readguard.cjs
[bkit-install] claude: .claude/hooks/bkit-guardrails.cjs
[bkit-install] claude: .mcp.json
[bkit-install] claude: .claude/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] write: .cursor/commands/bkit-auto.md
[bkit-install] write: .cursor/commands/bkit-build.md
[bkit-install] write: .cursor/commands/bkit-debug.md
[bkit-install] write: .cursor/commands/bkit-design.md
[bkit-install] write: .cursor/commands/bkit-plan.md
[bkit-install] write: .cursor/commands/bkit-ship.md
[bkit-install] write: .cursor/agents/bkit-audit-generate.md
[bkit-install] write: .cursor/agents/bkit-build-challenge-1.md
[bkit-install] write: .cursor/agents/bkit-build-challenge-2.md
[bkit-install] write: .cursor/agents/bkit-build-install-skills.md
[bkit-install] write: .cursor/agents/bkit-build-plan-convert.md
[bkit-install] write: .cursor/agents/bkit-build-plan-current.md
[bkit-install] write: .cursor/agents/bkit-build-plan-gaps-remediate.md
[bkit-install] write: .cursor/agents/bkit-build-plan-tasks.md
[bkit-install] write: .cursor/agents/bkit-build-plan-tests.md
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-3.md
[bkit-install] write: .cursor/agents/bkit-design-generate.md
[bkit-install] write: .cursor/agents/bkit-design-organise.md
[bkit-install] write: .cursor/agents/bkit-design-review-1.md
[bkit-install] write: .cursor/agents/bkit-design-review-2.md
[bkit-install] write: .cursor/agents/bkit-design-spike.md
[bkit-install] write: .cursor/agents/bkit-design-update.md
[bkit-install] write: .cursor/agents/bkit-plan-generate.md
[bkit-install] write: .cursor/agents/bkit-plan-review-1.md
[bkit-install] write: .cursor/agents/bkit-plan-review-2.md
[bkit-install] write: .cursor/agents/bkit-plan-scope-check.md
[bkit-install] write: .cursor/agents/bkit-plan-update.md
[bkit-install] write: .cursor/agents/bkit-ship-conflict-resolve.md
[bkit-install] write: .cursor/agents/bkit-ship-deferred-sweep.md
[bkit-install] write: .cursor/agents/bkit-ship-update-docs.md
[bkit-install] write: .cursor/agents/bkit-utility-compress-markdown.md
[bkit-install] write: .cursor/agents/bkit-utility-update-decisions.md
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
[bkit-install] write: .cursor/agents/bkit-utility-update-tracker.md
[bkit-install] cursor: .cursor/hooks.json
[bkit-install] cursor: .cursor/hooks/bkit-preflight.sh
[bkit-install] cursor: .cursor/rules/bkit-rules.mdc
[bkit-install] cursor: .cursor/hooks/bkit-guardrails.cjs
[bkit-install] cursor: .cursor/hooks/bkit-gateguard.cjs
[bkit-install] cursor: .cursor/hooks/bkit-readguard.cjs
[bkit-install] cursor: .cursor/mcp.json
[bkit-install] cursor: .cursor/cli.json
[bkit-install] cursor: .cursor/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] write: .codex/agents/bkit-audit-generate.toml
[bkit-install] write: .codex/agents/bkit-build-challenge-1.toml
[bkit-install] write: .codex/agents/bkit-build-challenge-2.toml
[bkit-install] write: .codex/agents/bkit-build-install-skills.toml
[bkit-install] write: .codex/agents/bkit-build-plan-convert.toml
[bkit-install] write: .codex/agents/bkit-build-plan-current.toml
[bkit-install] write: .codex/agents/bkit-build-plan-gaps-remediate.toml
[bkit-install] write: .codex/agents/bkit-build-plan-tasks.toml
[bkit-install] write: .codex/agents/bkit-build-plan-tests.toml
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-3.toml
[bkit-install] write: .codex/agents/bkit-design-generate.toml
[bkit-install] write: .codex/agents/bkit-design-organise.toml
[bkit-install] write: .codex/agents/bkit-design-review-1.toml
[bkit-install] write: .codex/agents/bkit-design-review-2.toml
[bkit-install] write: .codex/agents/bkit-design-spike.toml
[bkit-install] write: .codex/agents/bkit-design-update.toml
[bkit-install] write: .codex/agents/bkit-plan-generate.toml
[bkit-install] write: .codex/agents/bkit-plan-review-1.toml
[bkit-install] write: .codex/agents/bkit-plan-review-2.toml
[bkit-install] write: .codex/agents/bkit-plan-scope-check.toml
[bkit-install] write: .codex/agents/bkit-plan-update.toml
[bkit-install] write: .codex/agents/bkit-ship-conflict-resolve.toml
[bkit-install] write: .codex/agents/bkit-ship-deferred-sweep.toml
[bkit-install] write: .codex/agents/bkit-ship-update-docs.toml
[bkit-install] write: .codex/agents/bkit-utility-compress-markdown.toml
[bkit-install] write: .codex/agents/bkit-utility-update-decisions.toml
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
[bkit-install] write: .codex/agents/bkit-utility-update-tracker.toml
[bkit-install] write: .agents/skills/bkit-auto/SKILL.md
[bkit-install] write: .agents/skills/bkit-build/SKILL.md
[bkit-install] write: .agents/skills/bkit-debug/SKILL.md
[bkit-install] write: .agents/skills/bkit-design/SKILL.md
[bkit-install] write: .agents/skills/bkit-plan/SKILL.md
[bkit-install] write: .agents/skills/bkit-ship/SKILL.md
[bkit-install] codex: .codex/hooks.json
[bkit-install] codex: .codex/hooks/bkit-gateguard.cjs
[bkit-install] codex: .codex/hooks/bkit-readguard.cjs
[bkit-install] codex: .codex/hooks/bkit-rules.cjs
[bkit-install] codex: .codex/hooks/bkit-guardrails.cjs
[bkit-install] codex: .codex/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-update.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[bkit-install] antigravity: .agents/plugins/bkit/plugin.json
[bkit-install] antigravity: GEMINI.md
[bkit-install] antigravity: .agents/plugins/bkit/hooks.json
[bkit-install] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[bkit-install] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[bkit-install] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[bkit-install] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs
[bkit-install] write version pin: .bkit/version (6.2.0)
[bkit-install] Running core payload pass
[bkit-install] Running bkit docs pass
[bkit-install] Running template copies pass
[bkit-install] claude: .claude/hooks/bkit-gateguard.cjs
[bkit-install] claude: .claude/hooks/bkit-guardrails.cjs
[bkit-install] claude: .claude/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] cursor: .cursor/hooks/bkit-guardrails.cjs
[bkit-install] cursor: .cursor/hooks/bkit-gateguard.cjs
[bkit-install] cursor: .cursor/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] codex: .codex/hooks/bkit-gateguard.cjs
[bkit-install] codex: .codex/hooks/bkit-guardrails.cjs
[bkit-install] codex: .codex/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[bkit-install] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs
[bkit-install] write version pin: .bkit/version (6.2.0)

stdout | .bkit/core/engine/install/modules/core.integration.test.ts > shared hook behaviour footprint (fresh install and upgrade) > upgrades shipped registrations without dropping consumer hook groups or permissions
[bkit-install] Running core payload pass
[bkit-install] core: .agents/context.md
[bkit-install] core: .agents/docs.md
[bkit-install] core: .agents/rules.md
[bkit-install] core: .agents/skills.md
[bkit-install] core: AGENTS.md
[bkit-install] core: docs/templates/bkit-audit-accessibility.md
[bkit-install] core: docs/templates/bkit-audit-adoption.md
[bkit-install] core: docs/templates/bkit-audit-agents.md
[bkit-install] core: docs/templates/bkit-audit-aio-seo.md
[bkit-install] core: docs/templates/bkit-audit-analytics.md
[bkit-install] core: docs/templates/bkit-audit-annotations.md
[bkit-install] core: docs/templates/bkit-audit-app-performance.md
[bkit-install] core: docs/templates/bkit-audit-app-store.md
[bkit-install] core: docs/templates/bkit-audit-architecture.md
[bkit-install] core: docs/templates/bkit-audit-ci-performance.md
[bkit-install] core: docs/templates/bkit-audit-config.md
[bkit-install] core: docs/templates/bkit-audit-cost.md
[bkit-install] core: docs/templates/bkit-audit-coverage.md
[bkit-install] core: docs/templates/bkit-audit-database.md
[bkit-install] core: docs/templates/bkit-audit-dead-code.md
[bkit-install] core: docs/templates/bkit-audit-deferrals.md
[bkit-install] core: docs/templates/bkit-audit-dependencies.md
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
[bkit-install] core: docs/templates/bkit-audit-issues.md
[bkit-install] core: docs/templates/bkit-audit-llm.md
[bkit-install] core: docs/templates/bkit-audit-logs.md
[bkit-install] core: docs/templates/bkit-audit-models.md
[bkit-install] core: docs/templates/bkit-audit-privacy.md
[bkit-install] core: docs/templates/bkit-audit-prompts.md
[bkit-install] core: docs/templates/bkit-audit-red-team.md
[bkit-install] core: docs/templates/bkit-audit-reliability.md
[bkit-install] core: docs/templates/bkit-audit-repo.md
[bkit-install] core: docs/templates/bkit-audit-security.md
[bkit-install] core: docs/templates/bkit-audit-slop.md
[bkit-install] core: docs/templates/bkit-audit-testing.md
[bkit-install] core: docs/templates/bkit-audit-usability.md
[bkit-install] core: docs/templates/bkit-plan.md
[bkit-install] core: .gitignore
[bkit-install] core: .gitattributes
[bkit-install] core: .bkit/.env.example
[bkit-install] Running bkit docs pass
[bkit-install] core: .bkit/authoring.md
[bkit-install] core: .bkit/cloud.md
[bkit-install] core: .bkit/cli.md
[bkit-install] core: .bkit/comparison.md
[bkit-install] core: .bkit/install.md
[bkit-install] core: .bkit/jsonl.md
[bkit-install] core: .bkit/LICENSE.md
[bkit-install] core: .bkit/pipeline.md
[bkit-install] core: .bkit/providers.md
[bkit-install] core: .bkit/prompts.md
[bkit-install] core: .bkit/router.md
[bkit-install] core: .bkit/templates.md
[bkit-install] core: .bkit/trackers.md
[bkit-install] core: .bkit/workflows.md
[bkit-install] core: .bkit/README.md
[bkit-install] Running template copies pass
[bkit-install] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-install] template added: .bkit/templates/.cursor/Dockerfile
[bkit-install] template added: .bkit/templates/.cursor/environment.json
[bkit-install] template added: .bkit/templates/.cursor/settings.json
[bkit-install] template added: .bkit/templates/.envrc
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml
[bkit-install] template added: .bkit/templates/.github/dependabot.yml
[bkit-install] template added: .bkit/templates/.github/renovate.json5
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-install] template added: .bkit/templates/.graphifyignore
[bkit-install] template added: .bkit/templates/.husky/pre-commit
[bkit-install] template added: .bkit/templates/.husky/pre-push
[bkit-install] template added: .bkit/templates/.oxlintrc.json
[bkit-install] template added: .bkit/templates/.serena/project.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-install] template added: .bkit/templates/.vale.ini
[bkit-install] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-install] template added: .bkit/templates/context/bkit-expo.md
[bkit-install] template added: .bkit/templates/context/bkit-github.md
[bkit-install] template added: .bkit/templates/context/bkit-inngest.md
[bkit-install] template added: .bkit/templates/context/bkit-maestro.md
[bkit-install] template added: .bkit/templates/context/bkit-playwright.md
[bkit-install] template added: .bkit/templates/context/bkit-resend.md
[bkit-install] template added: .bkit/templates/context/bkit-sentry.md
[bkit-install] template added: .bkit/templates/context/bkit-serena.md
[bkit-install] template added: .bkit/templates/context/bkit-stripe.md
[bkit-install] template added: .bkit/templates/context/bkit-supabase.md
[bkit-install] template added: .bkit/templates/context/bkit-tavily.md
[bkit-install] template added: .bkit/templates/context/bkit-vercel.md
[bkit-install] template added: .bkit/templates/docs/architecture.md
[bkit-install] template added: .bkit/templates/docs/capabilities.md
[bkit-install] template added: .bkit/templates/docs/components.md
[bkit-install] template added: .bkit/templates/docs/data-schema.md
[bkit-install] template added: .bkit/templates/docs/deployments.md
[bkit-install] template added: .bkit/templates/docs/design.md
[bkit-install] template added: .bkit/templates/docs/noise.md
[bkit-install] template added: .bkit/templates/docs/observability.md
[bkit-install] template added: .bkit/templates/docs/security.md
[bkit-install] template added: .bkit/templates/docs/setup.md
[bkit-install] template added: .bkit/templates/docs/technology.md
[bkit-install] template added: .bkit/templates/docs/testing.md
[bkit-install] template added: .bkit/templates/lintstagedrc.example.json
[bkit-install] template added: .bkit/templates/prettierignore.example
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-install] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-install] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-install] template added: .bkit/templates/slop-scan.config.json
[bkit-install] payload link: .bkit/core
[bkit-install] payload link: .bkit/shared
[bkit-install] core: .bkit/allowlist.json
[bkit-install] core: package.json scripts added [bkit:gate:format, bkit:gate:min, bkit:gate:static, bkit:gate:static-unit, bkit:gate:install-static-unit-build, bkit:deps:outdated, bkit:deps:audit] — what a gate may run: .bkit/workflows.md § Local gate scripts
[bkit-install] core: added bkit.tracker, bkit.cloud, bkit.providers, bkit.testing, bkit.workflows, bkit.prompts, bkit.dependencies, bkit.advisories to package.json
[bkit-install] write: .claude/commands/bkit-auto.md
[bkit-install] write: .claude/commands/bkit-build.md
[bkit-install] write: .claude/commands/bkit-debug.md
[bkit-install] write: .claude/commands/bkit-design.md
[bkit-install] write: .claude/commands/bkit-plan.md
[bkit-install] write: .claude/commands/bkit-ship.md
[bkit-install] write: .claude/agents/bkit-audit-generate.md
[bkit-install] write: .claude/agents/bkit-build-challenge-1.md
[bkit-install] write: .claude/agents/bkit-build-challenge-2.md
[bkit-install] write: .claude/agents/bkit-build-install-skills.md
[bkit-install] write: .claude/agents/bkit-build-plan-convert.md
[bkit-install] write: .claude/agents/bkit-build-plan-current.md
[bkit-install] write: .claude/agents/bkit-build-plan-gaps-remediate.md
[bkit-install] write: .claude/agents/bkit-build-plan-tasks.md
[bkit-install] write: .claude/agents/bkit-build-plan-tests.md
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-3.md
[bkit-install] write: .claude/agents/bkit-design-generate.md
[bkit-install] write: .claude/agents/bkit-design-organise.md
[bkit-install] write: .claude/agents/bkit-design-review-1.md
[bkit-install] write: .claude/agents/bkit-design-review-2.md
[bkit-install] write: .claude/agents/bkit-design-spike.md
[bkit-install] write: .claude/agents/bkit-design-update.md
[bkit-install] write: .claude/agents/bkit-plan-generate.md
[bkit-install] write: .claude/agents/bkit-plan-review-1.md
[bkit-install] write: .claude/agents/bkit-plan-review-2.md
[bkit-install] write: .claude/agents/bkit-plan-scope-check.md
[bkit-install] write: .claude/agents/bkit-plan-update.md
[bkit-install] write: .claude/agents/bkit-ship-conflict-resolve.md
[bkit-install] write: .claude/agents/bkit-ship-deferred-sweep.md
[bkit-install] write: .claude/agents/bkit-ship-update-docs.md
[bkit-install] write: .claude/agents/bkit-utility-compress-markdown.md
[bkit-install] write: .claude/agents/bkit-utility-update-decisions.md
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
[bkit-install] write: .claude/agents/bkit-utility-update-tracker.md
[bkit-install] claude: CLAUDE.md
[bkit-install] claude: .claude/settings.json
[bkit-install] claude: .claude/hooks/bkit-preflight.sh
[bkit-install] claude: .claude/hooks/bkit-gateguard.cjs
[bkit-install] claude: .claude/hooks/bkit-readguard.cjs
[bkit-install] claude: .claude/hooks/bkit-guardrails.cjs
[bkit-install] claude: .mcp.json
[bkit-install] claude: .claude/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] write: .cursor/commands/bkit-auto.md
[bkit-install] write: .cursor/commands/bkit-build.md
[bkit-install] write: .cursor/commands/bkit-debug.md
[bkit-install] write: .cursor/commands/bkit-design.md
[bkit-install] write: .cursor/commands/bkit-plan.md
[bkit-install] write: .cursor/commands/bkit-ship.md
[bkit-install] write: .cursor/agents/bkit-audit-generate.md
[bkit-install] write: .cursor/agents/bkit-build-challenge-1.md
[bkit-install] write: .cursor/agents/bkit-build-challenge-2.md
[bkit-install] write: .cursor/agents/bkit-build-install-skills.md
[bkit-install] write: .cursor/agents/bkit-build-plan-convert.md
[bkit-install] write: .cursor/agents/bkit-build-plan-current.md
[bkit-install] write: .cursor/agents/bkit-build-plan-gaps-remediate.md
[bkit-install] write: .cursor/agents/bkit-build-plan-tasks.md
[bkit-install] write: .cursor/agents/bkit-build-plan-tests.md
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-3.md
[bkit-install] write: .cursor/agents/bkit-design-generate.md
[bkit-install] write: .cursor/agents/bkit-design-organise.md
[bkit-install] write: .cursor/agents/bkit-design-review-1.md
[bkit-install] write: .cursor/agents/bkit-design-review-2.md
[bkit-install] write: .cursor/agents/bkit-design-spike.md
[bkit-install] write: .cursor/agents/bkit-design-update.md
[bkit-install] write: .cursor/agents/bkit-plan-generate.md
[bkit-install] write: .cursor/agents/bkit-plan-review-1.md
[bkit-install] write: .cursor/agents/bkit-plan-review-2.md
[bkit-install] write: .cursor/agents/bkit-plan-scope-check.md
[bkit-install] write: .cursor/agents/bkit-plan-update.md
[bkit-install] write: .cursor/agents/bkit-ship-conflict-resolve.md
[bkit-install] write: .cursor/agents/bkit-ship-deferred-sweep.md
[bkit-install] write: .cursor/agents/bkit-ship-update-docs.md
[bkit-install] write: .cursor/agents/bkit-utility-compress-markdown.md
[bkit-install] write: .cursor/agents/bkit-utility-update-decisions.md
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
[bkit-install] write: .cursor/agents/bkit-utility-update-tracker.md
[bkit-install] cursor: .cursor/hooks.json
[bkit-install] cursor: .cursor/hooks/bkit-preflight.sh
[bkit-install] cursor: .cursor/rules/bkit-rules.mdc
[bkit-install] cursor: .cursor/hooks/bkit-guardrails.cjs
[bkit-install] cursor: .cursor/hooks/bkit-gateguard.cjs
[bkit-install] cursor: .cursor/hooks/bkit-readguard.cjs
[bkit-install] cursor: .cursor/mcp.json
[bkit-install] cursor: .cursor/cli.json
[bkit-install] cursor: .cursor/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-update.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[bkit-install] antigravity: .agents/plugins/bkit/plugin.json
[bkit-install] antigravity: GEMINI.md
[bkit-install] antigravity: .agents/plugins/bkit/hooks.json
[bkit-install] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[bkit-install] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[bkit-install] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[bkit-install] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs
[bkit-install] write version pin: .bkit/version (6.2.0)
[bkit-install] Running core payload pass
[bkit-install] Running bkit docs pass
[bkit-install] Running template copies pass
[bkit-install] claude: .claude/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] cursor: .cursor/bkit-cloud.md (generated — gitignored, holds resolved secrets)

stdout | .bkit/core/engine/install/modules/core.integration.test.ts > shared hook behaviour footprint (fresh install and upgrade) > upgrades a shipped Claude edit group without dropping a consumer hook inside it
[bkit-install] Running core payload pass
[bkit-install] core: .agents/context.md
[bkit-install] core: .agents/docs.md
[bkit-install] core: .agents/rules.md
[bkit-install] core: .agents/skills.md
[bkit-install] core: AGENTS.md
[bkit-install] core: docs/templates/bkit-audit-accessibility.md
[bkit-install] core: docs/templates/bkit-audit-adoption.md
[bkit-install] core: docs/templates/bkit-audit-agents.md
[bkit-install] core: docs/templates/bkit-audit-aio-seo.md
[bkit-install] core: docs/templates/bkit-audit-analytics.md
[bkit-install] core: docs/templates/bkit-audit-annotations.md
[bkit-install] core: docs/templates/bkit-audit-app-performance.md
[bkit-install] core: docs/templates/bkit-audit-app-store.md
[bkit-install] core: docs/templates/bkit-audit-architecture.md
[bkit-install] core: docs/templates/bkit-audit-ci-performance.md
[bkit-install] core: docs/templates/bkit-audit-config.md
[bkit-install] core: docs/templates/bkit-audit-cost.md
[bkit-install] core: docs/templates/bkit-audit-coverage.md
[bkit-install] core: docs/templates/bkit-audit-database.md
[bkit-install] core: docs/templates/bkit-audit-dead-code.md
[bkit-install] core: docs/templates/bkit-audit-deferrals.md
[bkit-install] core: docs/templates/bkit-audit-dependencies.md
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
[bkit-install] core: docs/templates/bkit-audit-issues.md
[bkit-install] core: docs/templates/bkit-audit-llm.md
[bkit-install] core: docs/templates/bkit-audit-logs.md
[bkit-install] core: docs/templates/bkit-audit-models.md
[bkit-install] core: docs/templates/bkit-audit-privacy.md
[bkit-install] core: docs/templates/bkit-audit-prompts.md
[bkit-install] core: docs/templates/bkit-audit-red-team.md
[bkit-install] core: docs/templates/bkit-audit-reliability.md
[bkit-install] core: docs/templates/bkit-audit-repo.md
[bkit-install] core: docs/templates/bkit-audit-security.md
[bkit-install] core: docs/templates/bkit-audit-slop.md
[bkit-install] core: docs/templates/bkit-audit-testing.md
[bkit-install] core: docs/templates/bkit-audit-usability.md
[bkit-install] core: docs/templates/bkit-plan.md
[bkit-install] core: .gitignore
[bkit-install] core: .gitattributes
[bkit-install] core: .bkit/.env.example
[bkit-install] Running bkit docs pass
[bkit-install] core: .bkit/authoring.md
[bkit-install] core: .bkit/cloud.md
[bkit-install] core: .bkit/cli.md
[bkit-install] core: .bkit/comparison.md
[bkit-install] core: .bkit/install.md
[bkit-install] core: .bkit/jsonl.md
[bkit-install] core: .bkit/LICENSE.md
[bkit-install] core: .bkit/pipeline.md
[bkit-install] core: .bkit/providers.md
[bkit-install] core: .bkit/prompts.md
[bkit-install] core: .bkit/router.md
[bkit-install] core: .bkit/templates.md
[bkit-install] core: .bkit/trackers.md
[bkit-install] core: .bkit/workflows.md
[bkit-install] core: .bkit/README.md
[bkit-install] Running template copies pass
[bkit-install] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-install] template added: .bkit/templates/.cursor/Dockerfile
[bkit-install] template added: .bkit/templates/.cursor/environment.json
[bkit-install] template added: .bkit/templates/.cursor/settings.json
[bkit-install] template added: .bkit/templates/.envrc
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml
[bkit-install] template added: .bkit/templates/.github/dependabot.yml
[bkit-install] template added: .bkit/templates/.github/renovate.json5
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-install] template added: .bkit/templates/.graphifyignore
[bkit-install] template added: .bkit/templates/.husky/pre-commit
[bkit-install] template added: .bkit/templates/.husky/pre-push
[bkit-install] template added: .bkit/templates/.oxlintrc.json
[bkit-install] template added: .bkit/templates/.serena/project.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-install] template added: .bkit/templates/.vale.ini
[bkit-install] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-install] template added: .bkit/templates/context/bkit-expo.md
[bkit-install] template added: .bkit/templates/context/bkit-github.md
[bkit-install] template added: .bkit/templates/context/bkit-inngest.md
[bkit-install] template added: .bkit/templates/context/bkit-maestro.md
[bkit-install] template added: .bkit/templates/context/bkit-playwright.md
[bkit-install] template added: .bkit/templates/context/bkit-resend.md
[bkit-install] template added: .bkit/templates/context/bkit-sentry.md
[bkit-install] template added: .bkit/templates/context/bkit-serena.md
[bkit-install] template added: .bkit/templates/context/bkit-stripe.md
[bkit-install] template added: .bkit/templates/context/bkit-supabase.md
[bkit-install] template added: .bkit/templates/context/bkit-tavily.md
[bkit-install] template added: .bkit/templates/context/bkit-vercel.md
[bkit-install] template added: .bkit/templates/docs/architecture.md
[bkit-install] template added: .bkit/templates/docs/capabilities.md
[bkit-install] template added: .bkit/templates/docs/components.md
[bkit-install] template added: .bkit/templates/docs/data-schema.md
[bkit-install] template added: .bkit/templates/docs/deployments.md
[bkit-install] template added: .bkit/templates/docs/design.md
[bkit-install] template added: .bkit/templates/docs/noise.md
[bkit-install] template added: .bkit/templates/docs/observability.md
[bkit-install] template added: .bkit/templates/docs/security.md
[bkit-install] template added: .bkit/templates/docs/setup.md
[bkit-install] template added: .bkit/templates/docs/technology.md
[bkit-install] template added: .bkit/templates/docs/testing.md
[bkit-install] template added: .bkit/templates/lintstagedrc.example.json
[bkit-install] template added: .bkit/templates/prettierignore.example
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-install] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-install] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-install] template added: .bkit/templates/slop-scan.config.json
[bkit-install] payload link: .bkit/core
[bkit-install] payload link: .bkit/shared
[bkit-install] core: .bkit/allowlist.json
[bkit-install] core: package.json scripts added [bkit:gate:format, bkit:gate:min, bkit:gate:static, bkit:gate:static-unit, bkit:gate:install-static-unit-build, bkit:deps:outdated, bkit:deps:audit] — what a gate may run: .bkit/workflows.md § Local gate scripts
[bkit-install] core: added bkit.tracker, bkit.cloud, bkit.providers, bkit.testing, bkit.workflows, bkit.prompts, bkit.dependencies, bkit.advisories to package.json
[bkit-install] write: .claude/commands/bkit-auto.md
[bkit-install] write: .claude/commands/bkit-build.md
[bkit-install] write: .claude/commands/bkit-debug.md
[bkit-install] write: .claude/commands/bkit-design.md
[bkit-install] write: .claude/commands/bkit-plan.md
[bkit-install] write: .claude/commands/bkit-ship.md
[bkit-install] write: .claude/agents/bkit-audit-generate.md
[bkit-install] write: .claude/agents/bkit-build-challenge-1.md
[bkit-install] write: .claude/agents/bkit-build-challenge-2.md
[bkit-install] write: .claude/agents/bkit-build-install-skills.md
[bkit-install] write: .claude/agents/bkit-build-plan-convert.md
[bkit-install] write: .claude/agents/bkit-build-plan-current.md
[bkit-install] write: .claude/agents/bkit-build-plan-gaps-remediate.md
[bkit-install] write: .claude/agents/bkit-build-plan-tasks.md
[bkit-install] write: .claude/agents/bkit-build-plan-tests.md
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-3.md
[bkit-install] write: .claude/agents/bkit-design-generate.md
[bkit-install] write: .claude/agents/bkit-design-organise.md
[bkit-install] write: .claude/agents/bkit-design-review-1.md
[bkit-install] write: .claude/agents/bkit-design-review-2.md
[bkit-install] write: .claude/agents/bkit-design-spike.md
[bkit-install] write: .claude/agents/bkit-design-update.md
[bkit-install] write: .claude/agents/bkit-plan-generate.md
[bkit-install] write: .claude/agents/bkit-plan-review-1.md
[bkit-install] write: .claude/agents/bkit-plan-review-2.md
[bkit-install] write: .claude/agents/bkit-plan-scope-check.md
[bkit-install] write: .claude/agents/bkit-plan-update.md
[bkit-install] write: .claude/agents/bkit-ship-conflict-resolve.md
[bkit-install] write: .claude/agents/bkit-ship-deferred-sweep.md
[bkit-install] write: .claude/agents/bkit-ship-update-docs.md
[bkit-install] write: .claude/agents/bkit-utility-compress-markdown.md
[bkit-install] write: .claude/agents/bkit-utility-update-decisions.md
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
[bkit-install] write: .claude/agents/bkit-utility-update-tracker.md
[bkit-install] claude: CLAUDE.md
[bkit-install] claude: .claude/settings.json
[bkit-install] claude: .claude/hooks/bkit-preflight.sh
[bkit-install] claude: .claude/hooks/bkit-gateguard.cjs
[bkit-install] claude: .claude/hooks/bkit-readguard.cjs
[bkit-install] claude: .claude/hooks/bkit-guardrails.cjs
[bkit-install] claude: .mcp.json
[bkit-install] claude: .claude/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] write version pin: .bkit/version (6.2.0)

 ✓ .bkit/core/engine/install/modules/core.integration.test.ts (168 tests) 26364ms
   ✓ bkit canonical docs pass (runBkitDocs, #218) (6)
     ✓ force-overwrites the package .bkit/*.md docs into the consumer's .bkit/, rendered 388ms
     ✓ is idempotent: a second core run writes none of the docs again 422ms
   ✓ core package.json scripts — bkit:gate:* names, add-if-missing (3)
     ✓ a second install writes nothing once every gate name is present 323ms
   ✓ detectGateAdvisories — gate advisories point at .bkit/templates.md (14)
     ✓ runs in check (dry run) as well as install, with the same findings 317ms
   ✓ detectNoopGates — bkit check warns on a gate that checks nothing (17)
     ✓ runs in check (dry run) as well as install, as an advisory 363ms
   ✓ .bkit-version first-run signal extra-logging (2)
     ✓ second install (.bkit-version present at current version) suppresses first-run extra logging 350ms
   ✓ .agents/context.md — bkit owns the managed block, the consumer owns the rest (1)
     ✓ install rewrites a stale block and keeps everything below bkit:end byte-identical 352ms
   ✓ .agents/skills.md — bkit owns the managed block, the consumer owns the rest (1)
     ✓ install rewrites a stale block and keeps everything below bkit:end byte-identical 374ms
   ✓ deterministic bookkeeping contracts in a fresh consumer (1)
     ✓ installs and upgrades fresh consumers with deterministic bookkeeping contracts 12849ms
   ✓ #1053 — a core install run re-records rendered outputs and drops .agents/ entries (3)
     ✓ re-records a stale entry for a rendered output whose file is already current 368ms
     ✓ adds a missing entry for a rendered output when the run writes nothing else 376ms
     ✓ a core install run drops a recorded .agents/docs.md entry 363ms
   ✓ shared hook behaviour footprint (fresh install and upgrade) (3)
     ✓ installs and upgrades shared hook behavior without replacing owned drivers 826ms
     ✓ upgrades shipped registrations without dropping consumer hook groups or permissions 713ms
     ✓ upgrades a shipped Claude edit group without dropping a consumer hook inside it 349ms
 ✓ .bkit/core/engine/commands/workflow/runtime.test.ts (50 tests) 11201ms
   ✓ bkit runtime detect — the table (17)
     ✓ local (no primitives) -> LOCAL, worktrees and dev pushes 522ms
     ✓ GITHUB_ACTIONS=true -> GITHUB_ACTION, fully capable 351ms
     ✓ CI=true -> GITHUB_ACTION 509ms
     ✓ CLAUDE_CODE_REMOTE=true -> CLOUD_CLAUDE, neither capability 577ms
     ✓ explicit falsy primitives (GITHUB_ACTIONS=false, CI=false) mean absence -> LOCAL 482ms
     ✓ a primitive neither truthy nor falsy (CI=banana) -> UNKNOWN, least-capable, loud 386ms
     ✓ the .bkit/.runtime-cursor marker -> CLOUD_CURSOR with GITHUB_ACTION-equivalent capability 373ms
     ✓ the marker is read from the main checkout even when run inside a linked worktree 619ms
     ✓ classifyAt reads the marker from the main checkout inside a linked worktree 496ms
     ✓ BKIT_RUNTIME overrides every primitive; an invalid value falls to UNKNOWN, loudly 431ms
     ✓ LOCAL -> runtimeHeadless=false 333ms
     ✓ CLOUD_CLAUDE -> runtimeHeadless=false 329ms
     ✓ GITHUB_ACTION -> runtimeHeadless=true 309ms
     ✓ CLOUD_CURSOR -> runtimeHeadless=false 304ms
     ✓ UNKNOWN -> runtimeHeadless=false 322ms
     ✓ the marker outranks CLAUDE_CODE_REMOTE; BKIT_RUNTIME outranks the marker 381ms
   ✓ bkit runtime detect — the gh probe (3)
     ✓ runtimeGithubCli=true when gh auth status succeeds 314ms
     ✓ runtimeGithubCli=false, loudly, with the last non-empty stderr line, when gh auth fails 324ms
   ✓ bkit runtime detect — worktree path and contract (5)
     ✓ worktrees allowed (local) -> mints <root>/.worktrees/<fid> 334ms
     ✓ worktrees not allowed (cloud) -> adopts the repo root 314ms
     ✓ re-derives per call: one run's answer does not leak into the next 361ms
   ✓ bkit runtime row (6)
     ✓ builds the runtime-resolved row; runtimeGithubCli round-trips through it 312ms
     ✓ carries --base-sha; stamps the row now in whole UTC seconds 314ms
     ✓ a backslash or quote in the gh error stays valid JSON, verbatim (regression) 324ms
     ✓ --file appends one line per call, so the ledger stays NDJSON 352ms
     ✓ --file into a missing directory is refused, not created 322ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (211 tests) 22384ms
   ✓ bkit fids parse --prompt-file (68)
     ✓ jira: "https://github.com/o/r/issues/12" names no issue (source none) 853ms
     ✓ none: "#12 and ABC-12" names no issue (source none) 375ms
     ✓ an explicit form wins over a bare mention, with a warning naming the other 379ms
     ✓ github: "priority #1, then <id>677</id>" reads as issue 677 304ms
     ✓ github: "set color: #123456 for the header, see #677" reads as issue 677 476ms
     ✓ github: "header { background-color: #333; } and fix #677" reads as issue 677 314ms
     ✓ github: "fix #677 (UTF-8 output)" reads as issue 677 342ms
     ✓ linear with no key configured: a bare key names no issue, with a hint naming bkit.tracker.linear.team 344ms
     ✓ jira with no key configured: a bare key names no issue, with a hint naming bkit.tracker.jira.project 405ms
     ✓ fidNamed: feat/ and docs/plans paths always count; a bare word only with a log folder 907ms
   ✓ bkit fids resolve (12)
     ✓ 3. a FID logged for the issue on origin/dev, even when the working tree lacks it 337ms
 ✓ .bkit/core/engine/commands/lib.test.ts (79 tests) 5267ms
   ✓ repo facts on a real repository (5)
     ✓ a host-made linked worktree holds the run 407ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1344ms
     ✓ runGit names ENOBUFS when output passes the limit 996ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 983ms
 ✓ .bkit/core/engine/audits/templates/auto-route-marker.integration.test.ts (25 tests) 20382ms
   ✓ bkit [auto route] marker comes from the re-read labels (25)
     ✓ bkit-build.md held close (6)
       ✓ threads the marker onto the close subject when the issue carries bkit:auto 1285ms
       ✓ leaves the subject unchanged when bkit:auto is absent 1482ms
       ✓ does not arm the route on the near-miss label bkit:auto-paused 2712ms
       ✓ does not arm the route on the near-miss label no-bkit:auto 2012ms
       ✓ leaves the subject unchanged when no labels are passed 1208ms
     ✓ bkit-build.md publish close (6)
       ✓ threads the marker onto the close subject when the issue carries bkit:auto 1416ms
       ✓ leaves the subject unchanged when bkit:auto is absent 1156ms
       ✓ does not arm the route on the near-miss label bkit:auto-paused 1122ms
       ✓ does not arm the route on the near-miss label no-bkit:auto 1106ms
       ✓ leaves the subject unchanged when no labels are passed 1185ms
     ✓ bkit-debug.md publish close (6)
       ✓ threads the marker onto the close subject when the issue carries bkit:auto 1066ms
       ✓ leaves the subject unchanged when bkit:auto is absent 1013ms
       ✓ does not arm the route on the near-miss label bkit:auto-paused 1172ms
       ✓ does not arm the route on the near-miss label no-bkit:auto 989ms
       ✓ leaves the subject unchanged when no labels are passed 1422ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (6 tests) 19999ms
   ✓ the planned-test lock across groups (1)
     ✓ a cross-group change logged BLOCKED passes its own step and every later one, and green lists it as changed 4694ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 3090ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 2098ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 1849ms
   ✓ a takeover of an earlier task's planned test (2)
     ✓ a takeover across groups lets the next code step finish 2179ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 6086ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (43 tests) 5363ms
   ✓ bkit challenge merge (37)
     ✓ merges one report 433ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 585ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1336ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 439ms
     ✓ challenge gate without --base sizes only the branch's own lines 567ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (52 tests) 4055ms
   ✓ bkit tasks currency (6)
     ✓ currency matches a task on a moved symbol 384ms
     ✓ currency leaves run logs out: a symbol named only in another plan's log matches no task 301ms
     ✓ currency emits no hunk outside the matched set 343ms
     ✓ currency judges base...against (origin/dev), not base...HEAD 764ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (90 tests) 2578ms
   ✓ bkit counters route --point (9)
     ✓ takes each point's default limit and asks when nothing is set 488ms
   ✓ bkit counters progress (19)
     ✓ judges codeChanged on source only, from the rounds' parent commits 321ms
     ✓ judges codeChanged between the compared same-scope rounds 315ms
 ✓ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts (5 tests) 10164ms
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 728ms
     ✓ stops the step when the ledger could not be written (fail-open append, appended=false) 519ms
     ✓ stops the step when the command crashed or was misused 996ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
     ✓ ship pushes the held branch and opens a dev PR 3124ms
     ✓ ship gates on CI and merges the pinned head 4795ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (111 tests) 3490ms
   ✓ bkit status invocation (7)
     ✓ binds group and attempt and registers setup, remediation and ship steps 443ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (102 tests) 10144ms
   ✓ bkit issues labels (25)
     ✓ trackerState for {"tracker":{"default":"jira","jira":{"progress":"Doing","review":"QA"}}}: phase start "Doing", hand-off "QA" 408ms
   ✓ bkit issues comment (34)
     ✓ renders header fields in the order the flags were given 367ms
   ✓ bkit issues comment --post (7)
     ✓ renders audit comments from the report and preserves tracker adapters 393ms
   ✓ bkit issues comment workflow-run proof (7)
     ✓ checks the run proof before skipping an issue-less call 328ms
   ✓ bkit issues labels --write (5)
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 640ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (52 tests) 2315ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (48 tests) 2278ms
   ✓ runLines (5)
     ✓ counts deleted lines into changed 391ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 577ms
     ✓ is null when first is not an ancestor of last, or either is missing 362ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (79 tests) 2654ms
   ✓ source derivation (8)
     ✓ derives the expected step universe for every workflow 340ms
 ✓ .bkit/core/engine/audits/workflows/workflow-archive-snippet.integration.test.ts (6 tests) 3001ms
   ✓ design close: archive before overwrite (4)
     ✓ moves an existing canonical design into archive/ and writes the new one 656ms
     ✓ writes the canonical with no archive when there was no previous design 457ms
     ✓ does not archive when the design is unchanged 594ms
     ✓ archives into the feature's own bucket, not the current month 473ms
   ✓ plan close: archive before overwrite (2)
     ✓ runs under zsh for a plan with a superseded canonical 405ms
     ✓ does not archive when the plan is unchanged 414ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (27 tests) 5742ms
   ✓ publication ownership lock (4)
     ✓ reclaims only a proven dead matching process identity 428ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ reclaims a finished (DONE or FAILED) run's old lock 409ms
     ✓ with no status log, a lock of any age is reclaimed as orphaned 342ms
   ✓ bkit locks release (6)
     ✓ locks release removes the FID shared-checkout record 384ms
     ✓ locks release from a linked worktree removes the FID record under that worktree's git dir 455ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (340 tests) 633ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (304 tests) 753ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 4751ms
   ✓ stepBase (7)
     ✓ returns the commit that holds the last step-done row 925ms
     ✓ with a step name returns the commit of the row before that step's latest row 849ms
     ✓ falls back to the run start commit, and null with no run 627ms
     ✓ returns the parentSha of an uncommitted row even after a later commit sweeps it in 390ms
     ✓ with no file on a feat/{FID} branch, picks that FID's run when another run is in progress 626ms
     ✓ skips a build-takeover row written inside the step it measures 603ms
     ✓ with no file on a branch that is not feat/{FID}, picks the run this branch started when another run is in progress 728ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 780ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 689ms
 ✓ .bkit/core/engine/ledgers/journal.test.ts (18 tests) 575ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 319ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (91 tests) 182ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 107ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 297ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (58 tests) 208ms
 ✓ .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts (18 tests) 374ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (71 tests) 200ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (21 tests) 263ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (52 tests | 3 skipped) 246ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 243ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (73 tests) 137ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (27 tests) 121ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 87ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (1 test) 61ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 52ms

 Test Files  62 passed (62)
      Tests  5019 passed | 3 skipped (5022)
   Start at  08:53:07
   Duration  729.54s (tests 99%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1052-helper-timers-build/build-holistic-gate-3.log.reports/vitest-4912.xml

[bkit:gate:changed] named: bats tests/shell/bkit-status-holes-sweep.bats
1..2
ok 1 the sweep prints the summary line the lane greps for
ok 2 the lane's grep pattern rejects output without the summary line

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts dist/commands/workflow/tests.js docs/failures.jsonl docs/plans/202611/logs/1052-helper-timers-build/build-holistic-gate-1-2.md docs/plans/202611/logs/1052-helper-timers-build/build-plan-gaps-remediate-holistic-1-2-log.md docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-holistic-1-3.md docs/plans/202611/logs/1052-helper-timers-build/status.jsonl
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] 1 over-long line was shortened; it says so inline.
> [bkit] TRUNCATED — kept 2922 of 14541 lines (211 KB of 1000 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
