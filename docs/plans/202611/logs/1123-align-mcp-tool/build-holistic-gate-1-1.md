
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/context.md .agents/skills/graphify/__init__.py .agents/skills/graphify/__main__.py .agents/skills/graphify/_minhash.py .agents/skills/graphify/affected.py .agents/skills/graphify/always_on/agents-md.md .agents/skills/graphify/always_on/antigravity-rules.md .agents/skills/graphify/always_on/claude-md.md .agents/skills/graphify/always_on/gemini-md.md .agents/skills/graphify/always_on/kiro-steering.md .agents/skills/graphify/always_on/vscode-instructions.md .agents/skills/graphify/analyze.py .agents/skills/graphify/benchmark.py .agents/skills/graphify/build.py .agents/skills/graphify/cache.py .agents/skills/graphify/callflow_html.py .agents/skills/graphify/cargo_introspect.py .agents/skills/graphify/cli.py .agents/skills/graphify/cluster.py .agents/skills/graphify/command-kilo.md .agents/skills/graphify/cpp_resolution.py .agents/skills/graphify/cross_repo_calls.py .agents/skills/graphify/cross_repo_types.py .agents/skills/graphify/csharp_dispatch.py .agents/skills/graphify/dedup.py .agents/skills/graphify/detect.py .agents/skills/graphify/dfm_resolution.py .agents/skills/graphify/diagnostics.py .agents/skills/graphify/export.py .agents/skills/graphify/exporters/__init__.py .agents/skills/graphify/exporters/base.py .agents/skills/graphify/exporters/graphdb.py .agents/skills/graphify/exporters/html.py .agents/skills/graphify/exporters/html_large.py .agents/skills/graphify/extract.py .agents/skills/graphify/extractors/MIGRATION.md .agents/skills/graphify/extractors/__init__.py .agents/skills/graphify/extractors/apex.py .agents/skills/graphify/extractors/base.py .agents/skills/graphify/extractors/bash.py .agents/skills/graphify/extractors/blade.py .agents/skills/graphify/extractors/cobol.py .agents/skills/graphify/extractors/commonlisp.py .agents/skills/graphify/extractors/csharp.py .agents/skills/graphify/extractors/css.py .agents/skills/graphify/extractors/dart.py . … [bkit] line shortened, 12798 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool

 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 91148ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ works in the main checkout on its own branch: no worktree, no copy, no install 436ms
     ✓ adopts the main checkout even when called from a linked worktree 573ms
     ✓ design refuses to work in place on dev 357ms
     ✓ plan refuses to work in place on dev 328ms
     ✓ design and plan in place on main are refused 378ms
     ✓ still adopts a cloud session branch whose upstream is main 492ms
     ✓ refuses a detached HEAD 315ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 2530ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 693ms
     ✓ the adopted linked worktree holds the log directory 624ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 603ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 2424ms
     ✓ says so when the adopted worktree has no hooks directory 1284ms
     ✓ does not report a ~ hooks directory that exists 1062ms
     ✓ names no package install for a missing hooks directory outside the checkout 1023ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 908ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 1440ms
     ✓ may debug in place on dev 632ms
     ✓ adopts in place when the session is already on feat/{fid} 363ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1775ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1937ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1451ms
     ✓ a new run of the same FID rewrites startSha 2639ms
     ✓ a resume of the same FID reuses the record 1979ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 2366ms
       ✓ drops a commit id that is not on the branch 2273ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 2189ms
       ✓ writes an empty commit list when the run has no run-commits row 2423ms
       ✓ ignores a row from before the open run started 2447ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2939ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 2998ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 2730ms
       ✓ ignores the row on origin/dev when the run there is closed 2888ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 2625ms
         ✓ wins over the row on origin/dev, which is then not needed 3000ms
         ✓ wins over the row in the checkout's own log while the run is open 2606ms
         ✓ still drops a commit id that is not on the branch 1678ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1432ms
         ✓ is ignored when it was parked for another workflow 1584ms
         ✓ is removed once the record is rebuilt 1227ms
         ✓ is removed when the live record already stands for the open run 1019ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 524ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 597ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1089ms
     ✓ a stale record without a lock is replaced 782ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 538ms
     ✓ refuses inherited unpublished dev commits in every ship mode 2149ms
     ✓ names inherited commits and ship recovery in the refusal 508ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 898ms
     ✓ ship names a missing feat branch 337ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 662ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 317ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 347ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 430ms
   ✓ paths (2)
     ✓ resolves the same marker from inside the worktree 323ms
   ✓ bkit worktrees remove (20)
     ✓ preserves a marked worktree with uncommitted changes and its marker 579ms
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 665ms
       ✓ preserves staged-only mode during landed cleanup 534ms
       ✓ preserves staged-only type during landed cleanup 830ms
       ✓ preserves staged-only deletion during landed cleanup 661ms
       ✓ removes landed staged content when both index and working contents are on dev 794ms
       ✓ deletes the proved local and remote branch at their landed tips 784ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1230ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1283ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1416ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 502ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 398ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 364ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 945ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (238 tests) 110817ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 457ms
     ✓ accepts section suffixes and ignores commented completion sections 454ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 437ms
   ✓ interrupted reviewer reports (7)
     ✓ re-asks for missing and empty reviewer reports without writing status 541ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 4240ms
     ✓ requires nonempty unfenced reviewer sections 618ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 540ms
     ✓ requires local evidence for the Build producer named by its clamp log 1012ms
     ✓ finishes validated CI evidence rounds without local clamp records 691ms
     ✓ finishes a CI round only with its own failed job count 622ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 459ms
     ✓ done --group writes group on the row 576ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 597ms
     ✓ carries extra fields, parsed as JSON when they are JSON 406ms
     ✓ reports a failed commit with exit 8 without writing the row 832ms
     ✓ a failed commit leaves no row staged in the index 721ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 938ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 1150ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 1155ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 774ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 1041ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 403ms
     ✓ --ref reads the status file as committed on that ref, not from disk 505ms
     ✓ --ref exits 3 when the ref does not carry the status file 499ms
     ✓ fails on a placeholder left in the artifact 404ms
     ✓ fails when the row's verdict differs from the artifact's 393ms
     ✓ fails when the row does not list the artifact, or carries another attempt 548ms
     ✓ fails on a missing artifact 363ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 357ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a diagnose row missing its strategy, passes with it 329ms
     ✓ fails a run-tests row missing its scope, and an empty scope 568ms
   ✓ bkit steps finish (30)
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 513ms
     ✓ --derived-artifact (13)
       ✓ keeps derived text out of comment bodies and commit descriptions 456ms
       ✓ rejects overlapping artifact roles after attempt expansion 329ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 525ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 331ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 627ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 804ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 604ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 677ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1104ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 790ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 385ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 796ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 567ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 330ms
     ✓ --attempt-of checks the row carries the derived counter 443ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 1197ms
     ✓ writeStepRow refuses when a recorded path changed 1292ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 591ms
     ✓ writeStepRow appends its commit sha to the record 1078ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1345ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (46)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 418ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 852ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 811ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 930ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 471ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1257ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 1041ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 701ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 390ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 906ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 395ms
     ✓ the tests step's finish passes its own group's and taken-over tests 594ms
     ✓ lets a code step through when its log's BLOCKED line names the changed planned test, and records the change on its row 475ms
     ✓ lets a code step through when its BLOCKED line names the changed test by the last segment of its name 568ms
     ✓ lets a gaps-remediate step through when its log's Gap BLOCKED line names the changed planned test 458ms
     ✓ records only the changed test when a BLOCKED line also names an unchanged one 492ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 535ms
     ✓ refuses a later code step that changes a BLOCKED change again 414ms
     ✓ records the newer lines when a later code step re-changes a recorded test under a new BLOCKED line 565ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 616ms
     ✓ the refusal of a restored BLOCKED change names the recorded change as the lines to put back 417ms
     ✓ the refusal of a re-change says the logged reason is already recorded 586ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 374ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 418ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 301ms
     ✓ records the baseline blob on a BLOCKED-named change that only adds lines 385ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 522ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 371ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 496ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 457ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 470ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 303ms
     ✓ does not count an artifact the run found committed when it started 398ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 320ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 676ms
   ✓ bkit steps finish — a build code step makes the generated output current first (26)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 7149ms
     ✓ the gaps-remediate and holistic steps build the output too 1208ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 558ms
     ✓ an empty bkit:generate script counts as undeclared 587ms
     ✓ a step that is not a code step never runs bkit:generate 686ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 890ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 919ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 996ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1462ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1090ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1749ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 548ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1374ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1537ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1028ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1868ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 3004ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 999ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 950ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 612ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1032ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 658ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 650ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 420ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 950ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (251 tests) 98112ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1234ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 710ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 662ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 468ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 501ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 512ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 509ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 464ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 760ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 761ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 474ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 535ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 516ms
     ✓ PASS is 0 failures with or without reports 786ms
     ✓ clears a previous attempt's reports before the gate runs 626ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 558ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 726ms
     ✓ a log under the outbox is named main-checkout relative in the record 594ms
     ✓ a log small enough is copied whole: not clamped, raw null 482ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 535ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1505ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 626ms
     ✓ numbers runs within the workflow's active run and per step 1240ms
     ✓ tests run --file records the tested snapshot on its test-run row 697ms
     ✓ a FAIL test-run row records each failing case as file and name 586ms
     ✓ a PASS test-run row records no failed tests 1059ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 565ms
     ✓ without --file no row is written and the output carries row null 414ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 982ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 1032ms
     ✓ the nothing-to-run row records the tested snapshot 312ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 312ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1461ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1043ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1596ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 882ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 637ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 576ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 732ms
     ✓ a deleted file that no file mentions passes and the log says so 732ms
     ✓ a failed importer search runs the whole check 751ms
     ✓ --changed-since=feature-base starts at the feature's start commit 881ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 841ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 643ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 756ms
     ✓ a failing required push gate leaves the failed marker 660ms
     ✓ uncommitted code blocks the receipt until it is committed 1161ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 918ms
     ✓ only the required push gate records a receipt 929ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 1268ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 837ms
     ✓ a planned test that passes is a vacuous gap, exit 1 761ms
     ✓ a planned test absent from a loaded report is a missing gap 615ms
     ✓ a file that fails to load is a red of kind red-not-loaded 775ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 843ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 352ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1012ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 581ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 583ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1043ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 706ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 812ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1180ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 911ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 1149ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 804ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1083ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 745ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 886ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 506ms
       ✓ a resumed tests red skips a taken-over entry 1024ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 1753ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 1799ms
     ✓ green: a passed-accepted test is already landed, not a gap 1642ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 1242ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 1648ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 1197ms
       ✓ green leaves a changed test the plan no longer names out of changed 1406ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 2003ms
       ✓ green lists a changed test when test-first is not enforced 767ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 1077ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 1797ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 782ms
     ✓ green refuses a plan with no task markers 345ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 1310ms
     ✓ green: --group audits only that group's tasks 909ms
     ✓ green: --group naming a group with no tasks is refused 313ms
     ✓ green: a code fence never closed is the reason, not missing task markers 321ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 1314ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 1847ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 1355ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1387ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 730ms
     ✓ green: lists each gap kind, with the runner output 746ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1585ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 688ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 123692ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1820ms
   ✓ preserves the requested event for selected-workflow verification 1094ms
   ✓ requires selected other-workflow success at the exact pushed head 2172ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 2063ms
     ✓ saves the failed job count without the capstone job 690ms
     ✓ a CI selection keeps the failed job names, capstone left out 1566ms
     ✓ counts the capstone job when it is the only failed job 861ms
     ✓ saves no failed job count when no job failed 842ms
     ✓ counts fallback evidence jobs without the capstone job 385ms
     ✓ rejects ambiguous cross-repository and malformed attempt references 420ms
     ✓ filters branch and PR discovery by configured workflow and exact head 1320ms
     ✓ freezes explicit workflow run attempt and all failed job pages 837ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 2337ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1841ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 432ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 444ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 445ms
     ✓ rejects a workflow result count smaller than its returned records 617ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 1628ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 2245ms
     ✓ checks the named repository base and fails closed on missing evidence 1074ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 802ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 1118ms
     ✓ rejects MCP capstone jobs belonging to another run 1690ms
     ✓ --fetch refreshes origin/<branch> before gating 902ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 595ms
       ✓ a source change past the validated head refuses (17) and names the path 449ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 492ms
       ✓ --validated without --month / --fid is a usage error (2) 345ms
       ✓ a validated sha that is not an ancestor refuses (17) 467ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 536ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 953ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1120ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 347ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 767ms
     ✓ a failed re-trigger push names the cause in the log 1197ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1270ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1291ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 660ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 353ms
     ✓ gh-error: every poll errored 380ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 1139ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 785ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 801ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1113ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 1441ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 584ms
     ✓ CLI: verdict JSON, body scan, exit codes 1319ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 955ms
     ✓ CLI: dispatch without a run's invocation is refused, and nothing is polled or committed 543ms
     ✓ CLI: --poll-result=found is not a dispatch flag: a turn loop records what it saw with runs handoff 608ms
     ✓ CLI: --attempts=3 is not a dispatch flag: a turn loop records what it saw with runs handoff 441ms
     ✓ CLI: --all-errored is not a dispatch flag: a turn loop records what it saw with runs handoff 616ms
     ✓ CLI: --retriggered is not a dispatch flag: a turn loop records what it saw with runs handoff 586ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1656ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 1812ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 1483ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1659ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 641ms
     ✓ re-trigger on dev only uses the record of its own FID 1051ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 1498ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 1152ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --pr gates the PR's current head 303ms
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 436ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 505ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1397ms
       ✓ a wait that runs out exits 11 and writes no ship-merge-ci row 397ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 669ms
       ✓ without --repo no call gains a --repo flag 582ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 3323ms
     ✓ an unmoved head needs no CI wait: validated at the code head, nothing dispatched 472ms
     ✓ exits 1 when the PR head cannot be read, 80 when gh needs auth 422ms
     ✓ refuses an unknown --reason 583ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 334ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 642ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 378ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 615ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 1520ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 1092ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 1279ms
     ✓ debug: a failure test run is a failed run 1368ms
     ✓ debug: a timed_out test run is a failed run 1351ms
     ✓ debug: a startup_failure test run is a failed run 1349ms
     ✓ debug: a test run still in progress or cancelled is not returned 1272ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 1340ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 1484ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 2821ms
     ✓ an unknown phase exits 3; gh needing auth exits 80 1400ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 1844ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 1556ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 1633ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 1491ms
     ✓ --file and --step go together 1598ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 5692ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 630ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 579ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 418ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 519ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 575ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 652ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 1407ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 914ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 852ms
