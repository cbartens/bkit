
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utility-update-decisions.md .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md .agents/plugins/bkit/agents/bkit-utility-update-documentation.md .agents/plugins/bkit/agents/bkit-utility-update-failures.md .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md .agents/plugins/bkit/agents/bkit-utility-update-tracker.md .agents/plugins/bkit/hooks/bkit-gateguard.cjs .agents/plugins/bk … [bkit] line shortened, 12305 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead

 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 44054ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 741ms
   ✓ preserves the requested event for selected-workflow verification 641ms
   ✓ requires selected other-workflow success at the exact pushed head 1016ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 963ms
     ✓ a CI selection keeps the failed job names, capstone left out 530ms
     ✓ filters branch and PR discovery by configured workflow and exact head 345ms
     ✓ freezes explicit workflow run attempt and all failed job pages 661ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 642ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 847ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 447ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 545ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 716ms
     ✓ checks the named repository base and fails closed on missing evidence 384ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 342ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 371ms
     ✓ rejects MCP capstone jobs belonging to another run 489ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 372ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 405ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1048ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 440ms
     ✓ a failed re-trigger push names the cause in the log 709ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 661ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 781ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 399ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 395ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 395ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 492ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 507ms
     ✓ CLI: verdict JSON, body scan, exit codes 391ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 558ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 627ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 567ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 614ms
     ✓ re-trigger on dev only uses the record of its own FID 327ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 379ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 301ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1111ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 686ms
   ✓ bkit runs context (21)
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 704ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 555ms
     ✓ debug: a failure test run is a failed run 487ms
     ✓ debug: a timed_out test run is a failed run 501ms
     ✓ debug: a startup_failure test run is a failed run 736ms
     ✓ debug: a test run still in progress or cancelled is not returned 489ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 437ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 692ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1332ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 303ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1185ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 303ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 321ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 320ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (247 tests) 46449ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1188ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 541ms
     ✓ a failed commit leaves no row staged in the index 520ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 377ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 501ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 352ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 466ms
   ✓ bkit steps finish --post (4)
     ✓ a re-run of the same step and body is deduped: nothing posted again 361ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 311ms
     ✓ writeStepRow refuses when a recorded path changed 369ms
     ✓ writeStepRow appends its commit sha to the record 321ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 424ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (51)
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 342ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 407ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 308ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 400ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 338ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 474ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 363ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 326ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 324ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 820ms
     ✓ the gaps-remediate and holistic steps build the output too 1239ms
     ✓ an empty bkit:generate script counts as undeclared 422ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1082ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 476ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 472ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1234ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 513ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 633ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 675ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 994ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 450ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 607ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1027ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 331ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 330ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 371ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 315ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 317ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 547ms
     ✓ refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore 1173ms
     ✓ refuses steps finish build-plan-tests when --plan points inside the status log directory or mismatches the run plan 300ms
     ✓ allows steps finish build-plan-tests in an unenforced repo when an open test is missing or newly added, and refuses once all open tests have non-missing baselines 711ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 33501ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 661ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 773ms
     ✓ says so when the adopted worktree has no hooks directory 373ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 303ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 400ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 368ms
     ✓ debug in place on dev from a linked worktree records its own checkout 433ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 331ms
     ✓ a new run of the same FID rewrites startSha 646ms
     ✓ a resume of the same FID reuses the record 571ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 713ms
       ✓ drops a commit id that is not on the branch 738ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 689ms
       ✓ writes an empty commit list when the run has no run-commits row 742ms
       ✓ ignores a row from before the open run started 706ms
       ✓ restores the commits from the row on origin/dev when the handover landed 862ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 841ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 769ms
       ✓ ignores the row on origin/dev when the run there is closed 820ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 749ms
         ✓ wins over the row on origin/dev, which is then not needed 899ms
         ✓ wins over the row in the checkout's own log while the run is open 762ms
         ✓ still drops a commit id that is not on the branch 757ms
         ✓ is ignored and removed when the checkout's log shows the run closed 731ms
         ✓ is ignored when it was parked for another workflow 783ms
         ✓ is removed once the record is rebuilt 752ms
         ✓ is removed when the live record already stands for the open run 644ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 325ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 331ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 455ms
     ✓ a stale record without a lock is replaced 533ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 385ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1357ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 406ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 412ms
   ✓ bkit worktrees remove (20)
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 397ms
       ✓ preserves staged-only mode during landed cleanup 390ms
       ✓ preserves staged-only type during landed cleanup 397ms
       ✓ preserves staged-only deletion during landed cleanup 411ms
       ✓ removes landed staged content when both index and working contents are on dev 445ms
       ✓ deletes the proved local and remote branch at their landed tips 513ms
       ✓ retains the remote branch when origin refuses its conditional deletion 818ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 764ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 778ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 333ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (282 tests) 44565ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 927ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 716ms
   ✓ bkit tests run (14)
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 417ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 413ms
   ✓ bkit tests run --artifact (5)
     ✓ a log under the outbox is named main-checkout relative in the record 429ms
     ✓ a log small enough is copied whole: not clamped, raw null 542ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 759ms
     ✓ numbers runs within the workflow's active run and per step 509ms
     ✓ a PASS test-run row records no failed tests 522ms
     ✓ preserves the formal result when local evidence capture is unavailable 792ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 361ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 347ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 578ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 473ms
     ✓ --since-pass-of skips failing runs and steps it does not name 638ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 488ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 350ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 349ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 356ms
     ✓ a failed importer search runs the whole check 371ms
     ✓ --changed-since=feature-base starts at the feature's start commit 433ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 380ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ uncommitted code blocks the receipt until it is committed 368ms
     ✓ only the required push gate records a receipt 319ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 350ms
   ✓ bkit tests red / green (57)
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 369ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 741ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 323ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 304ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 402ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 317ms
     ✓ takeover (8)
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 300ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 415ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 305ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 342ms
       ✓ a resumed tests red skips a taken-over entry 317ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 346ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 444ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 402ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 408ms
       ✓ green leaves a changed test the plan no longer names out of changed 441ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 496ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 368ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 300ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 320ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 360ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 415ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 310ms
     ✓ green: lists each gap kind, with the runner output 325ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 520ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 332ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 318ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 315ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 621ms
   ✓ lockBaselines across build restarts (1)
     ✓ lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts 610ms
   ✓ changedTests approval matching and ordering (3)
     ✓ changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles 1213ms
     ✓ changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item 875ms
     ✓ a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision 524ms
 ✓ .bkit/core/engine/commands/launch.test.ts (45 tests) 26ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 22637ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 658ms
     ✓ runs code.ts through its declared gate in the built checkout 622ms
     ✓ runs code.ts through its declared gate in the built checkout 643ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 625ms
     ✓ runs an audit template's project-section change through bkit:gate:min 741ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 532ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 556ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 567ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 356ms
     ✓ runs the full gate for replayed debug code 566ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 687ms
     ✓ installs local dependencies against the built target tree 747ms
     ✓ runs the configured frozen install even without root dependencies 640ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 629ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 705ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 707ms
     ✓ never pushes local dev commits missing from origin/dev 715ms
     ✓ dev moved: rebuilds on the new dev and pushes again 1274ms
     ✓ dev moved before every push: exhausted, nothing landed 1937ms
     ✓ any other refusal is returned, not retried 831ms
     ✓ pushToDev replays a commit range onto origin/dev 786ms
     ✓ a replay retries on the new dev when dev moved 1212ms
     ✓ pushToDev log line names what it lands 648ms
     ✓ runs no git hooks in the throwaway checkout, and says so 668ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 695ms
     ✓ a push that fails without a server answer is returned once, never retried 616ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1031ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 937ms
     ✓ lands from a clone whose fetch refspec omits dev 821ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (119 tests) 46297ms
   ✓ the corpus matches the instructions store (8)
     ✓ has no findings 7827ms
     ✓ sync has nothing left to rewrite 4887ms
     ✓ every clause reaches the cut-off of one surface it applies to 770ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 7752ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 7770ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 7650ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 9168ms
