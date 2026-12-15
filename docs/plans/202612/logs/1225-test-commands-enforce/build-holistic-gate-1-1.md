
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/node/SKILL.md .agents/skills/node/rules/assets/graceful-server.test.ts .agents/skills/node/rules/assets/graceful-server.ts .agents/skills/node/rules/async-patterns.md .agents/skills/node/rules/caching.md .agents/skills/node/rules/environment.md .agents/skills/node/rules/error-handling.md .agents/skills/node/rules/flaky-tests.md .agents/skills/node/rules/graceful-shutdown.md .agents/skills/node/rules/logging.md .agents/skills/node/rules/modules.md .agents/skills/node/rules/node-modules-exploration.md .agents/skills/node/rules/performance.md .agents/skills/node/rules/profiling.md .agents/skills/node/rules/streams.md .agents/skills/node/rules/stuck-processes-and-tests.md .agents/skills/node/rules/testing.md .agents/skills/node/rules/typescript.md .agents/skills/node/tile.json .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/workflows/local-gate-audit.test.ts .bkit/core/engine/commands/ci/push-gate.ts .bkit/core/engine/commands/land.test.ts .bkit/core/engine/commands/land.ts .bkit/core/engine/commands/lib.test.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/workflow/branches-lock.integration.test.ts .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests-changed.test.ts .bkit/core/engine/commands/workflow/tests-changed.ts .bkit/core/e … [bkit] line shortened, 2027 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (283 tests) 118707ms
   ✓ closed workflow runs do not supply a slop base to the full gate 1497ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 1457ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 7892ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 2108ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 516ms
     ✓ expires a persisted helper when the Darwin boot session changes 429ms
     ✓ expires conservatively for unreadable Darwin identity null 580ms
     ✓ expires conservatively for unreadable Darwin identity "" 379ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 547ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1551ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 376ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 347ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 377ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 320ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 560ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 564ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 372ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 302ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 669ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 328ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 356ms
     ✓ PASS is 0 failures with or without reports 534ms
     ✓ clears a previous attempt's reports before the gate runs 326ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 385ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 500ms
     ✓ a log under the outbox is named main-checkout relative in the record 501ms
     ✓ a log small enough is copied whole: not clamped, raw null 518ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 400ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1537ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 534ms
     ✓ numbers runs within the workflow's active run and per step 1851ms
     ✓ tests run --file records the tested snapshot on its test-run row 708ms
     ✓ a FAIL test-run row records each failing case as file and name 709ms
     ✓ a PASS test-run row records no failed tests 1494ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 685ms
     ✓ without --file no row is written and the output carries row null 352ms
     ✓ preserves the formal result when local evidence capture is unavailable 1838ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 940ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 2269ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 739ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 528ms
     ✓ the nothing-to-run row records the tested snapshot 598ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 474ms
     ✓ an empty selection whose raw log cannot be written records no PASS 540ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1751ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1433ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1840ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1308ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 832ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 815ms
     ✓ changed-since refuses a sha that names no commit 443ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1058ms
     ✓ a deleted file that no file mentions passes and the log says so 697ms
     ✓ a failed importer search runs the whole check 872ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1295ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 309ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 968ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 1685ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 734ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 657ms
     ✓ a failing required push gate leaves the failed marker 650ms
     ✓ uncommitted code blocks the receipt until it is committed 1129ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 582ms
     ✓ only the required push gate records a receipt 773ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 902ms
   ✓ bkit tests plan-check (41)
     ✓ plan-check accepts a matrix that maps every test-bearing task 347ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 353ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 340ms
         ✓ starts a backtick table at its opening line, and locks its rows 414ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 324ms
   ✓ bkit tests red / green (54)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 618ms
     ✓ a planned test that passes is a vacuous gap, exit 1 341ms
     ✓ a planned test absent from a loaded report is a missing gap 486ms
     ✓ a file that fails to load is a red of kind red-not-loaded 685ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 854ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 612ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1272ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 473ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 509ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1345ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 1003ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1215ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 1309ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1589ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 606ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 834ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1033ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 641ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 907ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 420ms
       ✓ a resumed tests red skips a taken-over entry 826ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 845ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 1324ms
     ✓ green: a passed-accepted test is already landed, not a gap 567ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 561ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 584ms
     ✓ green: --group audits only that group's tasks 429ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 670ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 782ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 815ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 783ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 1054ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 569ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 863ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 617ms
     ✓ green: lists each gap kind, with the runner output 545ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1109ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 483ms
       ✓ green clears an exception-only task from a human commit 340ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 654ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 586ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 515ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 398ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 622ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 954ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 497ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 631ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 624ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1925ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 672ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (113 tests) 175300ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ works in the main checkout on its own branch: no worktree, no copy, no install 326ms
     ✓ adopts the main checkout even when called from a linked worktree 490ms
     ✓ design and plan in place on main are refused 328ms
     ✓ still adopts a cloud session branch whose upstream is main 402ms
     ✓ refuses a detached HEAD 300ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 2489ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 764ms
     ✓ the adopted linked worktree holds the log directory 673ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 783ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 3580ms
     ✓ says so when the adopted worktree has no hooks directory 1508ms
     ✓ does not report a ~ hooks directory that exists 1011ms
     ✓ names no package install for a missing hooks directory outside the checkout 988ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 962ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 1230ms
     ✓ may debug in place on dev 641ms
     ✓ adopts in place when the session is already on feat/{fid} 366ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1358ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1523ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1510ms
     ✓ a new run of the same FID rewrites startSha 2387ms
     ✓ a resume of the same FID reuses the record 2709ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 3196ms
       ✓ drops a commit id that is not on the branch 3196ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 2988ms
       ✓ writes an empty commit list when the run has no run-commits row 2937ms
       ✓ ignores a row from before the open run started 2844ms
       ✓ restores the commits from the row on origin/dev when the handover landed 3885ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 3385ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 3263ms
       ✓ ignores the row on origin/dev when the run there is closed 3917ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 3012ms
         ✓ wins over the row on origin/dev, which is then not needed 3694ms
         ✓ wins over the row in the checkout's own log while the run is open 3265ms
         ✓ still drops a commit id that is not on the branch 3349ms
         ✓ is ignored and removed when the checkout's log shows the run closed 3417ms
         ✓ is ignored when it was parked for another workflow 3751ms
         ✓ is removed once the record is rebuilt 2742ms
         ✓ is removed when the live record already stands for the open run 2556ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 1443ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 1417ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 2104ms
     ✓ a stale record without a lock is replaced 2252ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 1561ms
     ✓ refuses inherited unpublished dev commits in every ship mode 6581ms
     ✓ names inherited commits and ship recovery in the refusal 1764ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 3845ms
     ✓ ship names a missing feat branch 932ms
     ✓ ship on dev refuses with the releases-stay-manual text 399ms
     ✓ refuses dev / main as the ship branch 456ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 2904ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 772ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 657ms
     ✓ fails with a fetch error when there is no origin to rebase onto 679ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.minFreeGb after the max steps 453ms
       ✓ checks no disk when there are no cleanup step files 1192ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 831ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 718ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 667ms
     ✓ stages the tree when a copy entry points outside the checkout, which setup skips too 462ms
     ✓ never commits an entry only the main checkout's copy list names 680ms
   ✓ bkit worktrees remove (30)
     ✓ leaves a worktree without the marker in place 304ms
     ✓ preserves a marked worktree with uncommitted changes and its marker 868ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 619ms
     ✓ tells a caller inside the removed worktree where to cd 866ms
     ✓ fails with its own exit code when git cannot remove a marked path 763ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 2171ms
       ✓ preserves staged-only mode during landed cleanup 1233ms
       ✓ preserves staged-only type during landed cleanup 1214ms
       ✓ preserves staged-only deletion during landed cleanup 1515ms
       ✓ removes landed staged content when both index and working contents are on dev 1561ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 1442ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 2480ms
         ✓ still refuses appended friction rows as uncommitted 1387ms
         ✓ still refuses friction rows alone as uncommitted 1284ms
         ✓ still refuses another dirty path as uncommitted 1605ms
         ✓ still refuses an edited committed row as uncommitted 1474ms
         ✓ still refuses a removed committed row as uncommitted 1407ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 1405ms
       ✓ deletes the proved local and remote branch at their landed tips 1562ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1928ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 6413ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 13034ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 2551ms
       ✓ still refuses as not-landed when a branch file differs from local dev 2164ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 976ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 1343ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 930ms
   ✓ bkit worktrees setup --detect (3)
     ✓ refuses --detect with --worktrees 363ms
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 826ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 1405ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (145 tests) 295839ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 723ms
   ✓ the corpus matches the instructions store (8)
     ✓ has no findings 34463ms
     ✓ every prompt, workflow and utility agent has the three header blocks 730ms
     ✓ sync has nothing left to rewrite 16604ms
     ✓ every clause reaches the cut-off of one surface it applies to 2363ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 33841ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 33013ms
   ✓ the recovery precedence contract (1)
     ✓ renders one recovery precedence contract for all hosts and tracker adapters 329ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 34415ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 41013ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 97643ms
 ✓ .bkit/core/engine/commands/land.test.ts (46 tests) 88785ms
   ✓ pushToDev (32)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 6008ms
     ✓ runs code.ts through its declared gate in the built checkout 3084ms
     ✓ runs code.ts through its declared gate in the built checkout 2527ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 2865ms
     ✓ runs an audit template's project-section change through bkit:gate:min 2893ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 2020ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 2099ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 2390ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1735ms
     ✓ runs the full gate for replayed debug code 1755ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 2481ms
     ✓ installs local dependencies against the built target tree 3137ms
     ✓ runs the configured frozen install even without root dependencies 2776ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 2847ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 3194ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 3512ms
     ✓ never pushes local dev commits missing from origin/dev 3025ms
     ✓ dev moved: rebuilds on the new dev and pushes again 5768ms
     ✓ dev moved before every push: exhausted, nothing landed 9085ms
     ✓ any other refusal is returned, not retried 2535ms
     ✓ pushToDev replays a commit range onto origin/dev 3039ms
     ✓ a replay retries on the new dev when dev moved 4006ms
     ✓ pushToDev log line names what it lands 1738ms
     ✓ runs no git hooks in the throwaway checkout, and says so 1691ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1672ms
     ✓ a push that fails without a server answer is returned once, never retried 1545ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 2094ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1257ms
     ✓ lands from a clone whose fetch refspec omits dev 1943ms
     ✓ build throwing stops the landing and removes the throwaway checkout 632ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 2699ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower applies the merge rule to a rebase that carries a raise above ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower carries an owner raise on one side through a merge with a lowered other side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower settles a revert of a raise at ours' ceiling less the lowering theirs carries
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick of a raise that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick -n run while a rebase is paused
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses git am -3 of a raise patch that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (58 tests) 57986ms
   ✓ bkit-text-ceiling check (5)
     ✓ names only the files that grew since the record's last commit 414ms
     ✓ check in a shallow clone names the largest files when the record commit is the shallow boundary 572ms
   ✓ bkit-text-ceiling lower and update (19)
     ✓ update with nothing to raise names the other worktree whose total is above its ceiling, with a cd command 786ms
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 568ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 1269ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 702ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 650ms
     ✓ lower refuses a folder whose every prompt file is unstaged and names the folder 647ms
     ✓ lower names every counted file whose staged change is not yet committed 851ms
     ✓ lower prints no not-yet-committed note when the index equals HEAD for the counted files 736ms
     ✓ lower prints no not-counted note when a line-ending rule makes disk differ from the index byte for byte 680ms
     ✓ lower counts this root's index when the caller's GIT_DIR names another repo 895ms
     ✓ update leaves out an unstaged edit and names it as not counted 643ms
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 752ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 981ms
     ✓ check, lower and update each fail with one line naming the record when it is not valid JSON 684ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 2769ms
     ✓ lower settles a rebase conflict between two lowering branches to a record check passes 2496ms
     ✓ lower applies the merge rule to a rebase that carries a raise above ours' ceiling 2396ms
     ✓ lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total 1963ms
     ✓ lower keeps the reason of ours when both sides hold the same ceiling 1993ms
     ✓ a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages 2255ms
     ✓ lower carries an owner raise on one side through a merge with a lowered other side 2336ms
     ✓ lower refuses a merged total above what both sides allow and leaves the conflicted record unchanged 2513ms
     ✓ lower refuses when both sides raised and the merged total is above the higher side 2845ms
     ✓ lower refuses while a text file is still unmerged 2046ms
     ✓ check and update on a record in a merge conflict name the lower command 1893ms
   ✓ bkit-text-ceiling on a record conflict that is not a merge or a rebase (8)
     ✓ lower refuses a revert conflict whose merge-rule allowance is above ours' ceiling 2103ms
     ✓ lower refuses a replay that leaves no state file above the ours-only allowance 2454ms
     ✓ lower settles a revert of a raise at ours' ceiling less the lowering theirs carries 2024ms
     ✓ lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling 2330ms
     ✓ lower refuses a cherry-pick of a raise that already landed 2150ms
     ✓ lower refuses a revert run while a rebase is paused 1968ms
     ✓ lower refuses a cherry-pick -n run while a rebase is paused 2108ms
     ✓ lower refuses git am -3 of a raise patch that already landed 2413ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (296 tests) 176659ms
   ✓ reviewer repair paths (11)
     ✓ refuses an unfilled output-template section 383ms
     ✓ requires visible content in Surface-Area Map containing - None 324ms
     ✓ requires visible content in Surface-Area Map containing 1. None.
