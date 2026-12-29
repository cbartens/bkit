
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/engine/commands/ci/push-gate.ts .bkit/core/engine/commands/land.test.ts .bkit/core/engine/commands/land.ts .bkit/core/engine/commands/lib.test.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/workflow/branches-lock.integration.test.ts .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/tests-changed.test.ts .bkit/core/engine/commands/workflow/tests-changed.ts .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts .bkit/core/engine/commands/workflow/tests.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.ts .bkit/core/engine/shared/settings.test.ts .bkit/core/engine/shared/settings.ts .bkit/version dist/commands/ci/push-gate.js dist/commands/land.js dist/commands/lib.js dist/commands/workflow/branches.js dist/commands/workflow/junit.js dist/commands/workflow/tests-changed.js dist/commands/workflow/tests.js dist/commands/workflow/workflows.js dist/install/modules/core.js dist/shared/settings.js package.json vitest.setup.ts

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1225-test-commands-enforce build-group-gate-1 is waiting for tests (up to 60s), 1st in line: in use by 1785-task2-unit — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1785-server-proxied-web (pid 27537, since 09:56:56), last run took 0m18s; bkit tests run bkit:gate:changed build-group-gate-9-fix — /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change (pid 46863, since 09:43:53), last run took 29m46s

[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (113 tests) 83617ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1277ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 419ms
     ✓ the adopted linked worktree holds the log directory 354ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 327ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1498ms
     ✓ says so when the adopted worktree has no hooks directory 838ms
     ✓ does not report a ~ hooks directory that exists 667ms
     ✓ names no package install for a missing hooks directory outside the checkout 707ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 676ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 842ms
     ✓ may debug in place on dev 366ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 903ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1042ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1397ms
     ✓ a new run of the same FID rewrites startSha 1999ms
     ✓ a resume of the same FID reuses the record 1662ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1807ms
       ✓ drops a commit id that is not on the branch 1764ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1828ms
       ✓ writes an empty commit list when the run has no run-commits row 1651ms
       ✓ ignores a row from before the open run started 1862ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2055ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 2093ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 2065ms
       ✓ ignores the row on origin/dev when the run there is closed 2258ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1911ms
         ✓ wins over the row on origin/dev, which is then not needed 2329ms
         ✓ wins over the row in the checkout's own log while the run is open 1835ms
         ✓ still drops a commit id that is not on the branch 2196ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1961ms
         ✓ is ignored when it was parked for another workflow 1835ms
         ✓ is removed once the record is rebuilt 1610ms
         ✓ is removed when the live record already stands for the open run 1381ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 724ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 904ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 955ms
     ✓ a stale record without a lock is replaced 1040ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 865ms
     ✓ refuses inherited unpublished dev commits in every ship mode 2808ms
     ✓ names inherited commits and ship recovery in the refusal 603ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 698ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 745ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 328ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 325ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 339ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 342ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 362ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 738ms
       ✓ preserves staged-only mode during landed cleanup 788ms
       ✓ preserves staged-only type during landed cleanup 745ms
       ✓ preserves staged-only deletion during landed cleanup 713ms
       ✓ removes landed staged content when both index and working contents are on dev 770ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 887ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 1350ms
         ✓ still refuses appended friction rows as uncommitted 808ms
         ✓ still refuses friction rows alone as uncommitted 659ms
         ✓ still refuses another dirty path as uncommitted 791ms
         ✓ still refuses an edited committed row as uncommitted 806ms
         ✓ still refuses a removed committed row as uncommitted 837ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 746ms
       ✓ deletes the proved local and remote branch at their landed tips 880ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1124ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1378ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1350ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 957ms
       ✓ still refuses as not-landed when a branch file differs from local dev 872ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 334ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 359ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 622ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (296 tests) 91447ms
   ✓ interrupted reviewer reports (7)
     ✓ re-asks for missing and empty reviewer reports without writing status 318ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 2246ms
     ✓ requires nonempty unfenced reviewer sections 349ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 353ms
     ✓ requires local evidence for the Build producer named by its clamp log 545ms
     ✓ finishes a CI round only with its own failed job count 386ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 371ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 489ms
     ✓ reports a failed commit with exit 8 without writing the row 441ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 374ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 314ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 580ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 301ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 554ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 368ms
     ✓ --ref reads the status file as committed on that ref, not from disk 398ms
     ✓ --ref exits 3 when the ref does not carry the status file 500ms
     ✓ fails on a placeholder left in the artifact 400ms
     ✓ fails when the row does not list the artifact, or carries another attempt 333ms
     ✓ fails on a missing artifact 341ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 344ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 509ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 358ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 503ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 327ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 420ms
     ✓ --derived-artifact (13)
       ✓ keeps derived text out of comment bodies and commit descriptions 416ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 411ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 418ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 519ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 378ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 542ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 805ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 455ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 547ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 441ms
     ✓ --attempt-of checks the row carries the derived counter 322ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 751ms
     ✓ writeStepRow refuses when a recorded path changed 864ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 440ms
     ✓ writeStepRow appends its commit sha to the record 803ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 762ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 358ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 679ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 602ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 743ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 432ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1001ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 654ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 608ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 399ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1034ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 474ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 474ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 546ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 482ms
     ✓ the tests step's finish passes its own group's and taken-over tests 725ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 422ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 389ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 314ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 366ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 418ms
     ✓ the refusal names the recorded baseline to restore 332ms
     ✓ refuses a later code step that changes a BLOCKED change again 428ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 413ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 675ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 366ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 341ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 398ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 389ms
     ✓ the same contradicted finish run again adds no second task or row 448ms
     ✓ exit 11 adds a takeover while the owning task is open 424ms
     ✓ a mixed refusal names both tests and words the problem for each kind 518ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 507ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 331ms
     ✓ preserves the baseline blob in a legacy additive change record 410ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 624ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 574ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 685ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 619ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 364ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 364ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 533ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 550ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 700ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 425ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 687ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 303ms
     ✓ does not count an artifact the run found committed when it started 362ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 377ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 706ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1051ms
     ✓ the gaps-remediate and holistic steps build the output too 1566ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 379ms
     ✓ an empty bkit:generate script counts as undeclared 389ms
     ✓ a step that is not a code step never runs bkit:generate 394ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 964ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 902ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 925ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 574ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 892ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1003ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 696ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1041ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 845ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 828ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1156ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1938ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 765ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 775ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 619ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 794ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 708ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 717ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 720ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 895ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 506ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 911ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 364ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 341ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 343ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (281 tests) 62171ms
   ✓ closed workflow runs do not supply a slop base to the full gate 765ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 594ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3101ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1254ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 984ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 351ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 327ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 305ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 861ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 320ms
     ✓ numbers runs within the workflow's active run and per step 946ms
     ✓ tests run --file records the tested snapshot on its test-run row 362ms
     ✓ a FAIL test-run row records each failing case as file and name 363ms
     ✓ a PASS test-run row records no failed tests 854ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 348ms
     ✓ preserves the formal result when local evidence capture is unavailable 1023ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 533ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1195ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 437ms
     ✓ the nothing-to-run row records the tested snapshot 358ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 315ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 951ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 752ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1092ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 781ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 481ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 528ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 521ms
     ✓ a deleted file that no file mentions passes and the log says so 365ms
     ✓ a failed importer search runs the whole check 498ms
     ✓ --changed-since=feature-base starts at the feature's start commit 566ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 444ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 718ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 348ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 361ms
     ✓ a failing required push gate leaves the failed marker 314ms
     ✓ uncommitted code blocks the receipt until it is committed 570ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 358ms
     ✓ only the required push gate records a receipt 438ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 518ms
   ✓ bkit tests red / green (52)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 301ms
     ✓ a file that fails to load is a red of kind red-not-loaded 364ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 366ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 523ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 700ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 382ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 614ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 435ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 829ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 328ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 365ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 485ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 354ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 444ms
       ✓ a resumed tests red skips a taken-over entry 414ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 490ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 685ms
     ✓ green: a passed-accepted test is already landed, not a gap 330ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 338ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 347ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 414ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 489ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 544ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 519ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 664ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 353ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 577ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 365ms
     ✓ green: lists each gap kind, with the runner output 396ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 756ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 328ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 421ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 415ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 317ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 372ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 306ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 355ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 361ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1053ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 411ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 42679ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 535ms
     ✓ names each net-new and worsened finding in the log and the JSON 348ms
     ✓ fails on a net score rise with no net count change 317ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 334ms
     ✓ treats a net score at or below 0.001 as float noise 316ms
     ✓ passes when the change only resolves findings 359ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 311ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 375ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 357ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 355ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 335ms
     ✓ exits 4 on a dropped net field instead of silently passing 343ms
     ✓ exits 4 on no summary instead of silently passing 346ms
     ✓ exits 4 on output that is not JSON instead of silently passing 329ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 533ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 5482ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4170ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1031ms
     ✓ a genuinely new finding fails the gate 800ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 800ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 767ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 759ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1253ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 434ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 315ms
     ✓ exits 1 when the remote head is not an ancestor (a rewritten PR head) 313ms
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 545ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 483ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 329ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 526ms
     ✓ exits 0 when an audit template changes only below its bkit:end, and says why 317ms
     ✓ refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end 328ms
     ✓ refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end 303ms
     ✓ refuses an audit template whose bkit:end line itself changes, beside one changed only below its bkit:end 329ms
     ✓ refuses an audit template that is new at the pushed commit, beside one changed only below its bkit:end 345ms
     ✓ refuses an audit template that is deleted at the pushed commit, beside one changed only below its bkit:end 330ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 334ms
     ✓ refuses an audit template that gains a second bkit:end line, beside one changed only below its bkit:end 308ms
     ✓ refuses docs/templates/sub/bkit-audit-x.md changed only below its bkit:end, beside an audit template changed only below 317ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 380ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 383ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 410ms
     ✓ --target=main refuses a change to an audit template's project section only 507ms
     ✓ --target=main accepts a plans-only range 329ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 484ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 409ms
     ✓ --target=main refuses an audit template's project section even when minPushPaths matches docs/** 335ms
     ✓ --target=main refuses a docs/audits file whose name has non-ASCII characters 311ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 419ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 411ms
     ✓ --target=main refuses a new audit template with no bkit markers even when minPushPaths matches docs/** 322ms
     ✓ --target=main refuses an audit template edit when a second end marker sits in its project section 345ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 347ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 424ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 335ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 436ms
     ✓ --target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref 335ms
     ✓ --target=main refuses a docs/audits change when a local tag named origin/main shadows the remote-tracking ref 365ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 650ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 660ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (145 tests) 125659ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 510ms
   ✓ the corpus matches the instructions store (8)
     ✓ has no findings 17644ms
     ✓ every prompt, workflow and utility agent has the three header blocks 558ms
     ✓ sync has nothing left to rewrite 11300ms
     ✓ every clause reaches the cut-off of one surface it applies to 1743ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 16725ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 16846ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 17983ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 18651ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 23070ms
 ✓ .bkit/core/engine/commands/land.test.ts (46 tests) 36293ms
   ✓ pushToDev (32)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 1216ms
     ✓ runs code.ts through its declared gate in the built checkout 1238ms
     ✓ runs code.ts through its declared gate in the built checkout 1172ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1195ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1327ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1060ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1082ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 996ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 581ms
     ✓ runs the full gate for replayed debug code 788ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1290ms
     ✓ installs local dependencies against the built target tree 1541ms
     ✓ runs the configured frozen install even without root dependencies 977ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 961ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 1003ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 1152ms
     ✓ never pushes local dev commits missing from origin/dev 1050ms
     ✓ dev moved: rebuilds on the new dev and pushes again 1817ms
     ✓ dev moved before every push: exhausted, nothing landed 2637ms
     ✓ any other refusal is returned, not retried 1155ms
     ✓ pushToDev replays a commit range onto origin/dev 1233ms
     ✓ a replay retries on the new dev when dev moved 1775ms
     ✓ pushToDev log line names what it lands 920ms
     ✓ runs no git hooks in the throwaway checkout, and says so 912ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 999ms
     ✓ a push that fails without a server answer is returned once, never retried 919ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1347ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 881ms
     ✓ lands from a clone whose fetch refspec omits dev 1153ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 1239ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 53786ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1246ms
   ✓ preserves the requested event for selected-workflow verification 604ms
   ✓ requires selected other-workflow success at the exact pushed head 1755ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 869ms
     ✓ a CI selection keeps the failed job names, capstone left out 467ms
     ✓ filters branch and PR discovery by configured workflow and exact head 530ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1192ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1136ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1134ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1077ms
     ✓ checks the named repository base and fails closed on missing evidence 394ms
     ✓ rejects MCP capstone jobs belonging to another run 426ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 440ms
     ✓ --fetch refreshes origin/<branch> before gating 407ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 421ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1106ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 355ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 536ms
     ✓ a failed re-trigger push names the cause in the log 342ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 767ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1346ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 615ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 384ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 499ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 494ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 636ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 722ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 376ms
     ✓ CLI: verdict JSON, body scan, exit codes 558ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 318ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1008ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 735ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 762ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 712ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 494ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 506ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 374ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1234ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 329ms
       ✓ without --repo no call gains a --repo flag 319ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1417ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 382ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 541ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 436ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 359ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1971ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 511ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 412ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 376ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 475ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 536ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 482ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 498ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 461ms
     ✓ openDecision gate is null without the header 331ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2193ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 481ms
     ✓ merged ship failure preserves label order while replacing stale next labels 301ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 709ms
     ✓ writes no row when status.jsonl does not exist 322ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 356ms
     ✓ aborts a rebase only when one is in progress 818ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 591ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 634ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 393ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1164ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 362ms
     ✓ --max-exceeded says a handover is due without any sentinel 300ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 362ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 377ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 395ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 350ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 367ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1109ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 919ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 546ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 482ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 500ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 394ms
     ✓ skips an error file in the log folder that is a directory 435ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 540ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 577ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 541ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 348ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 306ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 332ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 512ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 343ms
     ✓ a debug run in SOAK mode always needs a handover 379ms
   ✓ bkit workflows close (31)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1038ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 702ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 849ms
     ✓ records ending held and publish false on the workflow-done row 817ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 489ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 549ms
     ✓ an unwritable stats path is logged and never fails the close 557ms
     ✓ appends the completeness row before the workflow-done row 638ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 587ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 831ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1074ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 677ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 660ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 550ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 579ms
     ✓ --number without --outbox is a usage error 536ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 693ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 714ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 552ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1616ms
     ✓ --flush with nothing to record commits and pushes nothing 916ms
     ✓ --flush carries the named worktree's logs into the dev commit 1596ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1973ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2312ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2045ms
     ✓ closePr titles the PR by the record it carries 2027ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14342ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3278ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3620ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2252ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2029ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2111ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2267ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2187ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3233ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13336ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2009ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2107ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 3960ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2080ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1519ms
     ✓ a close that landed releases the lock 2042ms
     ✓ removes the worktree before it releases the lock 1895ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 306ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 696ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 336ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 717ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 400ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1925ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1936ms
       ✓ a run closed by workflow-failed keeps no parked copy 1952ms
       ✓ a run closed by workflow-done keeps no parked copy 1941ms
       ✓ a FAILED run gets no row 2038ms
       ✓ a DONE run gets no row 1949ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1704ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 373ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 443ms
     ✓ refuses a code conflict and aborts the rebase on the spot 544ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 709ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 432ms
     ✓ produces byte-identical output to merge=union 915ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 691ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 851ms
     ✓ refuses a lockfile whose regenerate command fails 495ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1010ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 990ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 740ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1031ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 914ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1168ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 711ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 475ms
       ✓ runs (0) with the landed path count once dev moved 861ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 500ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 701ms
         ✓ compares with origin/dev when local dev is behind it 1091ms
         ✓ names the ref it skipped on when local dev and origin/dev match 546ms
         ✓ errors (2) when --against is given as well 464ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 962ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1459ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2027ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 513ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 687ms
     ✓ --mode=abort pushes when the branch has no open PR 636ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 567ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 463ms
     ✓ --open-pr carries the MCP answer and skips gh 619ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 989ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1143ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2404ms
     ✓ skip-ci HEAD on the replay is refused 782ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1809ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 647ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 966ms
     ✓ a fetch that fails exits 10 414ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 552ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 516ms
     ✓ scan-diff attributes deletion to its old test ins… 546ms
     ✓ scan-diff consumes each moved assertion once and … 513ms
     ✓ scan-diff does not match identical assertions fro… 515ms
     ✓ scan-diff does not match the same leaf test name … 523ms
     ✓ scan-diff does not match a same-named test with d… 513ms
     ✓ scan-diff does not match a same-named test with c… 502ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 581ms
     ✓ --paths with no match exits 1 515ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 403ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 760ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 822ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 655ms
     ✓ scan-diff ignores a removed comment in a test file 574ms
     ✓ scan-diff ignores an assertion moved within the file 576ms
     ✓ scan-diff still reports a removed assertion 614ms
     ✓ scan-diff reports an assertion re-added only outside the test file 568ms
     ✓ scan-diff finds an added pytest mark skip 656ms
     ✓ scan-diff finds an added unittest skip 536ms
     ✓ scan-diff finds an added bare skip call 576ms
     ✓ scan-diff ignores a quoted skip in a documentation file 636ms
     ✓ scan-diff ignores a marker literal in a non-test source file 572ms
     ✓ scan-diff ignores an assertion whose expectation changed 595ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 584ms
     ✓ scan-diff reports a deleted test file 677ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 424ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 2704ms
     ✓ publishes local code with a CI running head before bookkeeping 3209ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3981ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2649ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1917ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2584ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1431ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1730ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2620ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1473ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1566ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 992ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1007ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 488ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1489ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1429ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1197ms
     ✓ --merge-docs skips an empty bkit:generate script 1040ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 915ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1200ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1845ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1161ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1456ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1802ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1023ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 492ms
     ✓ exits 10 when the fetch fails 477ms
     ✓ refuses --merge-docs with --head, and an unknown --head 528ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1227ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1132ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1061ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1070ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1118ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1150ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev without checking it out 968ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1218ms
     ✓ a failed install stops ship (16) 923ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 947ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 884ms
     ✓ exits 10 when the fetch fails 679ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 492ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2404ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1856ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1670ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 962ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3250ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 665ms
     ✓ reports undeclared and runs nothing with an empty script 637ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 745ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1024ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 757ms
> [bkit] TRUNCATED HERE — 53 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 379ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 302ms
       ✓ real appended decision revisions reach only their run summary after resume 1009ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 26493ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 715ms
     ✓ counts files committed since --base 551ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1086ms
     ✓ runs nothing and exits 0 when no file changed 613ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 641ms
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 29499ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 2446ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2303ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 339ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 309ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 329ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2254ms
     ✓ does not fall back through a malformed later success receipt 1210ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 887ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1038ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1042ms
     ✓ a gate that has not finished leaves no failed receipt 651ms
     ✓ the restore step leaves another worktree's .failed file alone 625ms
     ✓ a pending attempt whose process is gone is not treated as running 2133ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1741ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 438ms
     ✓ does not record a committed tree 415ms
     ✓ records no proof for a failed gate or lighter gate 765ms
     ✓ requires integration proof when integration is declared 950ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1684ms
> [bkit] TRUNCATED HERE — 53 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick of a raise that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3534ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1878ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 752ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 361ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 532ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 394ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 396ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 419ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 509ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1504ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 486ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 905ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 324ms
 ✓ .bkit/core/engine/commands/lib.test.ts (82 tests) 4365ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1330ms
     ✓ runGit names ENOBUFS when output passes the limit 607ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 588ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 592ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (123 tests) 8697ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/repo.test.ts (46 tests) 7012ms
   ✓ bkit repo info (11)
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 398ms
   ✓ bkit repo info — where the wired tracker's issues live (12)
     ✓ prints nulls under github without a board, and for keys left unset 418ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ never touches the main checkout and never pushes its local dev commits 861ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 901ms
     ✓ a refused dev push is logged, never fails the close 938ms
     ✓ an unreachable remote is logged, never fails the close 314ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (27 tests) 2289ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 2274ms
> [bkit] TRUNCATED HERE — 996 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 475 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 72 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1422ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 305ms
     ✓ limits execSync and execFileSync the same way 607ms
     ✓ stops a child that ignores SIGTERM at the remaining time 303ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/checks/tips/index.test.ts (28 tests) 559ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 386ms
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

 ✓ .bkit/core/engine/ledgers/journal.test.ts (22 tests) 492ms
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

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aLXNdr/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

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

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-At1TNn/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-At1TNn/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-At1TNn/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-At1TNn/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-At1TNn/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-At1TNn/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-At1TNn/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-At1TNn/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-At1TNn/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-At1TNn/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 453ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TYrzWy/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TYrzWy/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TYrzWy/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TYrzWy/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TYrzWy/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TYrzWy/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TYrzWy/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TYrzWy/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TYrzWy/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TYrzWy/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TYrzWy/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-sVMYr3/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-sVMYr3/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-sVMYr3/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-sVMYr3/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-sVMYr3/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-sVMYr3/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-sVMYr3/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-sVMYr3/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-sVMYr3/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-sVMYr3/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-sVMYr3/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-3GdI01/architecture.md — skipping (expected exactly one start/end)

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ktwztk/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ktwztk/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ktwztk/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ktwztk/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ktwztk/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ktwztk/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ktwztk/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ktwztk/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ktwztk/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ktwztk/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 363ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bmCdX1/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bmCdX1/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bmCdX1/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bmCdX1/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bmCdX1/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bmCdX1/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bmCdX1/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bmCdX1/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bmCdX1/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bmCdX1/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bmCdX1/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bmCdX1/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bmCdX1/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bmCdX1/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bmCdX1/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bmCdX1/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bmCdX1/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bmCdX1/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bmCdX1/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-bmCdX1/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 367ms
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

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a contained template with a retired entry writes the pruned document in the file's own order
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

 ✓ .bkit/core/engine/install/write.test.ts (132 tests) 255ms
(node:62782) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (71 tests) 286ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 299ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 199ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (57 tests) 178ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 122ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 296ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 261ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 198ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 193ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 264ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 193ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 105ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 187ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 175ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (309 tests) 233ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 139ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (103 tests) 117ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 100ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (17 tests) 146ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 145ms
 ✓ .bkit/core/engine/render/trackers.test.ts (109 tests) 200ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (61 tests) 134ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 121ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 98ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 97ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 101ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 124ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-UoDgr3/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/ledgers/status.test.ts (23 tests) 93ms
 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 98ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 92ms
 ✓ .bkit/core/engine/shared/settings.test.ts (41 tests) 73ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (79 tests) 100ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (111 tests) 83ms
(node:64826) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:64826) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 79ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 87ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 59ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (11 tests) 62ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (52 tests | 3 skipped) 73ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 76ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 54ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests) 60ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 78ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (24 tests) 55ms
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

 ✓ .bkit/core/engine/render/hosts.test.ts (148 tests) 93ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (29 tests) 44ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 60ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 54ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 49ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 50ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 53ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 46ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 56ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 54ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (40 tests) 42ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 59ms
(node:65653) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:65653) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:65653) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:65653) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 39ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 44ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 40ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 44ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (10 tests) 49ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 36ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 20ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 36ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 58ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 31ms
 ✓ .bkit/core/engine/install/modules/claude.test.ts (14 tests) 30ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 44ms
 ✓ .bkit/core/engine/render/models.test.ts (39 tests) 58ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (14 tests) 39ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 26ms
stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > writes the file when absent and records the write
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > is idempotent — a second run changes nothing
[test] core: .bkit/allowlist.json

 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 27ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (11 tests) 30ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (7 tests) 21ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 24ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797292988470.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797292988472.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797292988473.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1797292988478.js — skipping

 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 21ms
 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 18ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 23ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 17ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 18ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 20ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 20ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (12 tests) 22ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 18ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 18ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 14ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 14ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (21 tests) 18ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 15ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 14ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 15ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 14ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (19 tests) 12ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (5 tests) 12ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (4 tests) 9ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 13ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 11ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 8ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 7ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (7 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 6ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 7ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 5ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 6ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 5ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 6ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 7ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 5ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 3ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 4ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 5ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 4ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 4ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 3ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 3ms

 Test Files  196 passed (196)
      Tests  9820 passed | 3 skipped (9823)
   Start at  09:56:59
   Duration  371.08s (tests 98%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797292617436-47858-9db6d65d8040-E8TZxa/reports/vitest-50734.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797292617436-47858-9db6d65d8040-E8TZxa/reports/node-50531.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (69.592292ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (68.124375ms)
✔ format skips a changed symlink instead of failing on it (621.023375ms)
✔ format still fails a changed regular file prettier would rewrite (665.447667ms)
✔ passes the limit args to the node --test stage (780.927125ms)
✔ a changed workflow or prompt file runs the text ceiling test (118992.433083ms)
✔ a deleted tracked prompt file runs the text ceiling test (127.784083ms)
✔ a missing ceiling test file fails the named stage when a text path changed (106.672708ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (137.135958ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (112.580083ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (42.252417ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (2149.550709ms)
✔ prose stage passes on a clean changed covered .md file (1246.177625ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1049.362ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1055.67675ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (4757.115583ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2291.000125ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2429.32725ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (13.288291ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (689.338458ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (82.348334ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (399.686584ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (190.169292ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (192.314375ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (163.626292ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (241.259917ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (186.757541ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (190.278791ms)
ℹ tests 28
ℹ suites 0
ℹ pass 28
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 136720.7675

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797292617436-47858-9db6d65d8040-E8TZxa/reports/bats-2PYe7g tests/shell/bkit-gh-stub.bats
1..11
ok 1 stub: a response script keeps argv and exit status through the stable executable # in 36 ms
ok 2 stub: a missing response script fails instead of using the normal fixtures # in 39 ms
ok 3 stub: the response selector is cleared before running its body # in 31 ms
ok 4 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 44 ms
ok 5 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 44 ms
ok 6 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 37 ms
ok 7 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 29 ms
ok 8 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 42 ms
ok 9 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 27 ms
ok 10 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 63 ms
ok 11 stub: --paginate emits one document per page; --slurp collapses them into an array # in 113 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/ci/push-gate.ts .bkit/core/engine/commands/land.test.ts .bkit/core/engine/commands/land.ts .bkit/core/engine/commands/lib.test.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/workflow/branches-lock.integration.test.ts .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/tests-changed.test.ts .bkit/core/engine/commands/workflow/tests-changed.ts .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts .bkit/core/engine/commands/workflow/tests.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.ts .bkit/core/engine/shared/settings.test.ts .bkit/core/engine/shared/settings.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/engine/commands/ci/push-gate.ts .bkit/core/engine/commands/land.test.ts .bkit/core/engine/commands/land.ts .bkit/core/engine/commands/lib.test.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/workflow/branches-lock.integration.test.ts .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/tests-changed.test.ts .bkit/core/engine/commands/workflow/tests-changed.ts .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts .bkit/core/engine/commands/workflow/tests.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.ts .bkit/core/engine/shared/settings.test.ts .bkit/core/engine/shared/settings.ts .bkit/version dist/commands/ci/push-gate.js dist/commands/land.js dist/commands/lib.js dist/commands/workflow/branches.js dist/commands/workflow/junit.js dist/commands/workflow/tests-changed.js dist/commands/workflow/tests.js dist/commands/workflow/workflows.js dist/install/modules/core.js dist/shared/settings.js package.json vitest.setup.ts
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.bkit/core/.bkit/cli.md
✔ 0 errors, 0 warnings and 0 suggestions in 1 file.
passed: true
skipped: null
files: 1

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 1847 of 4046 lines (150 KB of 335 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