(node:40794) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:40794) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:40794) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:40794) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:40794) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:40794) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:40794) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:40794) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:40794) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:40794) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:40794) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:40794) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:40794) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:40794) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:40794) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:40794) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:40794) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/ci-scripts.test.ts (28 tests) 22732ms
   ✓ shipped copy-and-own test files (6)
     ✓ ci/bkit-test-awake.test.mjs passes when run on its own 17406ms
     ✓ ci/lanes/bkit-resolve-push-base.test.mjs passes when run on its own 4333ms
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

 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (320 tests) 145663ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 307ms
     ✓ refuses a code conflict and aborts the rebase on the spot 377ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 521ms
     ✓ produces byte-identical output to merge=union 469ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 484ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 370ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 924ms
     ✓ refuses a lockfile whose regenerate command fails 400ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 520ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 429ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 389ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 342ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 438ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 310ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 400ms
     ✓ resolves a conflict in each of two replayed commits across rounds 345ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 323ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 448ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 372ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 389ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 342ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 327ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 348ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 358ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 367ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 427ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ runs (0) with the landed path count once dev moved 401ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 393ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 328ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 707ms
     ✓ runs exactly one git push 608ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 541ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 840ms
     ✓ --require-ci pushes as-is when dev has not moved 352ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 632ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 916ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 553ms
     ✓ --mode=abort pushes when the branch has no open PR 817ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 419ms
     ✓ --mode=abort on dev pushes plainly without probing 311ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 874ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 485ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 523ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1880ms
     ✓ skip-ci HEAD on the replay is refused 365ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 880ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1222ms
     ✓ a level local dev is a plain push, recording nothing extra 397ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 981ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 459ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 401ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 385ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 382ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 452ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 447ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 507ms
   ✓ branches scan-diff (41)
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 303ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 371ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 387ms
     ✓ --marker reads a diff over 1 MiB 310ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 348ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 311ms
     ✓ scan-diff finds an added skip 328ms
     ✓ scan-diff finds an added pytest mark skip 334ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 845ms
     ✓ a title that already carries the marker is left alone 764ms
     ✓ with no open PR: pushes the marker commit and edits no title 527ms
     ✓ a re-run is deduped: no second marker commit 682ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 729ms
     ✓ --title-set skips gh entirely 371ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 705ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1300ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 667ms
   ✓ branches sync feature reconciliation (16)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1436ms
     ✓ continues only the explicitly recorded target through the public merge command 997ms
     ✓ fetches the unseen feature head before classifying the base 690ms
     ✓ fast forwards the feature before either base path is chosen 1538ms
     ✓ merges divergent feature tips without rebasing either side 871ms
     ✓ continues the feature merge before starting a dev merge 1402ms
     ✓ publishes local code with a CI running head before bookkeeping 1572ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2269ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1482ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1092ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 871ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1511ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 773ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 934ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1361ms
     ✓ --reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict 827ms
   ✓ branches sync (34)
     ✓ Path A when origin/dev is an ancestor of HEAD 305ms
     ✓ Path B once dev moved; --head checks a given commit 472ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 455ms
     ✓ --merge-docs merges dev when docs/ is behind 571ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 555ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 775ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 780ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 667ms
     ✓ --merge-docs skips an empty bkit:generate script 569ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 520ms
     ✓ --merge-docs never merges on dev itself 406ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 624ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 635ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 578ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 608ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 329ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 820ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 764ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 986ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 983ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 771ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 983ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 700ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 833ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 559ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 683ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 627ms
     ✓ --merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict 595ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 318ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2 314ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 1823ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 527ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 712ms
     ✓ a failed install stops ship (16) 629ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 550ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 508ms
     ✓ exits 10 when the fetch fails 382ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded file type changes in the shared landed comparison 302ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 662ms
     ✓ names only the file whose branch version never reached dev 642ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 598ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 686ms
     ✓ a path under a directory named : that dev never touched is not reported landed 302ms
   ✓ branches land (28)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 335ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1278ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1251ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1236ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1264ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2598ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 876ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1108ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 940ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 745ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1287ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ commits a rewritten and a deleted tracked file 454ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 385ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 359ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 411ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 301ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (103 tests) 20861ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 599ms
     ✓ passes when the change only resolves findings 591ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 552ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 746ms
     ✓ exits 4 on a dropped net field instead of silently passing 404ms
     ✓ exits 4 on no summary instead of silently passing 530ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 545ms
   ✓ bkit ci slop — real slop-scan (4)
     ✓ a genuinely new finding fails the gate 331ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 324ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 319ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows start (19)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 422ms
   ✓ bkit workflows fail (48)
     ✓ aborts a rebase only when one is in progress 350ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 505ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 392ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 408ms
   ✓ bkit workflows close (27)
     ✓ writes one completeness row per close 410ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ handover --push commits the record when a copy entry points outside the checkout 361ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 365ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 858ms
     ✓ --flush with nothing to record commits and pushes nothing 452ms
     ✓ --flush carries the named worktree's logs into the dev commit 827ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1654ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1609ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1481ms
     ✓ closePr titles the PR by the record it carries 1347ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12450ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1941ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2253ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1186ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1365ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1349ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1263ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1220ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1866ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11974ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1266ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1667ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 2092ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1051ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 802ms
     ✓ a close that landed releases the lock 1019ms
     ✓ removes the worktree before it releases the lock 1066ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 1405ms
     ✓ leaves a worktree no workflow created, and its branch, in place 920ms
   ✓ --post on fail / links (4)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 350ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 509ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1009ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1040ms
       ✓ a run closed by workflow-failed keeps no parked copy 1036ms
       ✓ a run closed by workflow-done keeps no parked copy 1039ms
       ✓ a FAILED run gets no row 1043ms
       ✓ a DONE run gets no row 1018ms
     ✓ failed handover from dev removes the record and keeps recorded paths 969ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 377ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ qualifies MCP merged PR facts against newer feature work without gh 305ms
   ✓ bkit prs merge (11)
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 533ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (111 tests) 13339ms
   ✓ best effort comment friction (4)
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 13857ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 947ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 961ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1003ms
     ✓ does not fall back through a malformed later success receipt 566ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 388ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 378ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 409ms
     ✓ a pending attempt whose process is gone is not treated as running 1046ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 806ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ requires proof even when the pushed increment changes no files 363ms
     ✓ ignores malformed receipts 370ms
     ✓ records no proof for a failed gate or lighter gate 396ms
     ✓ requires integration proof when integration is declared 496ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 889ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 721ms
     ✓ counts files committed since --base 300ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 400ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 439ms
     ✓ runs the --fallback gate even when no file changed, as it did before 426ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/repo.test.ts (46 tests) 9337ms
   ✓ bkit repo info (11)
     ✓ takes owner/repo from gh when it answers 441ms
     ✓ counts commits behind origin/dev and the divergence age 369ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 377ms
   ✓ bkit repo info — the per-run session folder (4)
     ✓ writes a random progress id into each new session folder 363ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2227ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1939ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 6065ms
   ✓ bkit roadmap mirror (8)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 688ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 836ms
     ✓ a refused dev push is logged, never fails the close 898ms
     ✓ an unreachable remote is logged, never fails the close 340ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (108 tests) 5625ms
   ✓ bkit issues comment --post (7)
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 2961ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1296ms
     ✓ runGit names ENOBUFS when output passes the limit 368ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 346ms
