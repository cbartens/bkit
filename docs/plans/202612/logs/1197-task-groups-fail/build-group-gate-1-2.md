
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/templates.md .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/templates.md .bkit/templates/scripts/graphify/bkit-graphify.sh .bkit/version DETAILS.md dist/commands/workflow/steps.js docs/capabilities.md docs/deployments.md docs/testing.md package.json scripts/gate/bkit-gate-changed.mjs scripts/gate/bkit-gate-changed.test.mjs scripts/gate/bkit-text-ceiling.mjs scripts/graphify/bkit-graphify.sh tests/shell/bkit-graphify-refresh.bats

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1197-task-groups-fail build-group-gate-1 is waiting for tests (up to 1200s), 1st in line: in use by bkit tests run bkit:gate:changed 1127-build-agents-read build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read (pid 3143, since 15:16:27), last run took 0m0s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1300-manager-s-answer (pid 70453, since 15:29:48), last run took 0m2s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1197-task-groups-fail build-group-gate-1 is waiting for tests (still, 1 min so far) (up to 1200s), 1st in line: in use by bkit tests run bkit:gate:changed 1127-build-agents-read build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read (pid 3143, since 15:16:27), last run took 0m0s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1300-manager-s-answer (pid 70453, since 15:29:48), last run took 0m2s