2. None 316ms
     ✓ requires visible content in OUT OF SCOPE containing <!-- Draft note about documentation
 477ms
     ✓ requires visible content in OUT OF SCOPE containing None
<!-- Draft note about documentation
 859ms
     ✓ preserves comment examples, completed comments and explicitly allowed None 2041ms
     ✓ accepts section suffixes and ignores commented completion sections 558ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 470ms
   ✓ interrupted reviewer reports (7)
     ✓ re-asks for missing and empty reviewer reports without writing status 654ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 4763ms
     ✓ requires nonempty unfenced reviewer sections 1030ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 666ms
     ✓ requires local evidence for the Build producer named by its clamp log 1119ms
     ✓ finishes validated CI evidence rounds without local clamp records 481ms
     ✓ finishes a CI round only with its own failed job count 932ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 581ms
     ✓ done --group writes group on the row 557ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 823ms
     ✓ carries extra fields, parsed as JSON when they are JSON 433ms
     ✓ reports a failed commit with exit 8 without writing the row 656ms
     ✓ a failed commit leaves no row staged in the index 587ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 981ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 611ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 865ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 548ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 843ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 528ms
     ✓ --ref reads the status file as committed on that ref, not from disk 617ms
     ✓ --ref exits 3 when the ref does not carry the status file 538ms
     ✓ fails on a placeholder left in the artifact 607ms
     ✓ fails when the row's verdict differs from the artifact's 533ms
     ✓ fails when the row does not list the artifact, or carries another attempt 621ms
     ✓ fails on a missing artifact 592ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 602ms
     ✓ records a verdict outside PASS|CONCERNS|FAIL as `verdict`, from the --allowed set 324ms
     ✓ records a create-PR row's URL in artifacts, not a prUrl field 369ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a diagnose row missing its strategy, passes with it 667ms
     ✓ fails a run-tests row missing its scope, and an empty scope 1145ms
     ✓ asks nothing of a step that writes none of them 360ms
   ✓ placeholderLines (8)
     ✓ locates visible reviewer draft markers beside completed editor comments 348ms
     ✓ flags the short label left at PENDING in **Root cause:** PENDING 350ms
     ✓ flags the short label left at PENDING in Strategy: `PENDING`. 338ms
   ✓ bkit steps finish (33)
     ✓ records each challenge finding's goal in the step row's snapshot 334ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 814ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 1311ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 696ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 1122ms
     ✓ --derived-artifact (13)
       ✓ rejects an agent request supplied only derived context before report reads 315ms
       ✓ keeps derived paths out of authored readers while recording and linking them 690ms
       ✓ keeps derived text out of comment bodies and commit descriptions 812ms
       ✓ rejects overlapping artifact roles after attempt expansion 494ms
       ✓ rejects filesystem aliases across authored and derived roles 549ms
       ✓ requires copied evidence without reading it as authored content 319ms
       ✓ refuses missing and empty required copied evidence before a row is written 581ms
       ✓ requires a local file for required copied evidence 313ms
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 350ms
       ✓ a missing --derived-artifact is skipped and not recorded 339ms
     ✓ re-asks (exit 6) when a field the prompt declares is missing 323ms
     ✓ refuses (exit 1) a row that would miss a field its gate requires, writing nothing 389ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 309ms
     ✓ a true | false header field is true when any agent sets it true 321ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 1145ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 666ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 1411ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 1660ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 1003ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 1456ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1533ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 954ms
     ✓ --post needs --number; without --post there is no tracker key 356ms
   ✓ bkit steps stub (4)
     ✓ copies the prior version under a PENDING header 347ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ checks held placeholders without a status file (Step 1) 664ms
     ✓ checks the FID's shape for the wired tracker 560ms
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 412ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 752ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 714ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 472ms
     ✓ --attempt-of checks the row carries the derived counter 475ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 1245ms
     ✓ writeStepRow refuses when a recorded path changed 1547ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 681ms
     ✓ writeStepRow appends its commit sha to the record 1045ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1010ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 530ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 939ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 718ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1089ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 664ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1211ms
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 741ms
     ✓ a step that is not a code step never runs bkit:generate 640ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1729ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1929ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1698ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 951ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1442ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1547ms
     ✓ --commit=none does not run bkit:generate 344ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1494ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 1095ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1979ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1473ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1345ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1399ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 2758ms
     ✓ refuses steps done for build-plan-tests in the build workflow 795ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 1542ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 484ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 756ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 644ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (266 tests) 532907ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ openDecision gate ignores a Gate line below the header 493ms
     ✓ reads Test attempt from a tests pause 458ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2290ms
     ✓ workflows fail before the lock keeps the waiting next label 335ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 671ms
     ✓ merged ship failure preserves label order while replacing stale next labels 377ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 734ms
     ✓ writes no row when status.jsonl does not exist 503ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 446ms
     ✓ aborts a rebase only when one is in progress 1165ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 928ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 982ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 618ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1939ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 524ms
     ✓ --max-exceeded says a handover is due without any sentinel 446ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 510ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 458ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 590ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 388ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 386ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 474ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 445ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 506ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 416ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 410ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 344ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 513ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 400ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1746ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1717ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 792ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 652ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 618ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 739ms
     ✓ skips an error file in the log folder that is a directory 732ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 735ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 666ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 740ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 403ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 468ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 502ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 383ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 342ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 349ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 320ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 533ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 826ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 539ms
     ✓ bkit workflows fail treats an empty --next-step as absent 452ms
     ✓ a debug run in SOAK mode always needs a handover 502ms
   ✓ bkit workflows close (31)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1525ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 939ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 1266ms
     ✓ records ending held and publish false on the workflow-done row 1022ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 927ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 1352ms
     ✓ an unwritable stats path is logged and never fails the close 1043ms
     ✓ appends the completeness row before the workflow-done row 1167ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 1374ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 1141ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1893ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 1114ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 1063ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 771ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 842ms
     ✓ --number without --outbox is a usage error 776ms
     ✓ --flush is ship only 310ms
   ✓ bkit workflows handover (61)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 392ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 313ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2585ms
     ✓ --flush with nothing to record commits and pushes nothing 1806ms
     ✓ --flush carries the named worktree's logs into the dev commit 2934ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 3313ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3574ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 4013ms
     ✓ closePr titles the PR by the record it carries 4525ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 17404ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 6153ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 6671ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 4415ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3629ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3885ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 4141ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 4428ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 6131ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 16924ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 5418ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 5390ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 6879ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 4453ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 3674ms
     ✓ a close that landed releases the lock 4052ms
     ✓ removes the worktree before it releases the lock 4238ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 424ms
     ✓ names the branch, not the remote-tracking ref, in each URL 525ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1323ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 692ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 438ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 620ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1616ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 678ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 4543ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 4408ms
       ✓ a run closed by workflow-failed keeps no parked copy 4414ms
       ✓ a run closed by workflow-done keeps no parked copy 3597ms
       ✓ a FAILED run gets no row 3077ms
       ✓ a DONE run gets no row 3693ms
     ✓ failed handover from dev removes the record and keeps recorded paths 3175ms
   ✓ bkit workflows input (10)
     ✓ a run with no issue holds the prompt alone 482ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 920ms
     ✓ a missing summary file exits 13 before anything is written 622ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 625ms
     ✓ a folder outside the outbox sessions folder is kept 641ms
     ✓ without --session-dir prints no sessionRemoved 432ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1176ms
     ✓ saves the failed job count without the capstone job 340ms
     ✓ a CI selection keeps the failed job names, capstone left out 776ms
     ✓ counts the capstone job when it is the only failed job 715ms
     ✓ saves no failed job count when no job failed 441ms
     ✓ filters branch and PR discovery by configured workflow and exact head 853ms
     ✓ freezes explicit workflow run attempt and all failed job pages 370ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 2348ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 2192ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 3236ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 3014ms
     ✓ checks the named repository base and fails closed on missing evidence 981ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 627ms
     ✓ rejects MCP green runs from another workflow at the same head 489ms
     ✓ rejects MCP capstone jobs belonging to another run 867ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 822ms
     ✓ --fetch refreshes origin/<branch> before gating 1037ms
     ✓ exit 12 failed steps (10)
       ✓ bkit.testing.ciGenerated adds steps to the floor 328ms
     ✓ config (5)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
       ✓ a configured capstone that is a job in the run passes; one that is not is absent (13) 340ms
     ✓ --capstone-only (ship post-merge) (6)
       ✓ a failed run whose capstone passed passes: other jobs do not count 644ms
       ✓ a run still in progress whose capstone already passed passes 313ms
       ✓ a cancelled capstone is 15; a completed run without the capstone is 13 418ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 1004ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 982ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 317ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 1069ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 1429ms
     ✓ a failed re-trigger push names the cause in the log 1085ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1910ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 3088ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 1305ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 1094ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 1265ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 917ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 475ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1342ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 1480ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1136ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 952ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 351ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 570ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 531ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 325ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 552ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 445ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 377ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 328ms
     ✓ debug: a failure test run is a failed run 341ms
     ✓ debug: a timed_out test run is a failed run 357ms
     ✓ debug: a startup_failure test run is a failed run 334ms
     ✓ debug: a test run still in progress or cancelled is not returned 372ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 356ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 624ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 603ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 854ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 506ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 502ms
     ✓ --file and --step go together 322ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2137ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 579ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 432ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 516ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 604ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 578ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 606ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 690ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 78150ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 870ms
     ✓ names each net-new and worsened finding in the log and the JSON 687ms
     ✓ fails on a net score rise with no net count change 725ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 762ms
     ✓ treats a net score at or below 0.001 as float noise 551ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 702ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 350ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 792ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 1076ms
     ✓ exits 4 on a dropped net field instead of silently passing 815ms
     ✓ exits 4 on no summary instead of silently passing 731ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 8257ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1610ms
     ✓ a genuinely new finding fails the gate 1638ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1487ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 1426ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 349ms
     ✓ fails when vale sync cannot restore the required styles 413ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 458ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 849ms
     ✓ exits 1 naming the files outside, whatever the commit message says 595ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 1255ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 875ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 579ms