> [bkit] TRUNCATED HERE — 983 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 400 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (66 tests) 211ms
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (10 tests) 205ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (77 tests) 192ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 81ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (56 tests) 169ms
 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 126ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (17 tests) 104ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 64ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (59 tests) 117ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 872ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (80 tests) 840ms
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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > migrates an old-only map preserving authored text and meaningful anchors
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (53 tests) 1056ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > preserves a new-only map and creates the canonical starter when neither exists
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/commands/comply.test.ts (46 tests) 1317ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > deduplicates identical maps and reconciles compatible unique sections
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps conflicting boundaries and anchor collisions for owner resolution
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Billing" (#billing). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > updates in-tree map links and registers one canonical index row
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > area migration dry run and completed rerun write nothing
[bkit-install] [dry-run] migrate: docs/components.md -> docs/areas.md
[bkit-install] [dry-run] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] area migration refused — docs/components.md: it is a symbolic link.
[bkit-install] area migration refused — docs/components.md: it is not a regular file.
[bkit-install] docs/components.md changed concurrently during migration; rerun to reconcile.
[bkit-install] area migration skipped 1 Markdown file(s) it could not scan (symlink, non-regular or unreadable); check them for links to docs/components.md: docs/linked.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps old-map intro prose that the canonical map lacks
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > does not delete the old map while its intro prose is missing from the canonical map
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rerun after interrupted migration with #components anchor and intro prose converges
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps blob links pinned to non-semver tags
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps non-semver tag citations when run from a linked worktree
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > never leaves the index listing a deleted docs/components.md when another row is unreadable
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > leaves a docs/components.md that is not a responsibility map in place
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 631ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > an indexed docs/components.md that is not a legacy map > keeps its index row and the file when docs/areas.md does not exist
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > an indexed docs/components.md that is not a legacy map > keeps its index row untouched when docs/areas.md is already indexed
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.

 ✓ .bkit/core/engine/install/project-docs.test.ts (61 tests) 744ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 458ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 503ms