[feat/test 8c97e99] gate
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 49240ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 3166ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 3854ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 620ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 516ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 475ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 499ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 3746ms
     ✓ does not fall back through a malformed later success receipt 1638ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 989ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1092ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1148ms
     ✓ a gate that has not finished leaves no failed receipt 824ms
     ✓ the restore step leaves another worktree's .failed file alone 719ms
     ✓ a pending attempt whose process is gone is not treated as running 3535ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 3035ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 2171ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 3347ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 2911ms
     ✓ requires proof even when the pushed increment changes no files 1201ms
     ✓ ignores malformed receipts 1471ms
     ✓ does not record a tracked tree 609ms
     ✓ does not record a untracked tree 570ms
     ✓ does not record a mutated tree 733ms
     ✓ does not record a committed tree 871ms
     ✓ records no proof for a failed gate or lighter gate 1361ms
     ✓ requires integration proof when integration is declared 1550ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 3119ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 1360ms
     ✓ invalidates proof when the gate definition changes 1335ms
     ✓ keeps whole-branch docs-only classification and rejects mixed argument modes 770ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (103 tests) 62399ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 936ms
     ✓ names each net-new and worsened finding in the log and the JSON 506ms
     ✓ fails on a net score rise with no net count change 709ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 607ms
     ✓ treats a net score at or below 0.001 as float noise 1226ms
     ✓ passes when the change only resolves findings 730ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 699ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ skips (exit 0) when the base resolves to HEAD 357ms
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 848ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 541ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 722ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 789ms
     ✓ exits 4 on a dropped net field instead of silently passing 856ms
     ✓ exits 4 on no summary instead of silently passing 1072ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 1120ms
   ✓ bkit ci slop — real slop-scan (4)
     ✓ a genuinely new finding fails the gate 1598ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1468ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 1415ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ explicit globs can select ignored prose and nested checkout files 722ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 473ms
     ✓ fails (exit 1) when vale reports alerts 475ms
     ✓ exits 6 on a vale runtime error 452ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 606ms
     ✓ falls back to vale sync when the main worktree has none 502ms
     ✓ fails when vale sync cannot restore the required styles 515ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 472ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 517ms
     ✓ is a usage error when the commit cannot be read 347ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 474ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 513ms
     ✓ exits 1 naming the files outside, whatever the commit message says 586ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 1140ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 1006ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 828ms