[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (303 tests) 148392ms
   ✓ closed workflow runs do not supply a slop base to the full gate 1618ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 1262ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 7568ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 2102ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 426ms
     ✓ expires a persisted helper when the Darwin boot session changes 399ms
     ✓ expires conservatively for unreadable Darwin identity null 521ms
     ✓ expires conservatively for unreadable Darwin identity "" 519ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 449ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1785ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 376ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 441ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 394ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 336ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 428ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 393ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 407ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 312ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 373ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 1078ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 412ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 424ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 331ms
     ✓ PASS is 0 failures with or without reports 699ms
     ✓ clears a previous attempt's reports before the gate runs 356ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 397ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 937ms
     ✓ a log under the outbox is named main-checkout relative in the record 796ms
     ✓ a log small enough is copied whole: not clamped, raw null 746ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 583ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 2026ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 683ms
     ✓ numbers runs within the workflow's active run and per step 1595ms
     ✓ tests run --file records the tested snapshot on its test-run row 905ms
     ✓ a FAIL test-run row records each failing case as file and name 716ms
     ✓ a PASS test-run row records no failed tests 1849ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 926ms
     ✓ without --file no row is written and the output carries row null 681ms
     ✓ preserves the formal result when local evidence capture is unavailable 2402ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 1173ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1995ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 734ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 548ms
     ✓ the nothing-to-run row records the tested snapshot 594ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 478ms
     ✓ an empty selection whose raw log cannot be written records no PASS 486ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1560ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1239ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1797ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1520ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1010ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 406ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1094ms
     ✓ changed-since refuses a sha that names no commit 370ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 935ms
     ✓ a deleted file that no file mentions passes and the log says so 708ms
     ✓ a failed importer search runs the whole check 911ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1341ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 866ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 1674ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 664ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 787ms
     ✓ a failing required push gate leaves the failed marker 586ms
     ✓ uncommitted code blocks the receipt until it is committed 1083ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 742ms
     ✓ only the required push gate records a receipt 1023ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 1043ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 595ms
     ✓ a planned test that passes is a vacuous gap, exit 1 383ms
     ✓ a planned test absent from a loaded report is a missing gap 494ms
     ✓ a file that fails to load is a red of kind red-not-loaded 749ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 480ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 526ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 836ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 398ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1034ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 507ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 546ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1825ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 738ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1861ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 1197ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1584ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 683ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 649ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 946ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 725ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 1157ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 502ms
       ✓ a resumed tests red skips a taken-over entry 903ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 1754ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 1635ms
     ✓ green: a passed-accepted test is already landed, not a gap 832ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 756ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 886ms
     ✓ green: --group audits only that group's tasks 550ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 945ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 919ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 936ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 1014ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 1067ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 995ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1287ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 850ms
     ✓ green: lists each gap kind, with the runner output 911ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1673ms
       ✓ green accepts an honoured exception for a never-written test file 380ms
       ✓ green keeps a missing test file with no exception as not-green 316ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 606ms
       ✓ green keeps an excepted existing test that fails as not-green 650ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 971ms
       ✓ green clears an exception-only task from a human commit 497ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 833ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 718ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 565ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 731ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 2315ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 906ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 937ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 965ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 763ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 1272ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 3114ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 947ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 1040ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 946ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 1226ms
     ✓ within one run, a change after the red is touched even when it is committed 766ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 739ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 1439ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 1027ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 1348ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 1639ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 161066ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ works in the main checkout on its own branch: no worktree, no copy, no install 726ms
     ✓ adopts the main checkout even when called from a linked worktree 854ms
     ✓ design refuses to work in place on dev 572ms
     ✓ plan refuses to work in place on dev 689ms
     ✓ build refuses to work in place on dev 552ms
     ✓ design and plan in place on main are refused 705ms
     ✓ still adopts a cloud session branch whose upstream is main 969ms
     ✓ refuses a detached HEAD 547ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 4027ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 653ms
     ✓ the adopted linked worktree holds the log directory 720ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 1038ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 2974ms
     ✓ says so when the adopted worktree has no hooks directory 3239ms
     ✓ does not report a ~ hooks directory that exists 2129ms
     ✓ names no package install for a missing hooks directory outside the checkout 1584ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 2072ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 2872ms
     ✓ may debug in place on dev 1665ms
     ✓ never in place on main 412ms
     ✓ adopts in place when the session is already on feat/{fid} 554ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1473ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1795ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1663ms
     ✓ a new run of the same FID rewrites startSha 2721ms
     ✓ a resume of the same FID reuses the record 2435ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 2754ms
       ✓ drops a commit id that is not on the branch 2988ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 2697ms
       ✓ writes an empty commit list when the run has no run-commits row 2736ms
       ✓ ignores a row from before the open run started 2461ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2786ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 3146ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 2315ms
       ✓ ignores the row on origin/dev when the run there is closed 3268ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 3744ms
         ✓ wins over the row on origin/dev, which is then not needed 3739ms
         ✓ wins over the row in the checkout's own log while the run is open 2771ms
         ✓ still drops a commit id that is not on the branch 2742ms
         ✓ is ignored and removed when the checkout's log shows the run closed 2714ms
         ✓ is ignored when it was parked for another workflow 2932ms
         ✓ is removed once the record is rebuilt 2898ms
         ✓ is removed when the live record already stands for the open run 2470ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 1157ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 1239ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1650ms
     ✓ a stale record without a lock is replaced 1645ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 1198ms
     ✓ refuses inherited unpublished dev commits in every ship mode 4595ms
     ✓ names inherited commits and ship recovery in the refusal 884ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 1324ms
     ✓ ship names a missing feat branch 437ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 1261ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 359ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 379ms
     ✓ fails with a fetch error when there is no origin to rebase onto 604ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 672ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 622ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 636ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 309ms
     ✓ never commits an entry only the main checkout's copy list names 384ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 444ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 319ms
     ✓ tells a caller inside the removed worktree where to cd 333ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 1214ms
       ✓ preserves staged-only mode during landed cleanup 1119ms
       ✓ preserves staged-only type during landed cleanup 1059ms
       ✓ preserves staged-only deletion during landed cleanup 1342ms
       ✓ removes landed staged content when both index and working contents are on dev 1300ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 1533ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 2682ms
         ✓ still refuses appended friction rows as uncommitted 1496ms
         ✓ still refuses friction rows alone as uncommitted 1327ms
         ✓ still refuses another dirty path as uncommitted 1511ms
         ✓ still refuses an edited committed row as uncommitted 1595ms
         ✓ still refuses a removed committed row as uncommitted 1521ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 1338ms
       ✓ deletes the proved local and remote branch at their landed tips 1419ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1421ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 2159ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 2061ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 1609ms
       ✓ still refuses as not-landed when a branch file differs from local dev 1658ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 699ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 667ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 341ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 413ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 1116ms
   ✓ resolveFeatureWorktree (3)
     ✓ resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees 356ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 2471ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 564ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 415ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 837ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 961ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1503ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 361ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 610ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 2330ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 796ms
     ✓ addWorktree Codex guidance keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in 383ms
     ✓ worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid} 881ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 1265ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in 393ms
     ✓ addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it 358ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in 345ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (150 tests) 321761ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 902ms
   ✓ the corpus matches the instructions store (9)
     ✓ has no findings 37007ms
     ✓ every prompt and workflow has the three header blocks 682ms
     ✓ sync has nothing left to rewrite 17390ms
     ✓ every clause reaches the cut-off of one surface it applies to 2129ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 29895ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 36845ms
   ✓ the plan-supersession-inventory clause (1)
     ✓ plan-supersession-inventory covers superseded whole test files via DELETE and in-file cases via UPDATE 66875ms
   ✓ fully retired clauses (6)
     ✓ output-cap's sentence stays inline in the abort handover prompt 387ms
   ✓ the Template Instructions tables match the prompts (2)
     ✓ every label's rows list exactly the prompts that carry it 355ms
   ✓ the recovery precedence contract (1)
     ✓ renders one recovery precedence contract for all hosts and tracker adapters 442ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 32085ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 28634ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 31141ms
   ✓ retired strategy clauses stay recorded and synced carriers match instructions.md 36469ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 78548ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1644ms
   ✓ preserves the requested event for selected-workflow verification 715ms
   ✓ requires selected other-workflow success at the exact pushed head 2264ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1140ms
     ✓ saves the failed job count without the capstone job 315ms
     ✓ a CI selection keeps the failed job names, capstone left out 616ms
     ✓ counts the capstone job when it is the only failed job 311ms
     ✓ saves no failed job count when no job failed 340ms
     ✓ filters branch and PR discovery by configured workflow and exact head 751ms
     ✓ freezes explicit workflow run attempt and all failed job pages 311ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1595ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1617ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1905ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1837ms
     ✓ checks the named repository base and fails closed on missing evidence 610ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 414ms
     ✓ rejects MCP green runs from another workflow at the same head 409ms
     ✓ rejects MCP capstone jobs belonging to another run 751ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 641ms
     ✓ --fetch refreshes origin/<branch> before gating 667ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 661ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 302ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1135ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 684ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 920ms
     ✓ a failed re-trigger push names the cause in the log 555ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1144ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1924ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 759ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 607ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 753ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 728ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 415ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 971ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 1012ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 575ms
     ✓ CLI: verdict JSON, body scan, exit codes 700ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 508ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1585ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 1536ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 1370ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1049ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 752ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 403ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 321ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 490ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 415ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1370ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 561ms
       ✓ without --repo no call gains a --repo flag 549ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 2075ms
     ✓ an unmoved head needs no CI wait: validated at the code head, nothing dispatched 360ms
     ✓ exits 1 when the PR head cannot be read, 80 when gh needs auth 348ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 328ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 385ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 342ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 353ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 447ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 382ms
     ✓ debug: a failure test run is a failed run 383ms
     ✓ debug: a timed_out test run is a failed run 376ms
     ✓ debug: a startup_failure test run is a failed run 401ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 347ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 303ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 683ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 514ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 827ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 541ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 515ms
     ✓ --file and --step go together 389ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2733ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 627ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 509ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 519ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 545ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 630ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 568ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 688ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 592ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 667ms
 ✓ .bkit/core/engine/commands/land.test.ts (51 tests) 65403ms
   ✓ pushToDev (37)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 1660ms
     ✓ runs code.ts through its declared gate in the built checkout 1675ms
     ✓ runs code.ts through its declared gate in the built checkout 1660ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1618ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1912ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1505ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1686ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1572ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 939ms
     ✓ runs the full gate for replayed debug code 1194ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1826ms
     ✓ installs local dependencies against the built target tree 1910ms
     ✓ runs the configured frozen install even without root dependencies 1333ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 1362ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 1406ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 1386ms
     ✓ never pushes local dev commits missing from origin/dev 1239ms
     ✓ dev moved: rebuilds on the new dev and pushes again 2474ms
     ✓ dev moved before every push: exhausted, nothing landed 3578ms
     ✓ any other refusal is returned, not retried 1290ms
     ✓ pushToDev replays a commit range onto origin/dev 1466ms
     ✓ a replay retries on the new dev when dev moved 2730ms
     ✓ pushToDev log line names what it lands 1269ms
     ✓ runs no git hooks in the throwaway checkout, and says so 1411ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1373ms
     ✓ a push that fails without a server answer is returned once, never retried 1412ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1734ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1062ms
     ✓ lands from a clone whose fetch refspec omits dev 1546ms
     ✓ build throwing stops the landing and removes the throwaway checkout 347ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 1642ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 0 other active run(s) 4120ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 1 other active run(s) 3178ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 2 other active run(s) 3448ms
     ✓ still blocks the push when a landing gate exits 0 after modifying a tracked file 1556ms
     ✓ keeps engine journaling enabled for normal bkit calls outside the landing gate 3231ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (323 tests) 168270ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 324ms
     ✓ requires content in an unfinished list section before recording the review 402ms
     ✓ accepts an ordinary status example as evidence in a completed reviewer report 357ms
     ✓ preserves comment examples, completed comments and explicitly allowed None 421ms
     ✓ accepts section suffixes and ignores commented completion sections 486ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 350ms
   ✓ interrupted reviewer reports (7)
     ✓ requires copied context while repairing only the authored review 362ms
     ✓ repairs two unfinished siblings individually before recording the review 577ms
     ✓ re-asks for missing and empty reviewer reports without writing status 425ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 4005ms
     ✓ requires nonempty unfenced reviewer sections 588ms
   ✓ test-round completion evidence (7)
     ✓ finishes local runner evidence containing ordinary pending status text 339ms
     ✓ requires the recorded local test artifact when capture is derived 517ms
     ✓ requires local evidence for the Build producer named by its clamp log 1362ms
     ✓ finishes validated CI evidence rounds without local clamp records 532ms
     ✓ finishes a CI round only with its own failed job count 584ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 320ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 381ms
     ✓ done --group writes group on the row 347ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 602ms
     ✓ carries extra fields, parsed as JSON when they are JSON 399ms
     ✓ reports a failed commit with exit 8 without writing the row 519ms
     ✓ a failed commit leaves no row staged in the index 401ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 546ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 482ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 687ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 371ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 623ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 399ms
     ✓ --ref reads the status file as committed on that ref, not from disk 524ms
     ✓ --ref exits 3 when the ref does not carry the status file 588ms
     ✓ fails on a placeholder left in the artifact 462ms
     ✓ fails when the row's verdict differs from the artifact's 369ms
     ✓ fails when the row does not list the artifact, or carries another attempt 341ms
     ✓ fails on a missing artifact 347ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 359ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 469ms
   ✓ bkit steps finish (33)
     ✓ preserves challenge findings in the event when a later round overwrites the report 305ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 516ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 675ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 520ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 610ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 396ms
       ✓ keeps derived text out of comment bodies and commit descriptions 559ms
     ✓ a true | false header field is true when any agent sets it true 433ms
     ✓ finishes debug-failure-remediate without a Strategy header 310ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 451ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 603ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 852ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1226ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 804ms
     ✓ --post needs --number; without --post there is no tracker key 503ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 302ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 591ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 568ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 332ms
     ✓ --attempt-of checks the row carries the derived counter 373ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ steps finish refuses a third output from a successful graph refresh 1115ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 3132ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 2225ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 393ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 1040ms
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 959ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 394ms
     ✓ does not count a fenced line under ## CRITICAL as an item 323ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 338ms
     ✓ counts numbered items under ## CRITICAL 316ms
     ✓ counts plus items under ## CRITICAL 316ms
   ✓ bkit steps finish — a build code step makes the generated output current first (33)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 801ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1693ms
     ✓ steps finish bounds generation and records timeout without committing 1364ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1579ms
     ✓ the gaps-remediate and holistic steps build the output too 2106ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 649ms
     ✓ a step that is not a code step never runs bkit:generate 653ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 2004ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1979ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 2031ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 593ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 955ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1384ms
     ✓ --commit=none does not run bkit:generate 335ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1138ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 839ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1217ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1082ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1233ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 891ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 1002ms
     ✓ refuses steps done for build-plan-tests in the build workflow 446ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 1029ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 486ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 649ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 644ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1314ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1892ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1301ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 793ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 1254ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 922ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence 345ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 644ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 343ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 421ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 380ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 934ms
     ✓ refuses a code conflict and aborts the rebase on the spot 1086ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1134ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 947ms
     ✓ produces byte-identical output to merge=union 1627ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1374ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1209ms
     ✓ refuses a lockfile whose regenerate command fails 906ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1870ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1901ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 1098ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1308ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1356ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 2009ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 1023ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 775ms
       ✓ runs (0) with the landed path count once dev moved 1301ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 609ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 1122ms
         ✓ compares with origin/dev when local dev is behind it 1420ms
         ✓ names the ref it skipped on when local dev and origin/dev match 828ms
         ✓ errors (2) when --against is given as well 619ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1592ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 2406ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 4165ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 820ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 756ms
     ✓ --mode=abort pushes when the branch has no open PR 1051ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 1018ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 889ms
     ✓ --open-pr carries the MCP answer and skips gh 1041ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1979ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1999ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 4263ms
     ✓ skip-ci HEAD on the replay is refused 1731ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 4068ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 1546ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 3526ms
     ✓ a fetch that fails exits 10 1214ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 1115ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 1366ms
     ✓ scan-diff attributes deletion to its old test ins… 1361ms
     ✓ scan-diff consumes each moved assertion once and … 1893ms
     ✓ scan-diff does not match identical assertions fro… 1873ms
     ✓ scan-diff does not match the same leaf test name … 1739ms
     ✓ scan-diff does not match a same-named test with d… 1878ms
     ✓ scan-diff does not match a same-named test with c… 1054ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 972ms
     ✓ --paths with no match exits 1 1134ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 803ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1415ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1676ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1168ms
     ✓ scan-diff ignores a removed comment in a test file 999ms
     ✓ scan-diff ignores an assertion moved within the file 1095ms
     ✓ scan-diff still reports a removed assertion 917ms
     ✓ scan-diff reports an assertion re-added only outside the test file 958ms
     ✓ scan-diff finds an added pytest mark skip 1132ms
     ✓ scan-diff finds an added unittest skip 1032ms
     ✓ scan-diff finds an added bare skip call 839ms
     ✓ scan-diff ignores a quoted skip in a documentation file 974ms
     ✓ scan-diff ignores a marker literal in a non-test source file 870ms
     ✓ scan-diff ignores an assertion whose expectation changed 845ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 767ms
     ✓ scan-diff reports a deleted test file 912ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 689ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 5052ms
     ✓ publishes local code with a CI running head before bookkeeping 5248ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 6308ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 4384ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 3241ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 4086ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2050ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2567ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3694ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2443ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 2370ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1416ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1579ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 781ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2209ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2405ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 2039ms
     ✓ --merge-docs skips an empty bkit:generate script 1798ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1523ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2025ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2678ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1679ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2021ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 3248ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1579ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 692ms
     ✓ exits 10 when the fetch fails 715ms
     ✓ refuses --merge-docs with --head, and an unknown --head 749ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1808ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1721ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1728ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1527ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1868ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1610ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1314ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1758ms
     ✓ a failed install stops ship (16) 1728ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1654ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1379ms
     ✓ exits 10 when the fetch fails 1185ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 785ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 3272ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2624ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2302ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1278ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 4711ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 828ms
     ✓ reports undeclared and runs nothing with an empty script 810ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1059ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1228ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 860ms
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
     ✓ openDecision gate ignores a Gate line below the header 409ms
     ✓ reads Test attempt from a tests pause 372ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 3976ms
     ✓ workflows fail before the lock keeps the waiting next label 311ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 753ms
     ✓ merged ship failure preserves label order while replacing stale next labels 416ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 1204ms
     ✓ writes no row when status.jsonl does not exist 748ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 620ms
     ✓ aborts a rebase only when one is in progress 1806ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 1286ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 1265ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 1303ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 1525ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 1601ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1416ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 1044ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 2198ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 746ms
     ✓ --max-exceeded says a handover is due without any sentinel 564ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 534ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 537ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 552ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 445ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 441ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 390ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 436ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 441ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 376ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 445ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 406ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 2362ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 2581ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1166ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 1002ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 1090ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 1277ms
     ✓ skips an error file in the log folder that is a directory 1165ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 1300ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 1307ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 1203ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 398ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 480ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 466ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 627ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 485ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 543ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 351ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 404ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 1186ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 377ms
     ✓ bkit workflows fail treats an empty --next-step as absent 473ms
     ✓ a debug run in SOAK mode always needs a handover 924ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1824ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1675ms
     ✓ workflows fail derives every closed-list cause and validates --cause 8984ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 1183ms
       ✓ counts subagents of an earlier chat the run's session rows name 1129ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 2902ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 1047ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 3223ms
       ✓ records no context block, and still closes, outside a Claude Code session 1085ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 1024ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 2091ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 1801ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 1401ms
     ✓ records ending held and publish false on the workflow-done row 1265ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 960ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 1179ms
     ✓ an unwritable stats path is logged and never fails the close 1231ms
     ✓ appends the completeness row before the workflow-done row 1500ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 1272ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 1467ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 2511ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 1870ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 1876ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 3620ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 1756ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 2464ms
     ✓ --number without --outbox is a usage error 1738ms
     ✓ --flush is ship only 439ms
   ✓ bkit workflows handover (62)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 930ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 809ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 4495ms
     ✓ --flush with nothing to record commits and pushes nothing 3165ms
     ✓ --flush carries the named worktree's logs into the dev commit 4254ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 3532ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 4080ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 4101ms
     ✓ closePr titles the PR by the record it carries 3674ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 17496ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 6880ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 6018ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3493ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3300ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3599ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3346ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3948ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 5445ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 15470ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3326ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3323ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2350ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1223ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 6280ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 3148ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 6021ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3174ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2416ms
     ✓ a close that landed releases the lock 3186ms
     ✓ removes the worktree before it releases the lock 3220ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 363ms
     ✓ names the branch, not the remote-tracking ref, in each URL 442ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 956ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 479ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 352ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 357ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1572ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 525ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2782ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2899ms
       ✓ a run closed by workflow-failed keeps no parked copy 2660ms
       ✓ a run closed by workflow-done keeps no parked copy 2744ms
       ✓ a FAILED run gets no row 2900ms
       ✓ a DONE run gets no row 2765ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2579ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 382ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ --summary prints the file and keeps a copy in --outbox 902ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 1268ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 341ms
     ✓ a folder outside the outbox sessions folder is kept 310ms
   ✓ bkit workflows start — the run's progress link (3)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 2082ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 764ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1542ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 613ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 2131ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 554ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 382ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 755ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 579ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 685ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 791ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 333ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 65046ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 691ms
     ✓ names each net-new and worsened finding in the log and the JSON 470ms
     ✓ fails on a net score rise with no net count change 418ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 465ms
     ✓ treats a net score at or below 0.001 as float noise 409ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 519ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 346ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 599ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 483ms
     ✓ exits 4 on a dropped net field instead of silently passing 464ms
     ✓ exits 4 on no summary instead of silently passing 481ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 6162ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1644ms
     ✓ a genuinely new finding fails the gate 1254ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1277ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 1483ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 401ms
     ✓ exits 1 naming the files outside, whatever the commit message says 461ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 753ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 488ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 482ms