(node:62689) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/context-templates.test.ts (92 tests) 411ms
 ✓ .bkit/core/engine/tools/instructions-coverage.test.ts (29 tests) 381ms
   ✓ the repo (7)
     ✓ has no coverage findings 308ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (138 tests) 441ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary 358ms
 ✓ .bkit/core/engine/render/parts.test.ts (11 tests) 581ms
   ✓ shipped hook templates (7)
     ✓ every generated hook parses: node --check for JS, bash -n for shell 453ms
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (15 tests) 291ms
 ✓ .bkit/core/engine/ledgers/journal.test.ts (22 tests) 414ms
 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 293ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (312 tests) 336ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 465ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (30 tests) 454ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 212ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 307ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 118ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 182ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 100ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (307 tests) 145ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-RFiu7K/architecture.md — skipping (expected exactly one start/end)

 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 77ms
stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > drops a retired entry even when the template is otherwise contained
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 73ms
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
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

 ✓ .bkit/core/engine/install/write.test.ts (131 tests) 175ms
 ✓ .bkit/core/engine/render/trackers.test.ts (109 tests) 144ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (23 tests) 78ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (59 tests) 70ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 96ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (57 tests) 134ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (71 tests) 55ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (102 tests) 82ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (52 tests | 3 skipped) 50ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 61ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (30 tests) 34ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 13ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 44ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 24ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 60ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 71ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 50ms