> [bkit] TRUNCATED HERE — 50 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1814ms
     ✓ runs an audit template's project-section change through bkit:gate:min 3105ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 3015ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 2854ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 3443ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1882ms
     ✓ runs the full gate for replayed debug code 2407ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 2785ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 2233ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 3094ms
     ✓ a push that fails without a server answer is returned once, never retried 2426ms
     ✓ a failed fetch is returned before anything is built 710ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 3813ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 3079ms
     ✓ lands from a clone whose fetch refspec omits dev 2687ms
     ✓ build throwing stops the landing and removes the throwaway checkout 804ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (107 tests) 40556ms
   ✓ best effort comment friction (4)
     ✓ continues after friction and diagnostic writes fail without recursion 313ms
     ✓ distinguishes fallback attempts from known delivery and lost reports 603ms
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 3708ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ preserves a human correction after lost append recognition and a later report 391ms
     ✓ keeps multipart loss and duplicate handling bounded and nonfatal 347ms
     ✓ keeps positive acknowledgment after receipt cache or postflight failure 443ms
     ✓ reserves new comment opportunity within total delivery budget 1928ms
     ✓ contains preparation state lock and reconciliation exceptions 364ms
     ✓ attempts independent attention after routine uncertainty 634ms
     ✓ seals an acknowledged segment after a postflight intervening comment 375ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ gh exit 1 (gh: Not Found (HTTP 404)) -> not-found 493ms
     ✓ gh exit 1 (gh: Bad credentials (HTTP 401)) -> auth 542ms
     ✓ gh exit 1 (error connecting to api.github.com) -> network 609ms
     ✓ gh exit 4 (To get started with GitHub CLI, please run:  gh auth login) -> auth 430ms
     ✓ fetches the issue and its comments as GitHub returns them 591ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 653ms
     ✓ invalidates missing corrupt and unsupported progress cache 1188ms
     ✓ contains cache read and write failures as standalone degradation 508ms
     ✓ uses legacy receipts and contains receipt failures 478ms
     ✓ records an engine-action row and skips the same key + body on a re-run 573ms
     ✓ a recent identical comment counts as done (the final close comment) 662ms
     ✓ a failed post reports done false with the reason and never leaks a token 431ms
   ✓ label writes (4)
     ✓ github: reads names; POSTs the added labels as JSON, DELETEs each removed one 632ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ github: a recent comment carrying the same marker hash is done 443ms
     ✓ a different marker hash posts 943ms
     ✓ a status.jsonl write that fails after the post is done with a warning, never done false 457ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ raise from a non-interactive caller refuses and leaves the record unchanged 448ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 759ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 666ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 715ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 594ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 590ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 2265ms
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
     ✓ refuses a PR from dev, main, or the base itself 423ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 554ms
     ✓ retries a failed create once, and exits 5 when it fails twice 742ms
     ✓ exits 5 when the open-PR probe errors 883ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 509ms
     ✓ prs open still opens against any other base 516ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ --number reads one PR, mergeable included 407ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 579ms
     ✓ exits 4 when gh errors and 80 when it needs auth 566ms
   ✓ bkit prs scan-body (10)
     ✓ a failed --remote-ref fetch is logged and the local commit is still scanned 464ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 599ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ takes an explicit --subject 483ms
     ✓ runs no merge when the PR is already MERGED 551ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 820ms
     ✓ prs merge refuses a PR whose base is main 384ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 450ms
     ✓ prs merge refuses when the PR base is unknown 387ms
     ✓ prs merge reads the base from the one pr view it already makes 539ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ asks gh to refresh the PR head server-side 401ms
     ✓ exits 80 when gh needs auth, and logs the MCP tool for the fallback 392ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 372ms
     ✓ never reads dev's required checks without --only-if-required 370ms
   ✓ bkit prs update-branch --only-if-required (6)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 348ms
     ✓ counts a cancelled, action-required or stale check apart from failed, and not green 386ms
     ✓ is not green when a check failed, naming it (exit 1) 393ms
     ✓ counts an unfinished check run and a PENDING commit status as pending 400ms
     ✓ is not green on an empty rollup (total 0) 374ms
     ✓ treats NEUTRAL and SKIPPED conclusions as passing 444ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 563ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 528ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 568ms
     ✓ openDecision gate is null without the header 322ms
   ✓ bkit workflows fail (47)
     ✓ writes workflow-failed, releases its lock, and reports no handover 743ms
     ✓ writes no row when status.jsonl does not exist 445ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 467ms
     ✓ aborts a rebase only when one is in progress 940ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 772ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 870ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 500ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 504ms
     ✓ --max-exceeded says a handover is due without any sentinel 419ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 310ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 830ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 801ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 355ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 370ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 363ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 337ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 455ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 424ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 580ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 578ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 607ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 455ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 490ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 457ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1474ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1354ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 723ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 582ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 598ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 561ms
     ✓ skips an error file in the log folder that is a directory 545ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 604ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 595ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 562ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 436ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 354ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 425ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 423ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 381ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 338ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 388ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 738ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 346ms
     ✓ bkit workflows fail treats an empty --next-step as absent 355ms
     ✓ a debug run in SOAK mode always needs a handover 438ms
   ✓ bkit workflows close (27)
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 629ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 851ms
     ✓ an unwritable stats path is logged and never fails the close 695ms
     ✓ appends the completeness row before the workflow-done row 887ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 786ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 979ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1214ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 502ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 448ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 328ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 381ms
     ✓ --number without --outbox is a usage error 397ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 531ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 806ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 582ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1343ms
     ✓ --flush with nothing to record commits and pushes nothing 730ms
     ✓ --flush carries the named worktree's logs into the dev commit 1408ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2555ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2969ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2894ms
     ✓ closePr titles the PR by the record it carries 3463ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 15244ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 6378ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5147ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3014ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3304ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3938ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 4308ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3474ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 5732ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14301ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3917ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3412ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 10454ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 4406ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 3577ms
     ✓ a close that landed releases the lock 4718ms
     ✓ removes the worktree before it releases the lock 4278ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 699ms
     ✓ names the branch, not the remote-tracking ref, in each URL 1275ms
   ✓ --post on fail / links (4)
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 497ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 495ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1154ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 609ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 3743ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 3324ms
       ✓ a run closed by workflow-failed keeps no parked copy 4169ms
       ✓ a run closed by workflow-done keeps no parked copy 3665ms
       ✓ a FAILED run gets no row 2232ms
       ✓ a DONE run gets no row 2270ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2077ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 531ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 495ms
     ✓ a missing summary file exits 13 before anything is written 669ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 820ms
     ✓ a folder outside the outbox sessions folder is kept 569ms
     ✓ without --session-dir prints no sessionRemoved 599ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 798ms
     ✓ refuses a code conflict and aborts the rebase on the spot 961ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1298ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 654ms
     ✓ produces byte-identical output to merge=union 1680ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1168ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1657ms
     ✓ refuses a lockfile whose regenerate command fails 1319ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 2053ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1603ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 861ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1072ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1208ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1445ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 806ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 546ms
       ✓ runs (0) with the landed path count once dev moved 931ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 370ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 737ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1006ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1573ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 408ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 865ms
     ✓ --mode=abort pushes when the branch has no open PR 990ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 670ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 460ms
     ✓ --open-pr carries the MCP answer and skips gh 622ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 835ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1070ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 4076ms
     ✓ skip-ci HEAD on the replay is refused 625ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1924ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 659ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1033ms
     ✓ a fetch that fails exits 10 457ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 512ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 836ms
     ✓ scan-diff attributes deletion to its old test ins… 644ms
     ✓ scan-diff consumes each moved assertion once and … 825ms
     ✓ scan-diff does not match identical assertions fro… 972ms
     ✓ scan-diff does not match the same leaf test name … 946ms
     ✓ scan-diff does not match a same-named test with d… 935ms
     ✓ scan-diff does not match a same-named test with c… 1108ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 1137ms
     ✓ --paths with no match exits 1 833ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 621ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1382ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1147ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 596ms
     ✓ scan-diff ignores a removed comment in a test file 555ms
     ✓ scan-diff ignores an assertion moved within the file 500ms
     ✓ scan-diff still reports a removed assertion 498ms
     ✓ scan-diff reports an assertion re-added only outside the test file 499ms
     ✓ scan-diff finds an added pytest mark skip 616ms
     ✓ scan-diff finds an added unittest skip 523ms
     ✓ scan-diff finds an added bare skip call 599ms
     ✓ scan-diff ignores a quoted skip in a documentation file 459ms
     ✓ scan-diff ignores a marker literal in a non-test source file 491ms
     ✓ scan-diff ignores an assertion whose expectation changed 498ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 476ms
     ✓ scan-diff reports a deleted test file 470ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 381ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 7605ms
     ✓ publishes local code with a CI running head before bookkeeping 12246ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 11042ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3276ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 3238ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2695ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2643ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1795ms
     ✓ --merge-docs skips an empty bkit:generate script 1499ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1376ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2937ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 3287ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 2269ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2544ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 3145ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1839ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 1249ms
     ✓ exits 10 when the fetch fails 734ms
     ✓ refuses --merge-docs with --head, and an unknown --head 837ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 1228ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1883ms
     ✓ a failed install stops ship (16) 1973ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 2814ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 2554ms
     ✓ exits 10 when the fetch fails 1957ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 1730ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 3586ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 3156ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2889ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 2314ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 8291ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 596ms
     ✓ reports undeclared and runs nothing with an empty script 690ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 771ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 931ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 884ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1306ms
     ✓ counts files committed since --base 784ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1208ms
     ✓ runs nothing and exits 0 when no file changed 596ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 441ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (148 tests) 49132ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 342ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 315ms
     ✓ staging failure: exit 4 and no commit is created, no false success 335ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 353ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 366ms