> [bkit] TRUNCATED HERE — 94 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 430ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 392ms
     ✓ staging failure: exit 4 and no commit is created, no false success 393ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 452ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 484ms
> [bkit] TRUNCATED HERE — 64 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 430ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 445ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 315ms
       ✓ real appended decision revisions reach only their run summary after resume 1241ms
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (31 tests) 42391ms
   ✓ verified incremental push gates (31)
     ✓ keeps the later failure when two full gates overlap on the same commit 2776ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2753ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 344ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 373ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 421ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 3450ms
     ✓ does not fall back through a malformed later success receipt 1805ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1037ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1226ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1119ms
     ✓ a gate that has not finished leaves no failed receipt 816ms
     ✓ the restore step leaves another worktree's .failed file alone 960ms
     ✓ a pending attempt whose process is gone is not treated as running 3008ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 2385ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 908ms
     ✓ does not record a committed tree 703ms
     ✓ records no proof for a failed gate or lighter gate 1292ms
     ✓ requires integration proof when integration is declared 1380ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2447ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 5463ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 4168ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1665ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1871ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1129ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2899ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1641ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1527ms
> [bkit] TRUNCATED HERE — 55 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1575ms
     ✓ counts files committed since --base 690ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1095ms
     ✓ runs nothing and exits 0 when no file changed 567ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 689ms
> [bkit] TRUNCATED HERE — 68 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 427ms
     ✓ invalidates missing corrupt and unsupported progress cache 988ms
     ✓ contains cache read and write failures as standalone degradation 462ms
     ✓ uses legacy receipts and contains receipt failures 348ms
     ✓ records an engine-action row and skips the same key + body on a re-run 348ms
   ✓ label writes (5)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 458ms
     ✓ refuses a PR from dev, main, or the base itself 382ms
     ✓ retries a failed create once, and exits 5 when it fails twice 311ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1994ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 422ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 417ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ exits 80 without updating when gh cannot read dev's required checks 308ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 415ms
   ✓ bkit prs verbose-ci (4)
     ✓ strips the marker, with or without its bkit prefix 314ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick of a raise that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 706ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1614ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 449ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick -n run while a rebase is paused
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
     ✓ lower --worktree updates ceilings from unstaged prompt edits without git add 339ms
     ✓ worktree lower preserves staged defaults and refuses increases 933ms
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 776ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 684ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 764ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 629ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 794ms
     ✓ check, lower and update each fail with one line naming the record when it is not valid JSON 336ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 2392ms