(node:65193) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:65193) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 65ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 107ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 123ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 47ms
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (8 tests) 67ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 29ms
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

 ✓ .bkit/core/engine/render/hosts.test.ts (147 tests) 57ms
 ✓ .bkit/core/engine/shared/settings.test.ts (40 tests) 54ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (8 tests) 33ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (39 tests) 23ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 21ms
 ✓ .bkit/core/engine/render/models.test.ts (37 tests) 23ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (13 tests) 20ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 24ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 22ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 16ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 15ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (12 tests) 15ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 9ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 13ms
 ❯ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests | 1 failed) 84ms
   ✓ the test budget is CI-strict and a fixed multiple locally (7)
     ✓ limitFactor returns 1 under CI 1ms
     ✓ limitFactor returns LOCAL_HANG_FACTOR off CI 0ms
     ✓ tierTimeouts gives the strict bases under CI 0ms
     ✓ tierTimeouts gives 6x the bases locally 0ms
     ✓ localLimit scales a file's own limit locally only 0ms
     ✓ keeps the 5s unit and 30s integration bases 0ms
     ✓ the budget reads no load 0ms
   ✓ the configs read the fixed budget (2)
     ✓ vitest.config.ts spreads unitTimeouts and plans no load 0ms
     ✓ the bats local default matches the integration hang limit 0ms
   ❯ no test file sets a bare limit (2)
     × no test file sets a bare numeric test or hook limit 44ms
     ✓ CONTROL — a bare numeric test limit is caught 0ms
   ✓ no test file sets a limit through a named constant (2)
     ✓ CONTROL — a test limit set through a named numeric constant is caught 0ms
     ✓ no test file sets a numeric test limit through a named constant 34ms
   ✓ the runners re-read the budget per test file (4)
     ✓ vitest.config.ts spreads the unit budget 0ms
     ✓ vitest.setup.ts re-reads it with vi.setConfig 0ms
     ✓ CONTROL — a setup that hard-codes a timeout is caught 0ms
     ✓ CONTROL — a config without the spread is caught 0ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1796389459884.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1796389459885.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1796389459885.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1796389459889.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 11ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-j7vnEX/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GUzhdP/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GUzhdP/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GUzhdP/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GUzhdP/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GUzhdP/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GUzhdP/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GUzhdP/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GUzhdP/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GUzhdP/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GUzhdP/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Sc3Cei/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Sc3Cei/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Sc3Cei/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Sc3Cei/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Sc3Cei/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Sc3Cei/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Sc3Cei/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Sc3Cei/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Sc3Cei/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Sc3Cei/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Sc3Cei/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vwklW1/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vwklW1/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vwklW1/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vwklW1/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vwklW1/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vwklW1/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vwklW1/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vwklW1/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vwklW1/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vwklW1/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vwklW1/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-W77MMA/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-W77MMA/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-W77MMA/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-W77MMA/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-W77MMA/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-W77MMA/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-W77MMA/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-W77MMA/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-W77MMA/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-W77MMA/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-O68jFg/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-O68jFg/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-O68jFg/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-O68jFg/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-O68jFg/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-O68jFg/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-O68jFg/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-O68jFg/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-O68jFg/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-O68jFg/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-O68jFg/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-O68jFg/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-O68jFg/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-O68jFg/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-O68jFg/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-O68jFg/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-O68jFg/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-O68jFg/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-O68jFg/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-O68jFg/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 331ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 96ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 624ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 62ms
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

 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 15ms
stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > is idempotent — a second run finds nothing to migrate
[test] core: .bkit/allowlist.json
[test] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (11 tests) 15ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (5 tests) 9ms
 ✓ .bkit/core/engine/install/local-asks.test.ts (5 tests) 13ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 4ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 5ms
 ✓ .bkit/core/engine/audits/templates/context-github-ci-block.test.ts (4 tests) 2660ms
   ✓ GitHub selected-evidence context blocks (4)
     ✓ fetches pinned attempts without branch discovery and filters unpinned discovery 1129ms
     ✓ emits complete receipts only after all selected job logs succeed 950ms
     ✓ ends pinned diffs at selected commits with ancestral same-workflow baselines 580ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 4ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 8ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 104ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 9ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (11 tests) 40ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (112 tests) 53ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-n5O3y1/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 47ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 1005ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers reads the script's slots output and returns four workers on 10 local cores 481ms
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 514ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 42ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 31ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 38ms
(node:68537) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:68537) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:68537) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:68537) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 29ms
 ❯ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests | 1 failed) 1149ms
   ❯ JSON.parse inside a try statement belongs to shared/json.ts (4)
     × no engine source parses JSON inside its own try 1145ms
     ✓ CONTROL — the owner's own parse is found, so the scan is not vacuous 1ms
     ✓ CONTROL — a parse in the try block, the catch block or a closure inside the try is found 1ms
     ✓ CONTROL — an unguarded parse and a parseJson inside a try are not found 0ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 33ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 34ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 29ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 33ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (23 tests) 37ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (21 tests) 11ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (30 tests) 20ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 17ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 18ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 13ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 15ms
 ✓ .bkit/core/engine/install/modules/claude.test.ts (14 tests) 18ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 189ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 9ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 10ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (23 tests) 11ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 9ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (7 tests) 5ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 4ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 7ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 46ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 5ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 7ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (16 tests) 4ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 13ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 10ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (4 tests) 6ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 426ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 6032ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 444ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 494ms
     ✓ pins provisioning and refuses an unsupported installed CLI without replacing it 482ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 576ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 11ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 3ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 31ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 9ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 3ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (5 tests) 6ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 15ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (4 tests) 4ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 5ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 3ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 5ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 3ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 4ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1415ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 303ms
     ✓ limits execSync and execFileSync the same way 604ms
     ✓ stops a child that ignores SIGTERM at the remaining time 301ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 5ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 3ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 2ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 3ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 2ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 2ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 8111ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 5344ms
     ✓ every fence parses under zsh -n 2738ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/json-parse-owner.test.ts > JSON.parse inside a try statement belongs to shared/json.ts > no engine source parses JSON inside its own try
