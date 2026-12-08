
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/checks/tips/detect.test.ts .bkit/core/engine/checks/tips/detect.ts dist/checks/tips/detect.js vitest.setup.ts


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool

 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (238 tests) 36271ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 786ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 402ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 522ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 428ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 439ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 302ms
     ✓ writeStepRow refuses when a recorded path changed 349ms
     ✓ writeStepRow appends its commit sha to the record 329ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 365ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (46)
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 302ms
     ✓ records the newer lines when a later code step re-changes a recorded test under a new BLOCKED line 335ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 334ms
   ✓ bkit steps finish — a build code step makes the generated output current first (26)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 4163ms
     ✓ the gaps-remediate and holistic steps build the output too 462ms
     ✓ an empty bkit:generate script counts as undeclared 422ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 351ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 351ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 561ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1179ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 409ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 598ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 394ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 555ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 399ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 711ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 809ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 355ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 37641ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 691ms
   ✓ preserves the requested event for selected-workflow verification 535ms
   ✓ requires selected other-workflow success at the exact pushed head 1009ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 816ms
     ✓ a CI selection keeps the failed job names, capstone left out 459ms
     ✓ counts the capstone job when it is the only failed job 433ms
     ✓ saves no failed job count when no job failed 504ms
     ✓ filters branch and PR discovery by configured workflow and exact head 380ms
     ✓ freezes explicit workflow run attempt and all failed job pages 358ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 550ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 804ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 447ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 601ms
     ✓ checks the named repository base and fails closed on missing evidence 342ms
     ✓ rejects MCP capstone jobs belonging to another run 378ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 361ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 429ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1044ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 333ms
     ✓ a failed re-trigger push names the cause in the log 773ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 631ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 695ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 365ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 314ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 312ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 393ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 385ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 437ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 491ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 504ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 458ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 376ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1085ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 520ms
   ✓ bkit runs context (21)
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 404ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 784ms
     ✓ debug: a failure test run is a failed run 412ms
     ✓ debug: a timed_out test run is a failed run 407ms
     ✓ debug: a startup_failure test run is a failed run 399ms
     ✓ debug: a test run still in progress or cancelled is not returned 714ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 522ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 394ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 840ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 904ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 30767ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 558ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 649ms
     ✓ says so when the adopted worktree has no hooks directory 332ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 367ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 344ms
     ✓ debug in place on dev from a linked worktree records its own checkout 303ms
     ✓ a new run of the same FID rewrites startSha 527ms
     ✓ a resume of the same FID reuses the record 424ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 515ms
       ✓ drops a commit id that is not on the branch 563ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 537ms
       ✓ writes an empty commit list when the run has no run-commits row 604ms
       ✓ ignores a row from before the open run started 673ms
       ✓ restores the commits from the row on origin/dev when the handover landed 884ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 840ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 701ms
       ✓ ignores the row on origin/dev when the run there is closed 831ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 657ms
         ✓ wins over the row on origin/dev, which is then not needed 768ms
         ✓ wins over the row in the checkout's own log while the run is open 636ms
         ✓ still drops a commit id that is not on the branch 719ms
         ✓ is ignored and removed when the checkout's log shows the run closed 638ms
         ✓ is ignored when it was parked for another workflow 649ms
         ✓ is removed once the record is rebuilt 651ms
         ✓ is removed when the live record already stands for the open run 594ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 302ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 410ms
     ✓ a stale record without a lock is replaced 427ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 329ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1232ms
     ✓ names inherited commits and ship recovery in the refusal 338ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 361ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 328ms
   ✓ bkit worktrees remove (20)
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 398ms
       ✓ preserves staged-only mode during landed cleanup 380ms
       ✓ preserves staged-only type during landed cleanup 423ms
       ✓ preserves staged-only deletion during landed cleanup 419ms
       ✓ removes landed staged content when both index and working contents are on dev 453ms
       ✓ deletes the proved local and remote branch at their landed tips 506ms
       ✓ retains the remote branch when origin refuses its conditional deletion 880ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 795ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1013ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 405ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (251 tests) 41422ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 555ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 396ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 456ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 415ms
   ✓ bkit tests run --artifact (5)
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 538ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 644ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 598ms
     ✓ numbers runs within the workflow's active run and per step 605ms
     ✓ tests run --file records the tested snapshot on its test-run row 700ms
     ✓ a FAIL test-run row records each failing case as file and name 324ms
     ✓ a PASS test-run row records no failed tests 755ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 359ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 323ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 517ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 609ms
     ✓ --since-pass-of skips failing runs and steps it does not name 627ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 605ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1050ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 322ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 338ms
     ✓ a failed importer search runs the whole check 429ms
     ✓ --changed-since=feature-base starts at the feature's start commit 389ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 337ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 386ms
     ✓ uncommitted code blocks the receipt until it is committed 368ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 312ms
     ✓ only the required push gate records a receipt 328ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 365ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 303ms
     ✓ a file that fails to load is a red of kind red-not-loaded 374ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 447ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 418ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 529ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 399ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 372ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 477ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 398ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 393ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 383ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 680ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 372ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 663ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 519ms
       ✓ a resumed tests red skips a taken-over entry 414ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 523ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 575ms
     ✓ green: a passed-accepted test is already landed, not a gap 376ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 464ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 386ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 394ms
       ✓ green leaves a changed test the plan no longer names out of changed 465ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 710ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 367ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 566ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 452ms
     ✓ green: --group audits only that group's tasks 427ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 490ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 555ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 408ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 634ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 410ms
     ✓ green: lists each gap kind, with the runner output 401ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 705ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 31572ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 751ms
     ✓ runs code.ts through its declared gate in the built checkout 773ms
     ✓ runs code.ts through its declared gate in the built checkout 797ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 903ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1352ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 857ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 869ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 729ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 436ms
     ✓ runs the full gate for replayed debug code 772ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 932ms
     ✓ installs local dependencies against the built target tree 1011ms
     ✓ runs the configured frozen install even without root dependencies 854ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 893ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 955ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 918ms
     ✓ never pushes local dev commits missing from origin/dev 929ms
     ✓ dev moved: rebuilds on the new dev and pushes again 1592ms
     ✓ dev moved before every push: exhausted, nothing landed 2622ms
     ✓ any other refusal is returned, not retried 1211ms
     ✓ pushToDev replays a commit range onto origin/dev 1109ms
     ✓ a replay retries on the new dev when dev moved 1744ms
     ✓ pushToDev log line names what it lands 926ms
     ✓ runs no git hooks in the throwaway checkout, and says so 978ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1014ms
     ✓ a push that fails without a server answer is returned once, never retried 962ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1513ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1154ms
     ✓ lands from a clone whose fetch refspec omits dev 1279ms
     ✓ build throwing stops the landing and removes the throwaway checkout 427ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (103 tests) 32123ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 623ms
     ✓ names each net-new and worsened finding in the log and the JSON 729ms
     ✓ fails on a net score rise with no net count change 408ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 419ms
     ✓ treats a net score at or below 0.001 as float noise 440ms
     ✓ passes when the change only resolves findings 740ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 407ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 427ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 406ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 803ms
     ✓ exits 4 on a dropped net field instead of silently passing 405ms
     ✓ exits 4 on no summary instead of silently passing 408ms
     ✓ exits 4 on output that is not JSON instead of silently passing 415ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 632ms
   ✓ bkit ci slop — real slop-scan (4)
     ✓ a genuinely new finding fails the gate 606ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 682ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 735ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 633ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1349ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 679ms
     ✓ explicit globs can select ignored prose and nested checkout files 341ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 314ms
     ✓ fails (exit 1) when vale reports alerts 307ms
     ✓ exits 6 on a vale runtime error 370ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 357ms
     ✓ falls back to vale sync when the main worktree has none 336ms
     ✓ fails when vale sync cannot restore the required styles 311ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 417ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 386ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 460ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 301ms
     ✓ refuses an audit template that gains a second bkit:end line, beside one changed only below its bkit:end 310ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 308ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 325ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 363ms
     ✓ --target=main refuses a change to an audit template's project section only 465ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 393ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 335ms
     ✓ --target=main refuses an audit template's project section even when minPushPaths matches docs/** 306ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 419ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 450ms
     ✓ --target=main refuses a new audit template with no bkit markers even when minPushPaths matches docs/** 347ms
     ✓ --target=main refuses an audit template edit when a second end marker sits in its project section 314ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 356ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 401ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 419ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 669ms
     ✓ --target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref 313ms
     ✓ --target=main refuses a docs/audits change when a local tag named origin/main shadows the remote-tracking ref 317ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 513ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 540ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (111 tests) 31275ms
   ✓ the corpus matches the instructions store (8)
     ✓ has no findings 17883ms
     ✓ every prompt, workflow and utility agent has the three header blocks 491ms
     ✓ sync has nothing left to rewrite 10785ms
     ✓ every clause reaches the cut-off of one surface it applies to 1623ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (115 tests) 29315ms
   ✓ bkit prs open (36)
     ✓ creates the PR with the github marker first and the plan in the bkit block 587ms
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 430ms
     ✓ always writes the marker, even with no plan 333ms
     ✓ writes the linear marker shape, taking the tracker from package.json 341ms
     ✓ writes the jira marker shape, taking the tracker from package.json 341ms
     ✓ prMarker writes a FID-only marker with github wired and no issue 333ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 493ms
     ✓ retries a failed create once, and exits 5 when it fails twice 422ms
     ✓ exits 5 when the open-PR probe errors 548ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 358ms
     ✓ prs open still opens against any other base 452ms
     ✓ exits 6 when the created PR's base is not --base 709ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1484ms
     ✓ refuses merged entry when current feature evidence cannot be read 644ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 595ms
   ✓ bkit prs probe (7)
     ✓ returns the open PR for the current branch, filtering by --base when given 329ms
     ✓ exits 1 with found=false when there is none 664ms
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 352ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 360ms
     ✓ exits 4 when gh errors and 80 when it needs auth 810ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 613ms
     ✓ classifies a refused merge with a new dev conflict as integration 327ms
     ✓ returns an explicit terminal reason for other merge refusals 802ms
   ✓ bkit prs merge (11)
     ✓ squash-merges with an empty body and the title subject, then reads MERGED back 318ms
     ✓ appends the auto-route marker on an exact bkit:auto label only 469ms
     ✓ drops the force-build marker from the title subject 313ms
     ✓ takes an explicit --subject 569ms
     ✓ runs no merge when the PR is already MERGED 304ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 416ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 327ms
     ✓ prs merge refuses when the PR base is unknown 300ms
     ✓ prs merge reads the base from the one pr view it already makes 303ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 338ms
   ✓ bkit prs update-branch (5)
     ✓ asks gh to refresh the PR head server-side 655ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 699ms
     ✓ never reads dev's required checks without --only-if-required 318ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ skips the update when dev requires no status checks 404ms
     ✓ updates when a dev ruleset requires status checks 467ms
     ✓ updates when dev's branch protection requires status checks 752ms
     ✓ ignores dev rulesets that require no checks 352ms
     ✓ updates when the repo cannot be resolved 310ms
     ✓ exits 80 without updating when gh cannot read dev's required checks 357ms
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 608ms
     ✓ is not green when a check failed, naming it (exit 1) 634ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 442ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 322ms
     ✓ is a no-op when the title already says so 305ms
     ✓ strips the marker, with or without its bkit prefix 409ms
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 462ms
[feat/test d761026] gate
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 22230ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 2169ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1878ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1855ms
     ✓ does not fall back through a malformed later success receipt 978ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 584ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 701ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 732ms
     ✓ a gate that has not finished leaves no failed receipt 472ms
     ✓ the restore step leaves another worktree's .failed file alone 456ms
     ✓ a pending attempt whose process is gone is not treated as running 1575ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1393ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 927ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 946ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 1074ms
     ✓ requires proof even when the pushed increment changes no files 447ms
     ✓ ignores malformed receipts 489ms
     ✓ records no proof for a failed gate or lighter gate 468ms
     ✓ requires integration proof when integration is declared 554ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1327ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 604ms
     ✓ invalidates proof when the gate definition changes 503ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 158793ms
   ✓ branches rebase: behaviour (32)
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 709ms
     ✓ produces byte-identical output to merge=union 388ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 333ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 623ms
     ✓ refuses a lockfile whose regenerate command fails 312ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 336ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 311ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 378ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 310ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 385ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 313ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 323ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 301ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 304ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 353ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 361ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ runs (0) with the landed path count once dev moved 315ms
   ✓ branches push (21)
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 656ms
     ✓ runs exactly one git push 552ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 483ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 765ms
     ✓ --require-ci pushes as-is when dev has not moved 303ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 514ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 771ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 509ms
     ✓ --mode=abort pushes when the branch has no open PR 464ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 369ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 729ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 376ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 387ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2126ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 620ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1062ms
     ✓ a level local dev is a plain push, recording nothing extra 318ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 769ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 339ms
   ✓ branches push --commit (5)
     ✓ a re-run after the commit landed pushes again without a second marker commit 340ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 351ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 372ms
   ✓ branches scan-diff (41)
     ✓ --marker finds an added line carrying the marker outside docs/plans 323ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 313ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1072ms
     ✓ a title that already carries the marker is left alone 597ms
     ✓ with no open PR: pushes the marker commit and edits no title 994ms
     ✓ a re-run is deduped: no second marker commit 618ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 644ms
     ✓ --title-set skips gh entirely 342ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 720ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1193ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 702ms
   ✓ branches sync feature reconciliation (10)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1407ms
     ✓ continues only the explicitly recorded target through the public merge command 899ms
     ✓ fetches the unseen feature head before classifying the base 658ms
     ✓ fast forwards the feature before either base path is chosen 1384ms
     ✓ merges divergent feature tips without rebasing either side 785ms
     ✓ continues the feature merge before starting a dev merge 1324ms
     ✓ publishes local code with a CI running head before bookkeeping 1574ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2273ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1511ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1102ms
   ✓ branches sync (28)
     ✓ Path A when origin/dev is an ancestor of HEAD 336ms
     ✓ Path B once dev moved; --head checks a given commit 491ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 492ms
     ✓ --merge-docs merges dev when docs/ is behind 567ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 555ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 774ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 970ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 783ms
     ✓ --merge-docs skips an empty bkit:generate script 661ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 555ms
     ✓ --merge-docs never merges on dev itself 469ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 711ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 756ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 708ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1129ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1196ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1206ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1005ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1056ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1313ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 728ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 512ms
     ✓ exits 10 when the fetch fails 328ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 626ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1101ms
     ✓ a failed install stops ship (16) 807ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 720ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 812ms
     ✓ exits 10 when the fetch fails 566ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 396ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1886ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2038ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1917ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1275ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2759ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 364ms
     ✓ reports undeclared and runs nothing with an empty script 355ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 470ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 550ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 367ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 700ms
     ✓ invalidates missing corrupt and unsupported progress cache 718ms
     ✓ contains cache read and write failures as standalone degradation 518ms
     ✓ uses legacy receipts and contains receipt failures 571ms
     ✓ records an engine-action row and skips the same key + body on a re-run 469ms
     ✓ a recent identical comment counts as done (the final close comment) 549ms
     ✓ a failed post reports done false with the reason and never leaks a token 316ms
   ✓ label writes (4)
     ✓ github: reads names; POSTs the added labels as JSON, DELETEs each removed one 335ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ github: a recent comment carrying the same marker hash is done 361ms
     ✓ a different marker hash posts 346ms
     ✓ a status.jsonl write that fails after the post is done with a warning, never done false 317ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower applies the merge rule to a rebase that carries a raise above ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.
> [bkit] TRUNCATED HERE — 61 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (45 tests) 22932ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 375ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 300ms
     ✓ lower counts this root's index when the caller's GIT_DIR names another repo 396ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 373ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1059ms
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref as links 348ms
   ✓ bkit workflows handover (61)
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 778ms
     ✓ --flush with nothing to record commits and pushes nothing 386ms
     ✓ --flush carries the named worktree's logs into the dev commit 706ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 875ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1556ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1222ms
     ✓ closePr titles the PR by the record it carries 1378ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11946ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1734ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2052ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1194ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1621ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1634ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1317ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1191ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1948ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12409ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1399ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1540ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 3897ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1952ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1473ms
     ✓ a close that landed releases the lock 1848ms
     ✓ removes the worktree before it releases the lock 1737ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 2044ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1728ms
   ✓ --post on fail / links (4)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 444ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 713ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1459ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1527ms
       ✓ a run closed by workflow-failed keeps no parked copy 1889ms
       ✓ a run closed by workflow-done keeps no parked copy 1590ms
       ✓ a FAILED run gets no row 1632ms
       ✓ a DONE run gets no row 1676ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1357ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 514ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 991ms
     ✓ counts files committed since --base 619ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 705ms
     ✓ runs nothing and exits 0 when no file changed 584ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 433ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (211 tests) 12772ms
   ✓ bkit fids parse --prompt-file (68)
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ counts commits behind origin/dev and the divergence age 518ms
     ✓ origin/dev unknown -> behindDev null, never a false '0 behind' (fix) 505ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 812ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 638ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ prints the upgrade advisory when the pin is older than the newest release 538ms
     ✓ stays quiet when the pin is current or ahead (the bkit repo's own dev) 439ms
     ✓ an unknown newest release (remembered registry failure) is null, never an error 432ms
     ✓ an unpinned repo reports nulls and asks no registry 404ms
   ✓ bkit repo preflight (4)
     ✓ reports the Actions permissions read is available, advisory false 360ms
     ✓ warns and carries on (exit 0, no MCP route) when the gh api read fails 402ms
     ✓ resolves owner/repo from the origin remote when --owner-repo is absent 428ms
     ✓ exits 3 when owner/repo cannot be resolved, or the flag is malformed 407ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
   ✓ bkit runtime detect — the gh probe (3)
     ✓ runtimeGithubCli=true when gh auth status succeeds 383ms
     ✓ runtimeGithubCli=false, loudly, with the last non-empty stderr line, when gh auth fails 409ms
   ✓ bkit runtime detect — worktree path and contract (5)
     ✓ worktrees allowed (local) -> mints <root>/.worktrees/<fid> 359ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit runtime row (6)
     ✓ builds the runtime-resolved row; runtimeGithubCli round-trips through it 404ms
     ✓ a backslash or quote in the gh error stays valid JSON, verbatim (regression) 392ms
     ✓ --file appends one line per call, so the ledger stays NDJSON 439ms
     ✓ --file into a missing directory is refused, not created 417ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 360ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1119ms
     ✓ a refused dev push is logged, never fails the close 1445ms
     ✓ an unreachable remote is logged, never fails the close 458ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 10773ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 856ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 414ms
     ✓ follows summary cursors even when the first page is shorter than the limit 511ms
     ✓ reports excluded intervals as unread even when pagination finishes 576ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 464ms
     ✓ reports an unread remainder at the page cap 388ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 440ms
     ✓ self-skips explicitly for an incompatible installed CLI without attempting logs 309ms
     ✓ rejects missing summaries instead of treating them as empty results 394ms
     ✓ reports a failed first page as unavailable 381ms
     ✓ pins provisioning and refuses an unsupported installed CLI without replacing it 309ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 397ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 659ms
     ✓ follows summary cursors even when the first page is shorter than the limit 815ms
     ✓ reports excluded intervals as unread even when pagination finishes 397ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 708ms
     ✓ reports an unread remainder at the page cap 408ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 417ms
     ✓ self-skips explicitly for an incompatible installed CLI without attempting logs 648ms
     ✓ rejects missing summaries instead of treating them as empty results 494ms
     ✓ reports a failed first page as unavailable 421ms
     ✓ pins provisioning and refuses an unsupported installed CLI without replacing it 363ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (145 tests) 8219ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ reads bkit.testing.ciCapstone and bkit.testing.ciWorkflow from package.json 419ms
     ✓ resolves config from the repo root when run from a subdirectory 402ms
     ✓ exits 6 when the PUT fails 441ms
   ✓ bkit setup protect-main — dry run (2)
     ✓ checks everything and reports the payload without writing 409ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ returns the current rule and skips the pre-flight 1003ms
     ✓ reports an unprotected main (GitHub's 404) as protected: false 798ms
     ✓ exits 6 on any other api failure instead of calling main unprotected 456ms
     ✓ exits 6 when the api answer is not JSON 494ms
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 4148ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1310ms
     ✓ runGit names ENOBUFS when output passes the limit 559ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 717ms
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1424ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 305ms
     ✓ limits execSync and execFileSync the same way 607ms
     ✓ stops a child that ignores SIGTERM at the remaining time 304ms
> [bkit] TRUNCATED HERE — 716 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 375 lines omitted. Dropped content was NOT read.
.bkit/workflows.md                               | skip-absent            | file not found — nothing to do
.bkit/README.md                                  | skip-absent            | file not found — nothing to do
.agents/context.md                               | skip-absent            | file not found — nothing to do
.agents/docs.md                                  | skip-absent            | file not found — nothing to do
.agents/rules.md                                 | skip-absent            | file not found — nothing to do
.agents/skills.md                                | skip-absent            | file not found — nothing to do
.agents/shortcuts.md                             | skip-absent            | file not found — nothing to do
.bkit/lite.md                                    | skip-absent            | file not found — nothing to do


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (97 tests) 1313ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (53 tests) 1633ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (51 tests) 1074ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 1088ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 1105ms
   ✓ featureBase and defaultRange (3)
     ✓ name the origin/dev meeting point when local dev has not moved 322ms
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 471ms
     ✓ featureBase falls back to the origin/dev meeting point when local dev already contains HEAD 310ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 2674ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 2666ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 982ms
 ✓ .bkit/core/engine/render/parts.test.ts (9 tests) 960ms
   ✓ shipped hook templates (5)
     ✓ every generated hook parses: node --check for JS, bash -n for shell 933ms
 ✓ .bkit/core/engine/tools/instructions-coverage.test.ts (29 tests) 857ms
   ✓ the repo (7)
     ✓ has no coverage findings 689ms
 ✓ .bkit/core/engine/audits/templates/context-templates.test.ts (89 tests) 807ms
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (12 tests) 584ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (300 tests) 321ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 645ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 817ms
   ✓ bkit tests jump (4)
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 332ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (28 tests) 825ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dbvNVs/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-y5xzno/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-y5xzno/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-y5xzno/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-y5xzno/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-y5xzno/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-y5xzno/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-y5xzno/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-y5xzno/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-y5xzno/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-y5xzno/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CwuOx2/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CwuOx2/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CwuOx2/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CwuOx2/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CwuOx2/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CwuOx2/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CwuOx2/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CwuOx2/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CwuOx2/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CwuOx2/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CwuOx2/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AOe96r/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AOe96r/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AOe96r/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AOe96r/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AOe96r/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AOe96r/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AOe96r/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AOe96r/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AOe96r/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AOe96r/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AOe96r/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (305 tests) 454ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (12 tests) 340ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-60M85I/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-60M85I/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-60M85I/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-60M85I/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-60M85I/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-60M85I/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-60M85I/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-60M85I/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-60M85I/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-60M85I/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f24yrG/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f24yrG/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f24yrG/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f24yrG/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f24yrG/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f24yrG/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f24yrG/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f24yrG/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f24yrG/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f24yrG/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f24yrG/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f24yrG/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f24yrG/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f24yrG/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f24yrG/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f24yrG/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f24yrG/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f24yrG/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f24yrG/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f24yrG/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 444ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (355 tests) 471ms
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

 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 466ms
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

 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (66 tests) 392ms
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (10 tests) 430ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/ledgers/journal.test.ts (18 tests) 412ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (55 tests) 342ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (83 tests) 886ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 231ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 233ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 355ms
 ✓ .bkit/core/engine/render/trackers.test.ts (107 tests) 256ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-D1wFXz/architecture.md — skipping (expected exactly one start/end)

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

 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 231ms
 ✓ .bkit/core/engine/install/write.test.ts (121 tests) 233ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (57 tests) 206ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 220ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 178ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/install/cloud-env.test.ts (102 tests) 164ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (16 tests) 191ms
 ✓ .bkit/core/engine/checks/after/tools.test.ts (63 tests) 209ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 137ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 141ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 166ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 177ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 133ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 106ms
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

 ✓ .bkit/core/engine/render/hosts.test.ts (147 tests) 135ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 83ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 144ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (58 tests) 126ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (71 tests) 132ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-OqSpmp/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

(node:89147) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:89147) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 122ms
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (80 tests) 125ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 136ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (21 tests) 141ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 132ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (11 tests) 100ms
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

 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 107ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (40 tests) 97ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 83ms
(node:89658) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/shared/settings.test.ts (39 tests) 106ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (107 tests) 122ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (49 tests | 3 skipped) 90ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (95 tests) 107ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (8 tests) 60ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (73 tests) 78ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 68ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 72ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 77ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 67ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (23 tests) 62ms
 ✓ .bkit/core/engine/render/models.test.ts (37 tests) 58ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (50 tests) 135ms
 ✓ .bkit/core/engine/commands/launch.test.ts (45 tests) 66ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 47ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 55ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 60ms
(node:90161) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:90161) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:90161) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:90161) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 55ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 41ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 92ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (35 tests) 72ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (27 tests) 78ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 28ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 58ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 50ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 47ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (11 tests) 33ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 41ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 36ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 21ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (12 tests) 48ms
 ✓ .bkit/core/engine/install/modules/claude.test.ts (14 tests) 37ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (30 tests) 41ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 18ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 28ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 28ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 27ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1795988113018.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1795988113021.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1795988113022.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1795988113029.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 22ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 28ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 28ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 23ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 18ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 18ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 28ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (23 tests) 22ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 16ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 20ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 18ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 23ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 11ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (11 tests) 15ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 16ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (7 tests) 13ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (10 tests) 18ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 11ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (5 tests) 13ms
 ✓ .bkit/core/engine/shared/json.test.ts (8 tests) 10ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (15 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (7 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 10ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 11ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (9 tests) 9ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 13ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 13ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 8ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (16 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 6ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (4 tests) 8ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 9ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 7ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 5ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 4ms

 Test Files  184 passed (184)
      Tests  8967 passed | 3 skipped (8970)
   Start at  07:31:12
   Duration  243.36s (tests 98%, import 1%, setup 1%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1123-align-mcp-tool/build-group-gate-1-1.log.reports/vitest-58934.xml

[bkit:gate:changed] named: node --test --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1123-align-mcp-tool/build-group-gate-1-1.log.reports/node-58931.xml scripts/gate/bkit-gate-changed.test.mjs
✔ format skips a changed symlink instead of failing on it (649.046875ms)
✔ format still fails a changed regular file prettier would rewrite (721.55ms)
✔ passes the limit args to the node --test stage (810.78175ms)
✔ a changed workflow or prompt file runs the text ceiling test (38434.363542ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (0.265917ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (879.508375ms)
ℹ tests 6
ℹ suites 0
ℹ pass 6
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 41581.812542

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/checks/tips/detect.test.ts .bkit/core/engine/checks/tips/detect.ts
Found 0 warnings and 0 errors.
Finished in 226ms on 2 files with 5 rules using 10 threads.

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/checks/tips/detect.test.ts .bkit/core/engine/checks/tips/detect.ts dist/checks/tips/detect.js vitest.setup.ts
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 1686 of 3151 lines (131 KB of 254 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