> [bkit] TRUNCATED HERE — 49 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 507ms
     ✓ subdirectory root checks HEAD ancestors relative to root 1990ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 357ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 4727ms
 ✓ .bkit/core/engine/commands/workflow/repo.test.ts (46 tests) 12288ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 407ms
     ✓ counts commits behind origin/dev and the divergence age 552ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 683ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ from a worktree, still names the main checkout and its outbox 340ms
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
     ✓ review open settles a stale same-round rejected check when superseded by a fresh HEAD check 529ms
     ✓ review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact 816ms
     ✓ review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails 304ms
     ✓ review check records finding-check row against plan-review attempt-2 row lacking round and design-review snapshots 367ms
     ✓ review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup 371ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 601ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 353ms
     ✓ follows summary cursors even when the first page is shorter than the limit 458ms
     ✓ reports excluded intervals as unread even when pagination finishes 337ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 405ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 301ms
   ✓ Vercel runtime context block (/bin/sh) (11)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ follows summary cursors even when the first page is shorter than the limit 429ms
     ✓ reports excluded intervals as unread even when pagination finishes 315ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 353ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > ignores unreadable Codex rollouts outside the run window unless the run names them
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 625ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1035ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 379ms
     ✓ challenge gate without --base sizes only the branch's own lines 511ms
   ✓ bkit challenge merge — shared findings integration (17)
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 489ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1364ms
     ✓ runGit names ENOBUFS when output passes the limit 1045ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 965ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 455ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1030ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 13044ms
   ✓ bkit roadmap mirror (8)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 625ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1934ms
     ✓ a refused dev push is logged, never fails the close 2036ms
     ✓ an unreachable remote is logged, never fails the close 580ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (114 tests) 4733ms
   ✓ bkit counters route --point (9)
> [bkit] TRUNCATED HERE — 994 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 394 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 2291ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 516ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 627ms
     ✓ normalizeEvidenceFile returns repo-relative paths from a repo subdirectory so checkStaleEvidence detects edits 422ms