> [bkit] TRUNCATED HERE — 58 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 923ms
     ✓ counts files committed since --base 572ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 776ms
     ✓ runs nothing and exits 0 when no file changed 484ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 540ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 1097ms
     ✓ refuses a code conflict and aborts the rebase on the spot 1109ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1196ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 950ms
     ✓ produces byte-identical output to merge=union 1677ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1165ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1474ms
     ✓ refuses a lockfile whose regenerate command fails 1177ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1749ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1420ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 1072ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1080ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1256ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1797ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 1071ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 676ms
       ✓ runs (0) with the landed path count once dev moved 1300ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 632ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 840ms
         ✓ compares with origin/dev when local dev is behind it 1647ms
         ✓ names the ref it skipped on when local dev and origin/dev match 689ms
         ✓ errors (2) when --against is given as well 578ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1611ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 2829ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 3325ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 890ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1100ms
     ✓ --mode=abort pushes when the branch has no open PR 1128ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 794ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 858ms
     ✓ --open-pr carries the MCP answer and skips gh 963ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1433ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 2047ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3344ms
     ✓ skip-ci HEAD on the replay is refused 1221ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 3409ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 1118ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1573ms
     ✓ a fetch that fails exits 10 827ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 1202ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 1219ms
     ✓ scan-diff attributes deletion to its old test ins… 1007ms
     ✓ scan-diff consumes each moved assertion once and … 1144ms
     ✓ scan-diff does not match identical assertions fro… 1384ms
     ✓ scan-diff does not match the same leaf test name … 1031ms
     ✓ scan-diff does not match a same-named test with d… 1080ms
     ✓ scan-diff does not match a same-named test with c… 1336ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 1199ms
     ✓ --paths with no match exits 1 1035ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 835ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1428ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1410ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1039ms
     ✓ scan-diff ignores a removed comment in a test file 1172ms
     ✓ scan-diff ignores an assertion moved within the file 1122ms
     ✓ scan-diff still reports a removed assertion 1129ms
     ✓ scan-diff reports an assertion re-added only outside the test file 1349ms
     ✓ scan-diff finds an added pytest mark skip 1070ms
     ✓ scan-diff finds an added unittest skip 1085ms
     ✓ scan-diff finds an added bare skip call 1100ms
     ✓ scan-diff ignores a quoted skip in a documentation file 1182ms
     ✓ scan-diff ignores a marker literal in a non-test source file 1040ms
     ✓ scan-diff ignores an assertion whose expectation changed 1065ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 1090ms
     ✓ scan-diff reports a deleted test file 1213ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 949ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 5307ms
     ✓ publishes local code with a CI running head before bookkeeping 6154ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 8091ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 19986ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 4839ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 9398ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 3316ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 3847ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 4904ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2981ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 3353ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 2022ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 2116ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 1079ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 3977ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 3869ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 3069ms
     ✓ --merge-docs skips an empty bkit:generate script 2411ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 2395ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2335ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2949ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 2001ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2381ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 3566ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1823ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 1210ms
     ✓ exits 10 when the fetch fails 902ms
     ✓ refuses --merge-docs with --head, and an unknown --head 894ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 2535ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 2223ms
     ✓ sync writes --sentinel under a linked folder inside the repository 2481ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 2286ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1913ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 2306ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev without checking it out 1648ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1933ms
     ✓ a failed install stops ship (16) 1962ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 2311ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1921ms
     ✓ exits 10 when the fetch fails 1226ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 1130ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 4728ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2913ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2302ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1325ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 7457ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 667ms
     ✓ reports undeclared and runs nothing with an empty script 768ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 946ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1312ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 895ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 5738ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 4360ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1371ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 40007ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 2582ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2782ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 361ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 447ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 388ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 3087ms
     ✓ does not fall back through a malformed later success receipt 1603ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1057ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 984ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1032ms
     ✓ a gate that has not finished leaves no failed receipt 712ms
     ✓ the restore step leaves another worktree's .failed file alone 646ms
     ✓ a pending attempt whose process is gone is not treated as running 2543ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 2531ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 652ms
     ✓ does not record a committed tree 829ms
     ✓ records no proof for a failed gate or lighter gate 1639ms
     ✓ requires integration proof when integration is declared 1632ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2242ms