> [bkit] TRUNCATED HERE — 126 lines omitted. Dropped content was NOT read.
     ✓ counts commits behind origin/dev and the divergence age 695ms
     ✓ origin/dev unknown -> behindDev null, never a false '0 behind' (fix) 536ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 1565ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 990ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ prints the upgrade advisory when the pin is older than the newest release 1579ms
     ✓ stays quiet when the pin is current or ahead (the bkit repo's own dev) 1211ms
     ✓ an unknown newest release (remembered registry failure) is null, never an error 1776ms
     ✓ an unpinned repo reports nulls and asks no registry 819ms
   ✓ bkit repo preflight (4)
     ✓ reports the Actions permissions read is available, advisory false 409ms
     ✓ warns and carries on (exit 0, no MCP route) when the gh api read fails 439ms
     ✓ resolves owner/repo from the origin remote when --owner-repo is absent 546ms
     ✓ exits 3 when owner/repo cannot be resolved, or the flag is malformed 619ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 1478ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 762ms
     ✓ follows summary cursors even when the first page is shorter than the limit 915ms
     ✓ reports excluded intervals as unread even when pagination finishes 997ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 1095ms
     ✓ reports an unread remainder at the page cap 1399ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 856ms
     ✓ self-skips explicitly for an incompatible installed CLI without attempting logs 429ms
     ✓ rejects missing summaries instead of treating them as empty results 719ms
     ✓ reports a failed first page as unavailable 606ms
     ✓ pins provisioning and refuses an unsupported installed CLI without replacing it 444ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 670ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 636ms
     ✓ follows summary cursors even when the first page is shorter than the limit 1024ms
     ✓ reports excluded intervals as unread even when pagination finishes 1100ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 1160ms
     ✓ reports an unread remainder at the page cap 772ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 1030ms
     ✓ self-skips explicitly for an incompatible installed CLI without attempting logs 851ms
     ✓ rejects missing summaries instead of treating them as empty results 1015ms
     ✓ reports a failed first page as unavailable 676ms
     ✓ pins provisioning and refuses an unsupported installed CLI without replacing it 425ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (44 tests) 40469ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 1700ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 6415ms
     ✓ a refused dev push is logged, never fails the close 7805ms
     ✓ an unreachable remote is logged, never fails the close 1845ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (145 tests) 37268ms
   ✓ bkit decisions apply --by=rerun (6)
     ✓ records the re-run under Q1 and closes the file 618ms
     ✓ records the re-run as a Q1 row and the pause reads DECIDED 358ms
     ✓ refuses a file without Gate: FAIL or not OPEN 302ms
     ✓ refuses a loop file with an undecided item question 311ms
   ✓ bkit decisions apply --by=headless (5)
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ --loop on an unknown trend says the limit is used up 357ms
     ✓ base check all in adopt mode adds the merge sentence 511ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 534ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 419ms
     ✓ base check all says a gate still red after resume comes from this branch 356ms
     ✓ base check some names the split 342ms
     ✓ base check none keeps the trend and names the branch 348ms
     ✓ Try again is offered for every base verdict 1742ms
     ✓ base check prints how many failing tests are also red on base 872ms
     ✓ a missing or malformed base check is a usage error that names the problem 406ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 530ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (104 tests) 32452ms
   ✓ bkit issues labels (25)
     ✓ a new phase drops the old phase, next:* and bkit:failed, keeps bkit:auto and foreign labels 396ms
     ✓ failed on adds, failed off removes, and a no-op reports changed=false 334ms
     ✓ autoRouteSuffix follows an exact bkit:auto label, with or without a transition 490ms
     ✓ builds the two board payloads from bkit.tracker.github.project 323ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ Step 1 with the workflow heading and the tree link 770ms
     ✓ renders header fields in the order the flags were given 1205ms
     ✓ failure: step, sub-step, error, and the last 20 stderr lines fenced 663ms
     ✓ failure: --error-file carries the error text, trailing newlines dropped; a missing file exits 3 595ms
     ✓ handover: link and handover content 304ms
     ✓ audit: slug heading, header fields, and the summary 380ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ posts the printed body; an identical recent comment is not posted twice 1560ms
     ✓ renders audit comments from the report and preserves tracker adapters 1972ms
     ✓ a failed post exits 0 with done false and the reason 525ms
     ✓ prints commentFile: the multi-line comment byte-for-byte, for the MCP fallback 453ms
     ✓ --file: an engine-action row per run dedups a re-run without reading the issue 668ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ bkit issues blocked-by (3)
     ✓ skips with tracker none 454ms
     ✓ exits 80 with the reason when the tracker read fails 416ms
   ✓ bkit issues related (6)
     ✓ writes ordinary related issue content inside the shared untrusted fence 383ms
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
   ✓ bkit runtime detect — the gh probe (3)
     ✓ runtimeGithubCli=true when gh auth status succeeds 468ms
     ✓ runtimeGithubCli=false, loudly, with the last non-empty stderr line, when gh auth fails 525ms
   ✓ bkit runtime detect — worktree path and contract (5)
     ✓ worktrees allowed (local) -> mints <root>/.worktrees/<fid> 562ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ builds the runtime-resolved row; runtimeGithubCli round-trips through it 496ms
     ✓ carries --base-sha; stamps the row now in whole UTC seconds 909ms
     ✓ a backslash or quote in the gh error stays valid JSON, verbatim (regression) 679ms
     ✓ --file appends one line per call, so the ledger stays NDJSON 817ms
     ✓ --file into a missing directory is refused, not created 452ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ ship: the tree it runs in — the worktree being shipped, or the adopted checkout 538ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1605ms
     ✓ runGit keeps output past Node's 1MB default 499ms
     ✓ runGit names ENOBUFS when output passes the limit 3734ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 1325ms
     ✓ passes every rule on a clean head 409ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 558ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 5525ms
   ✓ selected CI context evidence (3)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 1037ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1709ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 527ms
     ✓ challenge gate without --base sizes only the branch's own lines 713ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 5906ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ reads bkit.testing.ciCapstone and bkit.testing.ciWorkflow from package.json 383ms
     ✓ resolves config from the repo root when run from a subdirectory 411ms
     ✓ exits 6 when the PUT fails 384ms
   ✓ bkit setup protect-main — dry run (2)
     ✓ checks everything and reports the payload without writing 464ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ returns the current rule and skips the pre-flight 403ms
     ✓ reports an unprotected main (GitHub's 404) as protected: false 529ms
     ✓ exits 6 on any other api failure instead of calling main unprotected 390ms
     ✓ exits 6 when the api answer is not JSON 385ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (211 tests) 43109ms
> [bkit] TRUNCATED HERE — 802 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 437 lines omitted. Dropped content was NOT read.
   ✓ ship gate against the template's job names (2)
     ✓ finds the capstone among the template's jobs and passes when it is green 362ms
     ✓ refuses when the template's capstone job fails 391ms
stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > writes plugin prompts + workflow skills, and stamps the managed version
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (10 tests) 893ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (28 tests) 2510ms
   ✓ tipsBase (4)
     ✓ returns the main checkout from a worktree, not the worktree 645ms
     ✓ returns the worktree's top level when the main repo is bare, never the bare repo's parent 924ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (92 tests) 2183ms
   ✓ SETUP_TIPS — detection (76)
     ✓ cloud tip names the Claude GitHub App and BKIT_ANTHROPIC_API_KEY only for cloud.agent claude 480ms
 ✓ .bkit/core/engine/render/parts.test.ts (9 tests) 1667ms
   ✓ shipped hook templates (5)
     ✓ every generated hook parses: node --check for JS, bash -n for shell 1620ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1448ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 310ms
     ✓ limits execSync and execFileSync the same way 608ms
     ✓ stops a child that ignores SIGTERM at the remaining time 312ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (51 tests) 1542ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (305 tests) 1342ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (66 tests) 833ms
   ✓ question option format: one layout across the corpus (12)
     ✓ counts the option lines found per directory 481ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (10 tests) 1957ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers reads the script's slots output and returns four workers on 10 local cores 603ms
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 1336ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 1993ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 2408ms
   ✓ featureBase and defaultRange (3)
     ✓ name the origin/dev meeting point when local dev has not moved 640ms
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 1045ms
     ✓ featureBase falls back to the origin/dev meeting point when local dev already contains HEAD 716ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 3255ms
   ✓ repoConfigFile (3)
     ✓ names the main checkout's shared config from a linked worktree 311ms
     ✓ answers for the cwd, not an inherited GIT_DIR 458ms
     ✓ is undefined outside a repo 355ms
   ✓ guardRepoConfig (6)
     ✓ passes when only another key changed, such as a branch's upstream 419ms
     ✓ fails the test whose temp-repo `git init` re-initialised the checkout, and puts core.bare back 451ms
     ✓ fails a fixture identity written through a leaked GIT_DIR, and removes it 426ms
     ✓ fails a write from a test whose cwd is the checkout itself, and restores the old identity 559ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/checks/after/index.test.ts (55 tests) 762ms
   ✓ readChangelogVersionDelta (5)
     ✓ resolves CHANGELOG.md from the built dist/ layout 352ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (306 tests) 641ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 2340ms
   ✓ isBkitOwnRepo() (9)
     ✓ is true for a linked worktree's top level 370ms
     ✓ is true for a linked worktree when the package root is given through a symlinked path 361ms
     ✓ is false for a subfolder of a linked worktree 391ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (12 tests) 571ms
 ✓ .bkit/core/engine/tools/instructions-coverage.test.ts (29 tests) 1624ms
   ✓ the repo (7)
     ✓ has no coverage findings 1214ms
(node:39323) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-rdhFtp/architecture.md — skipping (expected exactly one start/end)

 ✓ .bkit/core/engine/checks/before/index.test.ts (16 tests) 407ms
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

 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (57 tests) 401ms
 ✓ .bkit/core/engine/install/write.test.ts (121 tests) 402ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (110 tests) 812ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary 684ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (63 tests) 324ms
 ✓ .bkit/core/engine/render/trackers.test.ts (107 tests) 395ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 282ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2XNm4z/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (12 tests) 1140ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (102 tests) 350ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TDcsQX/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TDcsQX/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TDcsQX/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TDcsQX/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TDcsQX/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TDcsQX/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TDcsQX/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TDcsQX/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TDcsQX/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TDcsQX/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z1RT5W/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z1RT5W/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z1RT5W/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z1RT5W/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z1RT5W/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z1RT5W/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z1RT5W/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z1RT5W/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z1RT5W/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z1RT5W/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z1RT5W/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-4BZsmH/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-4BZsmH/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-4BZsmH/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-4BZsmH/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-4BZsmH/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-4BZsmH/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-4BZsmH/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-4BZsmH/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-4BZsmH/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-4BZsmH/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-4BZsmH/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

 ✓ .bkit/core/engine/ledgers/journal.test.ts (18 tests) 833ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fVvTyt/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fVvTyt/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fVvTyt/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fVvTyt/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fVvTyt/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fVvTyt/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fVvTyt/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fVvTyt/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fVvTyt/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fVvTyt/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 311ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-93pF9Q/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-93pF9Q/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-93pF9Q/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-93pF9Q/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-93pF9Q/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-93pF9Q/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-93pF9Q/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-93pF9Q/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-93pF9Q/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-93pF9Q/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-93pF9Q/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-93pF9Q/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-93pF9Q/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-93pF9Q/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-93pF9Q/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-93pF9Q/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-93pF9Q/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-93pF9Q/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-93pF9Q/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-93pF9Q/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 1191ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 183ms
stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > registers documents in the adoption table's order, including within each wave
[bkit-install] register: docs/technology.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/design.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/architecture.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/setup.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/testing.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/observability.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/data-schema.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/deployments.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > inserts later adoptions around existing topics, equivalents and project-specific rows
[bkit-install] register: docs/technology.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/design.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > migrates the wrapper and registers a row, then repeats as a no-op
[bkit-install] migrate: docs/noise.md — removed the bkit ownership wrapper, now a project document (text inside and outside the wrapper kept)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > writes nothing on a dry run
[bkit-install] [dry-run] migrate: docs/noise.md — removed the bkit ownership wrapper, now a project document (text inside and outside the wrapper kept)
[bkit-install] [dry-run] register: docs/noise.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > keeps an ambiguous wrapper and reports it
[bkit-install] docs/noise.md: left as it is — one of `bkit:start` / `bkit:end` is missing, so bkit cannot tell its wrapper from your text. Delete any `bkit:start` / `bkit:end` / `bkit:managed` lines by hand; the file is yours.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > adds no row when an indexed equivalent covers the topic
[bkit-install] skip: docs/noise.md — .agents/docs.md already lists docs/other/noise.md for this topic, so no row was added. Add a row by hand if both documents matter.

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > reports instead of throwing when docs is a regular file
[bkit-install] docs/technology.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/design.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/architecture.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/setup.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/security.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/testing.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/observability.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/data-schema.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/deployments.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/noise.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > registers a present default doc when its only equivalent row points at a missing file
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > syncProjectDocs registers a present docs/{topic}.md beside a Not equivalent row
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > adds no row and reports a problem when the index has a row it cannot read
[bkit-install] .agents/docs.md: not edited — .agents/docs.md has a Project Documents row bkit cannot read (| **docs/noise.md** | Noise |), so it may already list the document. Add a row for the project documents you copied under a `## Project Documents` table below `<!-- bkit:end -->` by hand.

 ✓ .bkit/core/engine/install/project-docs.test.ts (40 tests) 139ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (50 tests) 255ms
stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > upgrades a file with no consumer drift (update action)
[bkit-upgrade] upgrade: .claude/agents/bkit-foo.md

 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (95 tests) 227ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-A2kCMA/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 170ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 212ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 85ms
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

 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 347ms
 ✓ .bkit/core/engine/render/hosts.test.ts (147 tests) 316ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (15 tests) 32ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 148ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 343ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 364ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 573ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 377ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (49 tests | 3 skipped) 212ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 395ms
(node:41939) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:41939) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 182ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 99ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 75ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 111ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 105ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 366ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 249ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (23 tests) 114ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 93ms
 ✓ .bkit/core/engine/render/models.test.ts (37 tests) 86ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 144ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (8 tests) 91ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (21 tests) 184ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (35 tests) 69ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 205ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 128ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 247ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 178ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (58 tests) 180ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (71 tests) 189ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 71ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 51ms
 ✓ .bkit/core/engine/install/modules/claude.test.ts (14 tests) 52ms
 ✓ .bkit/core/engine/shared/settings.test.ts (39 tests) 150ms
(node:43164) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:43164) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:43164) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:43164) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 106ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 64ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (11 tests) 178ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (11 tests) 43ms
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

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.