> [bkit] TRUNCATED HERE — 95 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 77 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (37 tests) 3370ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 489ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 379ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 601ms
> [bkit] TRUNCATED HERE — 122 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1471ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 314ms
     ✓ limits execSync and execFileSync the same way 608ms
     ✓ stops a child that ignores SIGTERM at the remaining time 304ms
> [bkit] TRUNCATED HERE — 72 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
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

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 763ms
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

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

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

 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 641ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 558ms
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 645ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (24 tests) 222ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 504ms
stdout | .bkit/core/engine/install/modules/claude.test.ts > renderClaudeAgentsCommands & applyClaudeAutoCompactWindow > renderClaudeAgentsCommands inserts configured autoCompactWindow as last frontmatter key on agents only
[bkit] write: .claude/commands/bkit-auto.md
[bkit] write: .claude/commands/bkit-build.md
[bkit] write: .claude/commands/bkit-debug.md
[bkit] write: .claude/commands/bkit-design.md
[bkit] write: .claude/commands/bkit-plan.md
[bkit] write: .claude/commands/bkit-ship.md
[bkit] write: .claude/agents/bkit-audit-generate.md
[bkit] write: .claude/agents/bkit-build-challenge-1.md
[bkit] write: .claude/agents/bkit-build-challenge-2.md
[bkit] write: .claude/agents/bkit-build-install-skills.md
[bkit] write: .claude/agents/bkit-build-plan-convert.md
[bkit] write: .claude/agents/bkit-build-plan-current.md
[bkit] write: .claude/agents/bkit-build-plan-gaps-remediate.md
[bkit] write: .claude/agents/bkit-build-plan-tasks.md
[bkit] write: .claude/agents/bkit-build-plan-tests.md
[bkit] write: .claude/agents/bkit-build-plan-verify.md
[bkit] write: .claude/agents/bkit-debug-abort-handover.md
[bkit] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit] write: .claude/agents/bkit-debug-failure-soak.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-3.md
[bkit] write: .claude/agents/bkit-design-generate.md
[bkit] write: .claude/agents/bkit-design-organise.md
[bkit] write: .claude/agents/bkit-design-review-1.md
[bkit] write: .claude/agents/bkit-design-review-2.md
[bkit] write: .claude/agents/bkit-design-spike.md
[bkit] write: .claude/agents/bkit-design-update.md
[bkit] write: .claude/agents/bkit-plan-generate.md
[bkit] write: .claude/agents/bkit-plan-review-1.md
[bkit] write: .claude/agents/bkit-plan-review-2.md
[bkit] write: .claude/agents/bkit-plan-scope-check.md
[bkit] write: .claude/agents/bkit-plan-update.md
[bkit] write: .claude/agents/bkit-ship-conflict-resolve.md
[bkit] write: .claude/agents/bkit-ship-deferred-sweep.md
[bkit] write: .claude/agents/bkit-ship-update-docs.md
[bkit] write: .claude/agents/bkit-utility-compress-markdown.md
[bkit] write: .claude/agents/bkit-utility-update-decisions.md
[bkit] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit] write: .claude/agents/bkit-utility-update-documentation.md
[bkit] write: .claude/agents/bkit-utility-update-failures.md
[bkit] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit] write: .claude/agents/bkit-utility-update-roadmap.md
[bkit] write: .claude/agents/bkit-utility-update-tracker.md

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 120ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 320ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 161ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 358ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 277ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 554ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 334ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (106 tests) 298ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests) 98ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 439ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 535ms
(node:956) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:956) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (89 tests) 228ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (71 tests) 319ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 401ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (19 tests) 375ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (11 tests) 399ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (19 tests) 384ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 106ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 114ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (34 tests) 177ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 143ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 316ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 306ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 246ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (54 tests) 131ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 105ms
 ✓ .bkit/core/engine/shared/settings.test.ts (49 tests) 320ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (49 tests) 230ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (78 tests) 397ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (83 tests) 247ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (53 tests | 3 skipped) 148ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 200ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 170ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 103ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 179ms
stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > upgrades a file with no consumer drift (update action)
[bkit-upgrade] upgrade: .claude/agents/bkit-foo.md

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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-upgrade-test-B1A9mk/nonexistent.md — skipping .claude/agents/bkit-foo.md

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — skippedSeedable (#459) > block-merge skip is seedable even though disk carries consumer prose outside the block
[bkit-upgrade] upgrade (merge): docs/foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — skippedSeedable (#459) > a consumer edit survives a no-op upgrade and is a conflict on the next template change
[bkit-upgrade] conflict: .bkit/scripts/bkit-foo.sh — consumer drift detected, NOT overwriting

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — markered-text (#422) > template with a slash-prefixed HTML marker (// <!-- bkit:start -->) is classified html-comment, not slash-comment (site-9 mis-classification trap)
[bkit-upgrade] upgrade (merge): weird.js

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — markered-text (#422) > a marker-less consumer file gets the block appended, its own content kept
[bkit-upgrade] upgrade (merge): .claude/hooks/gateguard.cjs

 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 175ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 378ms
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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 172ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 247ms
stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when model lookup missing for name
[bkit-install] Missing model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when model lookup missing for name
[bkit-install] Missing opencode model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyAntigravityPrompt > exits non-zero when the Google model lookup is missing
[bkit-install] Missing antigravity model lookup for nope

 ✓ .bkit/core/engine/render/hosts.test.ts (148 tests) 161ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 31ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (315 tests) 412ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (39 tests) 153ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 76ms
 ✓ .bkit/core/engine/render/trackers.test.ts (110 tests) 341ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 134ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 15ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 72ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 138ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 151ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 8ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (28 tests) 102ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-managed-1798177409852.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-managed-1798177409856.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-managed-1798177409872.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-slash-1798177409883.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 49ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 9ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 111ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 58ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 83ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 106ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 150ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 50ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 110ms
(node:12533) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:12533) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:12533) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:12533) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 54ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 95ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (21 tests) 75ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 24ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (28 tests) 102ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 93ms
 ✓ .bkit/core/engine/render/models.test.ts (40 tests) 139ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 55ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 116ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 54ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 30ms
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

 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 24ms
stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > moves the fingerprint when allowed-domains changes
[test] core: .bkit/allowlist.json
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > records widenedFingerprint of the Cursor and Codex list
[test] core: .bkit/allowlist.json
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > moves widenedFingerprint when allowed-domains changes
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

 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 56ms
stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > is idempotent — a second run finds nothing to migrate
[test] core: .bkit/allowlist.json
[test] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 57ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 25ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (13 tests) 41ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (27 tests) 44ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 92ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 61ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 42ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 52ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 33ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 12ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (63 tests) 30ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 36ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 25ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 21ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 23ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 35ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 27ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 15ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 17ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (3 tests) 18ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 21ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 45ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 35ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 12ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 45ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 60ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 24ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 18ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 20ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 29ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 29ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 8ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 10ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 10ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 11ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 15ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 9ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 10ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 7ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 5ms

 Test Files  204 passed (204)
      Tests  10572 passed | 3 skipped (10575)
   Start at  15:32:02
   Duration  693.14s (tests 98%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-gate-exec-gen-1798176636261-54347-5da66d13a856-66HDjJ/reports/vitest-74362.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-gate-exec-gen-1798176636261-54347-5da66d13a856-66HDjJ/reports/node-74245.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (162.512875ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (153.721292ms)
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (213.581458ms)
✔ changed gate executes selected checks and propagates failures (2404.956209ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (573.222084ms)
✔ format skips a changed symlink instead of failing on it (1398.521959ms)
✔ format still fails a changed regular file prettier would rewrite (1545.925833ms)
✔ passes the limit args to the node --test stage (1957.108208ms)
✔ a changed workflow or prompt file runs the text ceiling test (272024.734583ms)
✔ a changed or deleted rules master runs the text ceiling test (141.195209ms)
✔ a deleted tracked prompt file runs the text ceiling test (93.23675ms)
✔ a missing ceiling test file fails the named stage when a text path changed (88.479042ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (86.344166ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (93.411042ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (51.20775ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1810.170334ms)
✔ prose stage passes on a clean changed covered .md file (1570.7645ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1142.695334ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1400.482667ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (5250.891542ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2442.936792ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2340.628791ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (14.28775ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (1314.053084ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (160.940084ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (797.20275ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (399.738375ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (392.404583ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (334.521084ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (483.668875ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (399.422792ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (402.208583ms)
ℹ tests 32
ℹ suites 0
ℹ pass 32
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 296932.233167

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-gate-exec-gen-1798176636261-54347-5da66d13a856-66HDjJ/reports/bats-YpL7ME tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..24
ok 1 stub: a response script keeps argv and exit status through the stable executable # in 35 ms
ok 2 stub: a missing response script fails instead of using the normal fixtures # in 36 ms
ok 3 stub: the response selector is cleared before running its body # in 43 ms
ok 4 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 38 ms
ok 5 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 63 ms
ok 6 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 30 ms
ok 7 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 25 ms
ok 8 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 35 ms
ok 9 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 25 ms
ok 10 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 64 ms
ok 11 stub: --paginate emits one document per page; --slurp collapses them into an array # in 110 ms
ok 12 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 763 ms
ok 13 worktree refresh preserves staged defaults and writes only graph documents # in 1283 ms
ok 14 refresh builds the register from the staged files, not HEAD or unstaged edits # in 537 ms
ok 15 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 652 ms
ok 16 refresh drops a file deleted in the index from the build # in 418 ms
ok 17 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 657 ms
ok 18 a run replaces the text between the markers and leaves the text outside them unchanged # in 247 ms
ok 19 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 145 ms
ok 20 an absent doc is built from the starter # in 111 ms
ok 21 a doc with one marker stops the run and is not written # in 108 ms
ok 22 a doc with the markers out of order stops the run and is not written # in 112 ms
ok 23 a hand-written doc without markers stops the run and is not written # in 106 ms
ok 24 a marker named inside a sentence is not taken for a marker line # in 106 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/templates.md .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/templates.md DETAILS.md dist/commands/workflow/steps.js docs/capabilities.md docs/deployments.md docs/testing.md package.json scripts/gate/bkit-gate-changed.mjs scripts/gate/bkit-gate-changed.test.mjs scripts/gate/bkit-text-ceiling.mjs
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/templates.md --glob=DETAILS.md --glob=docs/capabilities.md --glob=docs/deployments.md --glob=docs/testing.md
✔ 0 errors, 0 warnings and 0 suggestions in 6 files.
passed: true
skipped: null
files: 6

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.3.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> bkit ci slop

[bkit-ci] base c864a31583b3e365e734776e70f0dc653efc59ff (c864a31583b3e365e734776e70f0dc653efc59ff) vs working tree
[bkit-ci] added 3, resolved 3, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: c864a31583b3e365e734776e70f0dc653efc59ff
base: c864a31583b3e365e734776e70f0dc653efc59ff
added: 3
resolved: 3
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

[bkit:gate:changed] instructions: tsx .bkit/core/engine/tools/instructions.ts

[bkit:gate:changed] mirror: bkit check
[bkit-check] Running in check (dry-run) mode
[bkit-check] [dry-run] Running core payload pass
[bkit-check] [dry-run] Running bkit docs pass
[bkit-check] [dry-run] Running template copies pass
[bkit-check] 0 write(s) would occur.
[bkit] What's new in v6.3.0: [6.3.0] — 2026-12-08
Added, Changed, Fixed, Upgrade Notes

==========================================================
bkit advisories
==========================================================

15 finding(s) — 0 blocker, 15 advisory.

INSTRUCTIONS FOR AN AI AGENT — copy this file (or specific items) into a coding assistant to apply each item. Each ACTION is self-contained.

--- 1/15 [advisory] bkit-build-publish-remote ---
Detect: package.json `bkit.workflows.build.publish.remote` is not `true`, so a cloud or CI run still publishes.
Action: Delete `bkit.workflows.build.publish.remote` or set it to `true`; hold a local build with `bkit.workflows.build.publish.local` set to `false`.

--- 2/15 [advisory] plan-task-markers-missing ---
Detect: 3 plans have no task markers and will be converted to group and task blocks on the next `/bkit-build` of their FID: `docs/plans/202610/504-example-project-plan.md`, `docs/plans/202610/650-workflows-prompt-alone-plan.md`, `docs/plans/202610/651-sops-env-backup-plan.md`.
Action: Nothing to do by hand: this matters only for builds still to run, and plans of shipped FIDs are not listed.

--- 3/15 [advisory] cursor-gui-isolation ---
Detect: Cursor's MCP token placeholders (${BKIT_GH_TOKEN}, …) resolve from process.env. Dock/Finder-launched Cursor does not inherit the login-shell / direnv env.
Action: [cursor] Use `bkit cursor` to launch Cursor — it execs the binary directly with .bkit/.env merged into the environment so MCP tokens resolve correctly. Quit Cursor first (a running instance will not see the new env). Alternative: `launchctl setenv BKIT_GH_TOKEN "$BKIT_GH_TOKEN"` (session-scoped; must re-run after reboot) then relaunch from Dock.

--- 4/15 [advisory] opencode-setup ---
Detect: opencode host installed (provider: openrouter). The opencode CLI and your provider credentials are required before running agents.
Action: opencode setup for provider "openrouter":

  1. Set BKIT_OPENROUTER_API_KEY in your environment / .bkit/.env:
     BKIT_OPENROUTER_API_KEY=<your-api-key>
  2. Provider base URL is pre-seeded: https://openrouter.ai/api/v1.
  3. Launch opencode: `opencode` (CLI, reads .opencode/opencode.json automatically), or
     `bkit opencode` to launch the desktop app with .bkit/.env merged into its environment.
     macOS GUI apps launched from the Dock/Finder do not inherit the login-shell / direnv
     env — {env:KEY} placeholders in opencode.json resolve empty without this. Quit the
     running app first (a running instance ignores the new env).
  4. Model IDs: all four providers (openrouter, ollama, opencode-zen, opencode-go) install ready-to-run curated per-agent pins. Re-pin any agent via .bkit/prompts.md § Model Overrides or by probing the provider's live /v1/models — see .bkit/providers.md § Provider models. NOTE: every ollama pin (deepseek-v4.1-flash:1214) needs a paid Ollama plan. opencode-go pins (deepseek-v4.1-flash, gemini-4-argon) — prefer pins that stay within the Go 5h usage window; opencode-zen pins are existence-validated via models.dev (the /zen/v1/models REST probe cannot see Go-only models — models.dev is the source of truth).
  5. Verify with: `bkit doctor` (credentials + tools) and `bkit status` (installed hosts + providers).

--- 5/15 [advisory] codex-setup ---
Detect: codex host installed (.codex/agents + .agents/skills/bkit-*).
Action: Four things that differ from the other hosts:
1. TRUST THE LAYER. Codex loads project-local hooks only once the `.codex/` layer is trusted. Until then GateGuard and ReadGuard are installed and never fire.
2. Workflows are SKILLS here, not slash commands: invoke `$bkit-design`, not `/bkit-design`.
3. Per-agent `tools:` is NOT enforced. Codex has no tool allowlist, so every agent gets the full built-in tool set. See .bkit/providers.md.
4. SHELL READS OF SECRET FILES. Private-key shell reads are configured to deny, not verified on a real Codex host: a command that prints a private key's content or sends it off the machine (`cat`, `head`, `grep`, `dd if=`, `git show HEAD:key.pem`, `openssl rsa -in`, `curl -d @key.pem`, `scp key.pem host:`) for `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519`, `*.pem`, `*.p12`, `*.pfx` or `*.key`, or for a glob that can match one (`~/.ssh/*`). A command that only uses a key (`ssh -i`, `curl --cacert`) runs with a note. The rule goes by file name, so a renamed or copied key, a path in a variable, and `xargs`, `find -exec` or a script language are not caught. To act on it: trust the `.codex/` layer (item 1), keep private keys out of the repo, and check the deny on a real Codex host before relying on it: trust the `.codex/` layer, write a synthetic `id_rsa` containing no real key, ask Codex to run `cat ./id_rsa`, and confirm a control that the same hook denies (`bkit tests jump`) is also denied; if the control is not denied the hook did not run. A shell read of a `.env` file is refused once: the first call is refused with a note, and the identical retry runs and is logged. That slows an agent down but does not stop it, so keep secrets out of reach with direnv (`.envrc`) and do not rely on this hook to protect `.env` files.

--- 6/15 [advisory] antigravity-setup ---
Detect: antigravity host installed as a workspace plugin (.agents/plugins/bkit/: plugin.json + skills/bkit-* + agents/ + hooks.json).
Action: Three things that differ from the other hosts:
1. Workflows are SKILLS here, not slash commands: Antigravity discovers them under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` (the plugin activates per project — no toggle).
2. Workflow skills resolve one effective `model` and `effort` per subagent (reading `.agents/plugins/bkit/agents/<name>.md` and honoring any explicit dispatch pin) and spawn in fresh contexts: `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort, and `swarm` (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief) whenever model or effort differs (leaving the role pending if `swarm` is unavailable, never silently falling back).
3. Rules (`SessionStart`), GateGuard, ReadGuard and guardrails (`PreToolUse` on IDE + App 2.0 tool names: `write_to_file` / `replace_file_content` / `multi_replace_file_content` / `write_file` / `edit_file` / `view_file` / `read_file` / `run_command`) are wired from `.agents/plugins/bkit/hooks.json`. See .bkit/providers.md.

--- 7/15 [advisory] antigravity-codex-skill-overlap ---
Detect: Codex and Antigravity are both installed — Antigravity's skill selector now lists BOTH the Codex workflow skills (`.agents/skills/bkit-<wf>/SKILL.md`) and the Antigravity plugin skills (`.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md`).
Action: In Antigravity, invoke the WORKFLOW skills from the plugin under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` — they carry Antigravity's tool vocabulary (`invoke_subagent`, `swarm`, fresh-shell `run_command` cwd guidance, plugin subagent paths). The `.agents/skills/bkit-*` copies are Codex's install and name Claude/Codex tools Antigravity does not have. If you only use one host, the other's skills are harmless but may appear in the picker.

--- 8/15 [advisory] tracker-setup-github ---
Detect: bkit tracker is configured as `github`. GitHub Issues + Projects v2 is the active tracker.
Action: GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in your host's MCP config: `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode), `.codex/config.toml` (Codex) or, for Antigravity, `agy mcp add` (writes `~/.gemini/config/mcp_config.json`).

--- 9/15 [advisory] cloud-router ---
Detect: Cloud agents: post-CI auto-routing is configured for `claude` (`.github/workflows/bkit-cloud.yml` present). The Claude GitHub App is required — run `/install-github-app` (Claude Code CLI) once if not already done.
Action: The workflow requires: the `BKIT_ANTHROPIC_API_KEY` repo secret OR the `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables (keyless workload identity federation), the Claude GitHub App (`/install-github-app`), and GitHub Actions write permissions (org AND repo). See the `bkit-auto-setup` advisory (emitted by `bkit install --auto=claude`) and bkit's `cloud.md` § Post-CI auto-routing for the full checklist.

bkit's agents comment as you, so every workflow those comments trigger notifies you, even ones that skip. To see only failures: GitHub → Settings → Notifications → System → Actions → "Only notify for failed workflows".

--- 10/15 [advisory] anthropic-api-key-secret-missing ---
Detect: gh confirms neither the `BKIT_ANTHROPIC_API_KEY` repo secret nor both `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables are set on this GitHub repo.
Action: `.github/workflows/bkit-cloud.yml`'s claude job needs one claude credential; without it, the job exits no-op. Set ONE of:

- API key:

    gh secret set BKIT_ANTHROPIC_API_KEY --body='<paste-value-here>'

- Workload identity federation (keyless): Claude Console → Settings → Workload identity → Connect workload → GitHub Actions creates the issuer, service account and federation rule. Then:

    gh variable set ANTHROPIC_FEDERATION_RULE_ID --body='fdrl_...'
    gh variable set ANTHROPIC_ORGANIZATION_ID --body='<organization-uuid>'

  Optional: `ANTHROPIC_SERVICE_ACCOUNT_ID` (`svac_...`) and `ANTHROPIC_WORKSPACE_ID` (`wrkspc_...`, needed when the rule covers more than one workspace).

Then verify: `gh secret list` / `gh variable list`. The workflow itself does not need redeploying — both are read at run time.

--- 11/15 [advisory] host-user-approval-policy-Users-christian-codex-config-toml ---
Detect: /Users/christian/.codex/config.toml: approval_policy = "on-request" makes Codex prompt for commands the guard refuses once.
Action: Set approval_policy to "never" or "on-failure" in /Users/christian/.codex/config.toml, or run Codex with that setting per project. bkit does not write this file.

--- 12/15 [advisory] host-user-approvals-reviewer-Users-christian-codex-config-toml ---
Detect: /Users/christian/.codex/config.toml: approvals_reviewer = "user" routes every approval to a person.
Action: Remove approvals_reviewer or set it to "auto_review" in /Users/christian/.codex/config.toml. bkit does not write this file.

--- 13/15 [advisory] actions-write-permissions-missing ---
Detect: GitHub Actions default workflow permissions on this repo are read-only and/or PR creation by Actions is disabled. `.github/workflows/bkit-cloud.yml` cannot push status commits or open/merge PRs — `actions/checkout` and `gh pr create` will 403.
Action: Grant Actions write access at BOTH org and repo level:

    Settings -> Actions -> General -> Workflow permissions
    - Read and write permissions
    - Allow GitHub Actions to create and approve pull requests

Or via CLI (repo level):

    gh api -X PUT repos/{owner}/{repo}/actions/permissions/workflow -f default_workflow_permissions=write -F can_approve_pull_request_reviews=true

The org-level toggle is not readable with a repo-scoped token — if the repo setting looks correct but workflows still 403, check the organization Actions policy (it can override the repo).

--- 14/15 [advisory] cloud-secrets-three-locations ---
Detect: The secrets bkit's cloud integration uses must also be set in each cloud location you use. Bkit cannot verify dashboard state — surface the checklist so you don't ship a half-configured cloud setup.
Action: Set each secret in the required locations:

1. **GitHub Actions** (used by bkit-cloud.yml and your own workflows):
       gh secret set BKIT_ANTHROPIC_API_KEY --body='<value>'

       Verify: `gh secret list | grep -E 'BKIT_ANTHROPIC_API_KEY'`

       Keyless alternative for bkit-cloud.yml (workload identity federation): leave the secret unset and set the `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables (`gh variable set`) from a Claude Console federation rule.

       BKIT_ANTHROPIC_API_KEY is read from the Anthropic dashboard (https://console.anthropic.com/settings/keys); `.bkit/.env` holds the same value. The Claude GitHub App (`/install-github-app`) is also required for `cloud=claude`.

2. **Cursor Cloud Agents**: open `https://cursor.com/dashboard/cloud-agents` → your environment → **Secrets** tab. Add each secret as a **Runtime Secret** (loaded as an env var, redacted from the agent's transcript). Cursor reads `.cursor/Dockerfile` + `.cursor/environment.json` from the repo but secrets come from this dashboard only; the resolved paste-ready values are in `.cursor/bkit-cloud.md` (gitignored).

3. **Claude Code (web)**: open `https://claude.ai/code` → environment selector → your environment → **Environment variables**. Paste the block from `.claude/bkit-cloud.md` (gitignored), which also carries the setup script and network list. Claude reads both from the dashboard, NOT from the repo, so changes here do not require a commit.

4. **Codex Cloud**: open ChatGPT → **Settings > Codex Cloud > Environments** → your environment → **Environment variables**. Paste the block from `.codex/bkit-cloud.md` (gitignored), which also carries the install script and allowed domains.

**Context-fetch (`/bkit-debug` in the cloud):** if you run the debug workflow in these cloud agents, the observability creds your `.agents/context.md` context-fetch blocks use (e.g. `VERCEL_TOKEN`, `SUPABASE_ACCESS_TOKEN`) must ALSO be set in the same dashboards above — non-interactively, since headless agents cannot `vercel login`. These are operator/observability READ creds, not app-runtime secrets. Commit the non-secret selectors (team scope / project ref / `--environment`) in your copied block so they need no dashboard entry. The CLIs those blocks call install automatically in the cloud from each block's `context-fetch:provision` sibling — no manual setup.

Same VALUE in all places.

--- 15/15 [advisory] test-integration-env-not-asserted ---
Detect: `package.json#scripts.test:integration` exists, but no real-service env gating (TEST_REAL_APIS, SUPABASE_SERVICE_ROLE, service-role URL, or a `supabase start` chain) was found in the script, the CI workflow lane that runs it, or the vitest integration config.
Action: Confirm integration tests actually exercise real services — otherwise the CI integration step (your own, or the one in bkit's bkit-ci.yml template once adopted) is a no-op (KN-23 false-confidence loop). Provision the real-service env at ANY one of these layers (all are recognised):

  - script: "test:integration": "TEST_REAL_APIS=true SUPABASE_URL=$SUPABASE_DEV_URL vitest run --config=vitest.integration.config.ts"
  - CI lane: set `TEST_REAL_APIS` / export the service-role URL / chain `supabase start` around `turbo run test:integration` in the `.github/workflows/*.yml` job that runs it (keeps local `pnpm test:integration` env-agnostic)
  - vitest integration config: document/enforce the per-file `TEST_REAL_APIS` guard in the config the script `--config`s to.

Mocked by design (real-service coverage lives in E2E)? Opt out in the root package.json:

    "bkit": { "advisories": { "ignore": ["test-integration-env-not-asserted"] } }

==========================================================

[bkit-check] Wrote .bkit/advisories.md (15 items).

[bkit:gate:changed] graph: pnpm bkit:graph:check

> @cbartens/bkit@6.3.0 bkit:graph:check /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> bash scripts/graphify/bkit-graphify.sh check

Updating code graph in . (no LLM needed)...
[graphify watch] 47 file(s) not classified (no supported extension or shebang), skipped: .env.example, .git, .gitattributes, .gitignore, .graphifyignore, .npmignore (+41 more)
[graphify watch] Incremental: re-extracting 1 of 564 scanned files that changed since the last build.
  AST cache: 0/1 files served from cache (0%); 1 to extract
[graphify] backed up curated graph (4 files) -> 2026-12-25/
Graph has 9859 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 282 community nodes, 1663 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 9859 nodes, 26575 edges, 282 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] +1 import edges into docs/graphify-out/graph.json (26576 links total)
Loading existing graph...
Graph: 9859 nodes, 26575 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2026-12-25/
Done - 282 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at f3be39411.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/templates.md .bkit/templates.md DETAILS.md docs/capabilities.md docs/deployments.md docs/testing.md

0/8 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 2087 of 4965 lines (161 KB of 416 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