> [bkit] TRUNCATED HERE — 74 lines omitted. Dropped content was NOT read.
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 303ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 429ms
     ✓ decisions skip exits 1 when an item is not Accept 301ms
     ✓ decisions skip exits 1 when the loop question is not Decide 305ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 555ms
     ✓ Try again is offered for every base verdict 1149ms
     ✓ base check prints how many failing tests are also red on base 393ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 338ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
   ✓ best effort comment friction (4)
     ✓ records redacted exhausted comment friction with authorized fields 396ms
     ✓ continues after friction and diagnostic writes fail without recursion 398ms
     ✓ distinguishes fallback attempts from known delivery and lost reports 638ms
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 2035ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 350ms
     ✓ invalidates missing corrupt and unsupported progress cache 870ms
     ✓ contains cache read and write failures as standalone degradation 325ms
   ✓ label writes (5)
     ✓ writeLabels creates missing next:* label on linear before updating issue labels and state 585ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 546ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1819ms
     ✓ a refused dev push is logged, never fails the close 1295ms
     ✓ an unreachable remote is logged, never fails the close 486ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (214 tests) 19016ms
   ✓ bkit fids parse --prompt-file (68)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 306ms
     ✓ counts commits behind origin/dev and the divergence age 445ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 660ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ from a worktree, still names the main checkout and its outbox 335ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ returns an explicit terminal reason for other merge refusals 389ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 310ms
   ✓ bkit prs verbose-ci (4)
     ✓ strips the marker, with or without its bkit prefix 305ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/lib.test.ts (82 tests) 6001ms
   ✓ repo facts on a real repository (5)
     ✓ a host-made linked worktree holds the run 323ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1351ms
     ✓ runGit names ENOBUFS when output passes the limit 1096ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 950ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 615ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 619ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1238ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 378ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 8059ms