AssertionError: expected [ …(5) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   ".bkit/core/engine/install/local-asks.ts:211",
+   ".bkit/core/engine/checks/after/host-permissions.ts:91",
+   ".bkit/core/engine/checks/after/host-permissions.ts:94",
+   ".bkit/core/engine/commands/workflow/guard.ts:47",
+   ".bkit/core/engine/commands/workflow/guard.ts:61",
+ ]

 ❯ .bkit/core/engine/audits/repo/json-parse-owner.test.ts:105:24
    103|         }
    104|       }
    105|       expect(findings).toEqual([]);
       |                        ^
    106|     },
    107|   );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts > no test file sets a bare limit > no test file sets a bare numeric test or hook limit
AssertionError: expected [ …(2) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   ".bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts",
+   ".bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts",
+ ]

 ❯ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts:121:23
    119|     );
    120|     const offenders = files.filter((f) => BARE.test(read(f)));
    121|     expect(offenders).toEqual([]);
       |                       ^
    122|   });
    123|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  2 failed | 193 passed (195)
      Tests  2 failed | 9353 passed | 3 skipped (9358)
   Start at  23:01:01
   Duration  210.02s (tests 98%, import 1%, setup 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796389260801-6454-64305f304fb3-kbwJdV/reports/vitest-6678.xml

[bkit:gate:changed] named: node --test --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796389260801-6454-64305f304fb3-kbwJdV/reports/node-6675.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (30.389917ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (29.137583ms)
✔ format skips a changed symlink instead of failing on it (561.345125ms)
✔ format still fails a changed regular file prettier would rewrite (596.157625ms)
✔ passes the limit args to the node --test stage (661.947208ms)
✔ a changed workflow or prompt file runs the text ceiling test (27485.43575ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (0.141291ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (647.117334ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (453.767209ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (59.130791ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (271.609ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (140.383083ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (139.040334ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (111.480291ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (163.535625ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (142.122709ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (137.017125ms)
ℹ tests 17
ℹ suites 0
ℹ pass 17
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 30004.030375

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796389260801-6454-64305f304fb3-kbwJdV/reports/bats-Idz6Gs tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..46
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 454 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 232 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 236 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 227 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 230 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 229 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 92 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 242 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 205 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 224 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 224 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 233 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 248 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 243 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 895 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 539 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 259 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 235 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 230 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 253 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 233 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 227 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 264 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 298 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 16 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 17 ms
ok 27 stub: the response selector is cleared before running its body # in 16 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 19 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 22 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 18 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 15 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 20 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 14 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 33 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 50 ms
ok 36 refresh builds the register from the staged files, not HEAD or unstaged edits # in 548 ms
ok 37 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 366 ms
ok 38 refresh drops a file deleted in the index from the build # in 345 ms
ok 39 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 374 ms
ok 40 a run replaces the text between the markers and leaves the text outside them unchanged # in 95 ms
ok 41 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 65 ms
ok 42 an absent doc is built from the starter # in 49 ms
ok 43 a doc with one marker stops the run and is not written # in 49 ms
ok 44 a doc with the markers out of order stops the run and is not written # in 50 ms
ok 45 a hand-written doc without markers stops the run and is not written # in 47 ms
ok 46 a marker named inside a sentence is not taken for a marker line # in 49 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/templates/settings-ask-rules.test.ts .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts .bkit/core/engine/checks/after/host-permissions.test.ts .bkit/core/engine/checks/after/host-permissions.ts .bkit/core/engine/checks/after/index.test.ts .bkit/core/engine/checks/after/index.ts .bkit/core/engine/checks/before/index.ts .bkit/core/engine/checks/before/repo.test.ts .bkit/core/engine/checks/before/repo.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts .bkit/core/engine/commands/install/upgrade.ts .bkit/core/engine/commands/registry.ts .bkit/core/engine/commands/workflow/context.ts .bkit/core/engine/commands/workflow/guard.integration.test.ts .bkit/core/engine/commands/workflow/guard.test.ts .bkit/core/engine/commands/workflow/guard.ts .bkit/core/engine/install/cloud-env.integration.test.ts .bkit/core/engine/install/local-asks.test.ts .bkit/core/engine/install/local-asks.ts .bkit/core/engine/install/modules/claude.integration.test.ts .bkit/core/engine/install/modules/index.integration.test.ts .bkit/core/engine/install/modules/opencode.integration.test.ts .bkit/core/engine/install/modules/opencode.ts .bkit/core/engine/install/shell-permissions.test.ts .bkit/core/engine/install/shell-permissions.ts .bkit/core/engine/install/write.test.ts  … [bkit] line shortened, 338 bytes dropped

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utility-update-decisions.md .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md .agents/plugins/bkit/agents/bkit-utility-update-documentation.md .agents/plugins/bkit/agents/bkit-utility-update-failures.md .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md .agents/plugins/bkit/agents/bkit-utility-update-tracker.md .agents/plugins/bkit/hooks/bkit-gateguard.cjs .agents/plugins/bkit/hooks/bkit-guardrails.cjs .agents/ … [bkit] line shortened, 12268 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck
tmp/v63/1143-sync-preview                |  WARN  The field "pnpm.overrides" was found in /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/tmp/v63/1143-sync-preview/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v63/1143-sync-preview                |  WARN  The field "pnpm.patchedDependencies" was found in /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/tmp/v63/1143-sync-preview/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> tsc --noEmit && pnpm bkit:typecheck:tests

tmp/v63/1143-sync-preview                |  WARN  The field "pnpm.overrides" was found in /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/tmp/v63/1143-sync-preview/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v63/1143-sync-preview                |  WARN  The field "pnpm.patchedDependencies" was found in /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/tmp/v63/1143-sync-preview/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> tsc -p tsconfig.test.json


[bkit:gate:changed] failed: unit
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] 3 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 1712 of 3517 lines (144 KB of 315 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