stderr | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
[bkit-stats] wrote .bkit/stats.md
[bkit-stats] wrote .bkit/stats.md

 ✓ .bkit/core/engine/commands/stats.test.ts (12 tests) 70ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (27 tests) 115ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (73 tests) 132ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 115ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 100ms
 ✓ .bkit/core/engine/commands/launch.test.ts (45 tests) 99ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 57ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 44ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 49ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 30ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 49ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1796000539748.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1796000539756.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1796000539758.md — skipping (expected exactly one of each)

 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 128ms
stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1796000539782.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 67ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (30 tests) 60ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 39ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 91ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 54ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 31ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 61ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 130ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 52ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 29ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (12 tests) 51ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 13ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 42ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 41ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 24ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 14ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (23 tests) 47ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 14ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 32ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 33ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 25ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 28ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (7 tests) 11ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (5 tests) 20ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 34ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 24ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (4 tests) 12ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 15ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (11 tests) 70ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 23ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 15ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (7 tests) 26ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 15ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (9 tests) 17ms
 ✓ .bkit/core/engine/shared/json.test.ts (8 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (16 tests) 26ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 18ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 19ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 9ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 13ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 20ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 13ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 10ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 11ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 7ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 6ms

 Test Files  184 passed (184)
      Tests  8994 passed | 3 skipped (8997)
   Start at  10:52:15
   Duration  610.19s (tests 98%, import 1%, setup 1%, transform 1%)

    Isolate  184 workers spawned · ~239ms startup each (spawn + environment, per file)
             at least ~10.75s faster with isolate: false — reuses workers across files instead of one per file

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1123-align-mcp-tool/build-holistic-gate-1.log.reports/vitest-89642.xml

[bkit:gate:changed] named: node --test --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1123-align-mcp-tool/build-holistic-gate-1.log.reports/node-89629.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (349.737875ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (367.010208ms)
✔ format skips a changed symlink instead of failing on it (2362.237917ms)
✔ format still fails a changed regular file prettier would rewrite (2223.066542ms)
✔ passes the limit args to the node --test stage (2165.763125ms)
✔ a changed workflow or prompt file runs the text ceiling test (110317.327792ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (4.932916ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (3378.065833ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (2377.01825ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (269.223333ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (1240.27475ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (608.435958ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (448.995583ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (490.399416ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (652.000208ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (538.74375ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (488.203083ms)
ℹ tests 17
ℹ suites 0
ℹ pass 17
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 120959.256083

[bkit:gate:changed] named: bats --report-formatter junit --output /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1123-align-mcp-tool/build-holistic-gate-1.log.reports/bats-cFDnt7 tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..46
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 1210 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 1024 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 1098 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 896 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 915 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 791 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 465 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 805 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 770 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 932 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 877 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 1245 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 1024 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 947 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 2630 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 2129 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 919 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 670 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 953 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 1103 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 724 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 702 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 736 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 1180 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 73 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 54 ms
ok 27 stub: the response selector is cleared before running its body # in 70 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 65 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 60 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 55 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 85 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 103 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 37 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 146 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 290 ms
ok 36 refresh builds the register from the staged files, not HEAD or unstaged edits # in 1314 ms
ok 37 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 1049 ms
ok 38 refresh drops a file deleted in the index from the build # in 942 ms
ok 39 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 1016 ms
ok 40 a run replaces the text between the markers and leaves the text outside them unchanged # in 568 ms
ok 41 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 389 ms
ok 42 an absent doc is built from the starter # in 331 ms
ok 43 a doc with one marker stops the run and is not written # in 224 ms
ok 44 a doc with the markers out of order stops the run and is not written # in 426 ms
ok 45 a hand-written doc without markers stops the run and is not written # in 243 ms
ok 46 a marker named inside a sentence is not taken for a marker line # in 200 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/templates/context-templates.test.ts .bkit/core/engine/audits/templates/mcp-toolsets.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/checks/tips/catalogue.test.ts .bkit/core/engine/checks/tips/catalogue.ts .bkit/core/engine/checks/tips/detect.test.ts .bkit/core/engine/checks/tips/detect.ts
Found 0 warnings and 0 errors.
Finished in 1.1s on 8 files with 5 rules using 10 threads.

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/context.md .agents/skills/graphify/__init__.py .agents/skills/graphify/__main__.py .agents/skills/graphify/_minhash.py .agents/skills/graphify/affected.py .agents/skills/graphify/always_on/agents-md.md .agents/skills/graphify/always_on/antigravity-rules.md .agents/skills/graphify/always_on/claude-md.md .agents/skills/graphify/always_on/gemini-md.md .agents/skills/graphify/always_on/kiro-steering.md .agents/skills/graphify/always_on/vscode-instructions.md .agents/skills/graphify/analyze.py .agents/skills/graphify/benchmark.py .agents/skills/graphify/build.py .agents/skills/graphify/cache.py .agents/skills/graphify/callflow_html.py .agents/skills/graphify/cargo_introspect.py .agents/skills/graphify/cli.py .agents/skills/graphify/cluster.py .agents/skills/graphify/command-kilo.md .agents/skills/graphify/cpp_resolution.py .agents/skills/graphify/cross_repo_calls.py .agents/skills/graphify/cross_repo_types.py .agents/skills/graphify/csharp_dispatch.py .agents/skills/graphify/dedup.py .agents/skills/graphify/detect.py .agents/skills/graphify/dfm_resolution.py .agents/skills/graphify/diagnostics.py .agents/skills/graphify/export.py .agents/skills/graphify/exporters/__init__.py .agents/skills/graphify/exporters/base.py .agents/skills/graphify/exporters/graphdb.py .agents/skills/graphify/exporters/html.py .agents/skills/graphify/exporters/html_large.py .agents/skills/graphify/extract.py .agents/skills/graphify/extractors/MIGRATION.md .agents/skills/graphify/extractors/__init__.py .agents/skills/graphify/extractors/apex.py .agents/skills/graphify/extractors/base.py .agents/skills/graphify/extractors/bash.py .agents/skills/graphify/extractors/blade.py .agents/skills/graphify/extractors/cobol.py .agents/skills/graphify/extractors/commonlisp.py .agents/skills/graphify/extractors/csharp.py .agents/skills/graphify/extractors/css.py .agents/skills/graphify/extractors/dart.py .agents/skills/graphify/extractors/dm. … [bkit] line shortened, 12761 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] 2 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 2008 of 4160 lines (163 KB of 362 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