> [bkit] TRUNCATED HERE — 51 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 554ms
     ✓ subdirectory root checks HEAD ancestors relative to root 1785ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 422ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 3396ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (78 tests) 6088ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 463ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 976ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 309ms
     ✓ challenge gate without --base sizes only the branch's own lines 341ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 5702ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 336ms
     ✓ follows summary cursors even when the first page is shorter than the limit 373ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 410ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ follows summary cursors even when the first page is shorter than the limit 361ms
     ✓ reports excluded intervals as unread even when pagination finishes 352ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 334ms
 ✓ .bkit/core/engine/audits/templates/context-github-ci-block.test.ts (4 tests) 4155ms
   ✓ GitHub selected-evidence context blocks (4)
> [bkit] TRUNCATED HERE — 973 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 422 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1427ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 306ms
     ✓ limits execSync and execFileSync the same way 607ms
     ✓ stops a child that ignores SIGTERM at the remaining time 303ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (22 tests) 1717ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 385ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 303ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 471ms
> [bkit] TRUNCATED HERE — 92 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 174 lines omitted. Dropped content was NOT read.
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AwYz4n/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AwYz4n/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AwYz4n/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AwYz4n/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AwYz4n/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AwYz4n/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AwYz4n/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AwYz4n/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AwYz4n/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AwYz4n/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AwYz4n/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qj5pTB/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qj5pTB/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qj5pTB/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qj5pTB/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qj5pTB/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qj5pTB/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qj5pTB/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qj5pTB/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qj5pTB/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qj5pTB/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OvFFHR/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OvFFHR/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OvFFHR/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OvFFHR/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OvFFHR/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OvFFHR/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OvFFHR/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OvFFHR/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OvFFHR/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OvFFHR/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OvFFHR/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OvFFHR/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OvFFHR/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OvFFHR/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OvFFHR/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OvFFHR/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OvFFHR/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OvFFHR/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OvFFHR/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OvFFHR/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 733ms
 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 759ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 530ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 766ms
   ✓ template bkit-ci.yml, filled in (3)
     ✓ passes actionlint 300ms
stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > writes plugin prompts + workflow skills, and stamps the managed version
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md

stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-gflBHD/architecture.md — skipping (expected exactly one start/end)

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > never writes Codex's `.agents/skills/`
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md

 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 505ms
stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > is idempotent — a second render writes nothing
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > shipped Google role defaults render Neon while an explicit Carbon override affects only its role
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md

stdout | .bkit/core/engine/install/write.test.ts > retired settings entries — find and prune › upgrade prunes the over-broad Claude root rows and keeps the bare root rows
[bkit] .claude/settings.json: removed "Bash(rm -rf /*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf $HOME/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf ${HOME}/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr /*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr $HOME/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr ${HOME}/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > drops a retired entry even when the template is otherwise contained
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > dry run records the same write and leaves the file untouched
[bkit] .claude/settings.json: would remove "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a grant bkit would remove for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a second run after pruning writes nothing
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > writes plugin.json, hooks.json, both hook scripts, and emits the setup advisory
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a contained template with a retired entry writes the pruned document in the file's own order
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > warns when Codex is also installed (skill-overlap advisory)
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > stays silent about the overlap when Codex is absent
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

 ✓ .bkit/core/engine/install/write.test.ts (132 tests) 776ms
stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > antigravity-setup advisory describes SessionStart and hybrid swarm delegation
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 939ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (71 tests) 785ms
   ✓ question option format: one layout across the corpus (12)
     ✓ counts the option lines found per directory 418ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/shared/settings.test.ts (41 tests) 203ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 355ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 672ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 439ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 332ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 290ms
stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when model lookup missing for name
[bkit-install] Missing model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when model lookup missing for name
[bkit-install] Missing opencode model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 370ms
stderr | .bkit/core/engine/render/hosts.test.ts > applyAntigravityPrompt > exits non-zero when the Google model lookup is missing
[bkit-install] Missing antigravity model lookup for nope

 ✓ .bkit/core/engine/render/hosts.test.ts (148 tests) 181ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (53 tests | 3 skipped) 154ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (17 tests) 454ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 477ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 514ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (103 tests) 341ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (61 tests) 348ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 264ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 222ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 200ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 198ms
 ✓ .bkit/core/engine/render/trackers.test.ts (109 tests) 319ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 176ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 161ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (79 tests) 161ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 35ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 149ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 151ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (10 tests) 89ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 152ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 176ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (23 tests) 221ms
stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > upgrades a file with no consumer drift (update action)
[bkit-upgrade] upgrade: .claude/agents/bkit-foo.md

 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 265ms
stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > reports conflict when consumer drift detected (does NOT overwrite)
[bkit-upgrade] conflict: .claude/agents/bkit-foo.md — consumer drift detected, NOT overwriting

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > creates new files that do not yet exist on disk
[bkit-upgrade] upgrade: .claude/agents/bkit-new.md

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > dry-run does not write files but reports what would change
[bkit-upgrade] [dry-run] upgrade: .claude/agents/bkit-foo.md

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > multiple candidates: mixed update/conflict/skip
[bkit-upgrade] upgrade: .claude/agents/bkit-update.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > multiple candidates: mixed update/conflict/skip
[bkit-upgrade] conflict: .claude/agents/bkit-conflict.md — consumer drift detected, NOT overwriting

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > skips missing template files without throwing
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-YD2cxk/nonexistent.md — skipping .claude/agents/bkit-foo.md

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — skippedSeedable (#459) > block-merge skip is seedable even though disk carries consumer prose outside the block
[bkit-upgrade] upgrade (merge): docs/foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — skippedSeedable (#459) > a consumer edit survives a no-op upgrade and is a conflict on the next template change
[bkit-upgrade] conflict: .bkit/scripts/bkit-foo.sh — consumer drift detected, NOT overwriting

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — markered-text (#422) > template with a slash-prefixed HTML marker (// <!-- bkit:start -->) is classified html-comment, not slash-comment (site-9 mis-classification trap)
[bkit-upgrade] upgrade (merge): weird.js

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — markered-text (#422) > a marker-less consumer file gets the block appended, its own content kept
[bkit-upgrade] upgrade (merge): .claude/hooks/gateguard.cjs

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — markered-text (#422) > the shipped hook template upgrades to its generated form: shared parts spliced into the block
[bkit-upgrade] upgrade (merge): .claude/hooks/gateguard.cjs

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: auto-applies non-conflicting changes
[bkit-upgrade] upgrade: .claude/agents/bkit-foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: does NOT overwrite consumer drift (conflict preserved)
[bkit-upgrade] conflict: .claude/agents/bkit-foo.md — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .claude/agents/bkit-foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: returns conflicts list with relPath and content
[bkit-upgrade] conflict: .claude/agents/bkit-test.md — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .claude/agents/bkit-test.md

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 268ms
(node:40810) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:40810) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 180ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 113ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (111 tests) 205ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 91ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests) 98ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 157ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (11 tests) 128ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 120ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 82ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 44ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 108ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 88ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 81ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 94ms
(node:41261) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:41261) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:41261) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:41261) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 57ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (24 tests) 81ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 32ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 96ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 75ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 75ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 77ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 62ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (29 tests) 91ms
stdout | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
# bkit stats

> [!CAUTION]
> **Purpose:** This repo's workflow statistics, computed from `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `docs/deferrals.jsonl`. Workflow closes append the rows; rows a direct chat wrote (`utility`) are reported apart.
>
> **Rules:**
>
> - Generated — do not edit. `bkit stats` rewrites this file.

## Rows

<!-- prettier-ignore -->
| Kind | Workflow rows | Direct-chat rows |
| --- | --- | --- |
| outcome | 1 | 0 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 1 |

## Workflow runs

Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.

### Run durations

No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |

Attempt counters: 0 counted by the shell (trusted), 1 reported by the model (untrusted).

### Agent context peaks

No context data. A close records it from the Claude Code session that ran the workflow.

### Post-compaction rules re-reads

No compactions recorded (0/0, n/a).

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.

# bkit stats

> [!CAUTION]
> **Purpose:** This repo's workflow statistics, computed from `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `docs/deferrals.jsonl`. Workflow closes append the rows; rows a direct chat wrote (`utility`) are reported apart.
>
> **Rules:**
>
> - Generated — do not edit. `bkit stats` rewrites this file.

## Rows

<!-- prettier-ignore -->
| Kind | Workflow rows | Direct-chat rows |
| --- | --- | --- |
| outcome | 1 | 0 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 1 |

## Workflow runs

Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.

### Run durations

No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |

Attempt counters: 0 counted by the shell (trusted), 1 reported by the model (untrusted).

### Agent context peaks

No context data. A close records it from the Claude Code session that ran the workflow.

### Post-compaction rules re-reads

No compactions recorded (0/0, n/a).

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.


stderr | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
[bkit-stats] wrote .bkit/stats.md
[bkit-stats] wrote .bkit/stats.md

 ✓ .bkit/core/engine/commands/stats.test.ts (14 tests) 63ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (40 tests) 75ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 34ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 44ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 105ms
 ✓ .bkit/core/engine/install/modules/claude.test.ts (14 tests) 55ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 82ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 60ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 81ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 52ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 23ms
stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > writes the file when absent and records the write
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > is idempotent — a second run changes nothing
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > dry-run writes nothing but records the same write set (the `bkit check` drift signal)
[test] [dry-run] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > regenerates a hand-edited file whole
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > picks up consumer allowed-domains from .agents/context.md
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > records the fingerprint of its own domains list
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > moves the fingerprint when allowed-domains changes
[test] core: .bkit/allowlist.json
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > removes the retired copy bkit recorded and records the removal
[test] core: .bkit/allowlist.json
[test] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > dry-run keeps the retired copy but reports the removal
[test] [dry-run] core: .bkit/allowlist.json
[test] [dry-run] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > leaves a .cursor/allowlist.json bkit never recorded alone
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > is idempotent — a second run finds nothing to migrate
[test] core: .bkit/allowlist.json
[test] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (11 tests) 42ms
 ✓ .bkit/core/engine/render/models.test.ts (39 tests) 83ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 27ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 37ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 40ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 33ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 25ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (12 tests) 39ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 47ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 36ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (7 tests) 34ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 34ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 35ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 28ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 31ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (21 tests) 56ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797308785873.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797308785882.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797308785884.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1797308785901.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 49ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 35ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 34ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 25ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 24ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 25ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 23ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (7 tests) 21ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (19 tests) 23ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 20ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 14ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (5 tests) 20ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 12ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (4 tests) 16ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 7ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 13ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 13ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 13ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 11ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 11ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 9ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 12ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 12ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 9ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 8ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 15ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 5ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 7ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 6ms

 Test Files  196 passed (196)
      Tests  9825 passed | 3 skipped (9828)
   Start at  14:14:57
   Duration  690.53s (tests 98%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797308096128-72011-eb14931b607a-s9c4sR/reports/vitest-73907.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797308096128-72011-eb14931b607a-s9c4sR/reports/node-73757.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
  ok   keeps high and critical, drops moderate
  ok   a custom blocking table changes what blocks
  ok   an advisory with no acceptance is missing
  ok   accepted, in-date advisories pass
  ok   an acceptance is valid through its expiry day, expired the day after
  ok   an acceptance past its severity's limit is too long
  ok   an acceptance for an advisory no longer reported is stale
  ok   a row with no reason, a bad date, or a repeat is invalid
  ok   a report with no advisories has nothing to block
  ok   classifies a report as ok
  ok   classifies an unreachable registry by its network code
  ok   a registry that answered badly is a failure, not unreachable
  ok   empty or non-JSON output is a failure

13 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (155.560708ms)
  ok   keeps high and critical, drops moderate
  ok   a custom blocking table changes what blocks
  ok   an advisory with no acceptance is missing
  ok   accepted, in-date advisories pass
  ok   an acceptance is valid through its expiry day, expired the day after
  ok   an acceptance past its severity's limit is too long
  ok   an acceptance for an advisory no longer reported is stale
  ok   a row with no reason, a bad date, or a repeat is invalid
  ok   a report with no advisories has nothing to block
  ok   classifies a report as ok
  ok   classifies an unreachable registry by its network code
  ok   a registry that answered badly is a failure, not unreachable
  ok   empty or non-JSON output is a failure

13 passed, 0 failed
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (154.007333ms)
✔ format skips a changed symlink instead of failing on it (944.264417ms)
✔ format still fails a changed regular file prettier would rewrite (1434.6525ms)
✔ passes the limit args to the node --test stage (1652.802416ms)
✔ a changed workflow or prompt file runs the text ceiling test (117589.235667ms)
✔ a deleted tracked prompt file runs the text ceiling test (80.750125ms)
✔ a missing ceiling test file fails the named stage when a text path changed (63.467708ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (78.408209ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (72.966459ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (26.951791ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1934.753417ms)
✔ prose stage passes on a clean changed covered .md file (1226.364334ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (975.682416ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1724.912667ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (7401.257375ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2595.530333ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2191.9895ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (12.458208ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (1025.501292ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (167.460667ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (758.84775ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (468.451459ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (512.454125ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (333.293292ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (460.131042ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (360.882291ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (336.257209ms)
ℹ tests 28
ℹ suites 0
ℹ pass 28
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 140289.697167

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797308096128-72011-eb14931b607a-s9c4sR/reports/bats-pptYox tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..22
ok 1 stub: a response script keeps argv and exit status through the stable executable # in 34 ms
ok 2 stub: a missing response script fails instead of using the normal fixtures # in 34 ms
ok 3 stub: the response selector is cleared before running its body # in 31 ms
ok 4 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 43 ms
ok 5 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 46 ms
ok 6 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 45 ms
ok 7 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 39 ms
ok 8 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 65 ms
ok 9 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 37 ms
ok 10 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 100 ms
ok 11 stub: --paginate emits one document per page; --slurp collapses them into an array # in 113 ms
ok 12 refresh builds the register from the staged files, not HEAD or unstaged edits # in 680 ms
ok 13 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 474 ms
ok 14 refresh drops a file deleted in the index from the build # in 338 ms
ok 15 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 443 ms
ok 16 a run replaces the text between the markers and leaves the text outside them unchanged # in 231 ms
ok 17 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 147 ms
ok 18 an absent doc is built from the starter # in 115 ms
ok 19 a doc with one marker stops the run and is not written # in 119 ms
ok 20 a doc with the markers out of order stops the run and is not written # in 117 ms
ok 21 a hand-written doc without markers stops the run and is not written # in 112 ms
ok 22 a marker named inside a sentence is not taken for a marker line # in 109 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/workflows/local-gate-audit.test.ts .bkit/core/engine/commands/ci/push-gate.ts .bkit/core/engine/commands/land.test.ts .bkit/core/engine/commands/land.ts .bkit/core/engine/commands/lib.test.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/workflow/branches-lock.integration.test.ts .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests-changed.test.ts .bkit/core/engine/commands/workflow/tests-changed.ts .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.ts .bkit/core/engine/shared/settings.test.ts .bkit/core/engine/shared/settings.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/node/SKILL.md .agents/skills/node/rules/assets/graceful-server.test.ts .agents/skills/node/rules/assets/graceful-server.ts .agents/skills/node/rules/async-patterns.md .agents/skills/node/rules/caching.md .agents/skills/node/rules/environment.md .agents/skills/node/rules/error-handling.md .agents/skills/node/rules/flaky-tests.md .agents/skills/node/rules/graceful-shutdown.md .agents/skills/node/rules/logging.md .agents/skills/node/rules/modules.md .agents/skills/node/rules/node-modules-exploration.md .agents/skills/node/rules/performance.md .agents/skills/node/rules/profiling.md .agents/skills/node/rules/streams.md .agents/skills/node/rules/stuck-processes-and-tests.md .agents/skills/node/rules/testing.md .agents/skills/node/rules/typescript.md .agents/skills/node/tile.json .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/workflows/local-gate-audit.test.ts .bkit/core/engine/commands/ci/push-gate.ts .bkit/core/engine/commands/land.test.ts .bkit/core/engine/commands/land.ts .bkit/core/engine/commands/lib.test.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/workflow/branches-lock.integration.test.ts .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests-changed.test.ts .bkit/core/engine/commands/workflow/tests-changed.ts .bkit/core/engine/commands/workflow/tests-lock.in … [bkit] line shortened, 1990 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/templates.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/prompts/bkit-build-plan-gaps-remediate.md --glob=.bkit/core/prompts/bkit-build-plan-tasks.md --glob=.bkit/core/prompts/bkit-debug-failure-remediate.md --glob=.bkit/core/prompts/bkit-debug-failure-soak.md --glob=.bkit/core/workflows/bkit-build.md --glob=DETAILS.md --glob=docs/capabilities.md --glob=docs/testing.md
✔ 0 errors, 0 warnings and 0 suggestions in 11 files.
passed: true
skipped: null
files: 11

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] 2 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 2008 of 4442 lines (159 KB of 372 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
