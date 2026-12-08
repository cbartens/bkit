
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1019-git-rules-shell
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/context.md .agents/docs.md .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md .agents/plugins/bkit/agents/bkit-utility-update-dec … [bkit] line shortened, 25279 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1019-git-rules-shell

 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 28036ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 539ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 640ms
     ✓ says so when the adopted worktree has no hooks directory 320ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 318ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ debug in place on dev from a linked worktree records its own checkout 326ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 302ms
     ✓ a new run of the same FID rewrites startSha 484ms
     ✓ a resume of the same FID reuses the record 459ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 679ms
       ✓ drops a commit id that is not on the branch 560ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 557ms
       ✓ writes an empty commit list when the run has no run-commits row 575ms
       ✓ ignores a row from before the open run started 695ms
       ✓ restores the commits from the row on origin/dev when the handover landed 775ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 742ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 667ms
       ✓ ignores the row on origin/dev when the run there is closed 742ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 629ms
         ✓ wins over the row on origin/dev, which is then not needed 754ms
         ✓ wins over the row in the checkout's own log while the run is open 647ms
         ✓ still drops a commit id that is not on the branch 650ms
         ✓ is ignored and removed when the checkout's log shows the run closed 610ms
         ✓ is ignored when it was parked for another workflow 651ms
         ✓ is removed once the record is rebuilt 615ms
         ✓ is removed when the live record already stands for the open run 541ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 302ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 378ms
     ✓ a stale record without a lock is replaced 390ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ refuses inherited unpublished dev commits in every ship mode 1062ms
   ✓ bkit worktrees remove (20)
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 382ms
       ✓ preserves staged-only mode during landed cleanup 309ms
       ✓ preserves staged-only type during landed cleanup 322ms
       ✓ removes landed staged content when both index and working contents are on dev 341ms
       ✓ deletes the proved local and remote branch at their landed tips 401ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1415ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 477ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 528ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (243 tests) 38360ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 892ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 398ms
     ✓ a failed commit leaves no row staged in the index 418ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 428ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 456ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 378ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (51)
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 335ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 308ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 374ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 310ms
   ✓ bkit steps finish — a build code step makes the generated output current first (26)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1017ms
     ✓ the gaps-remediate and holistic steps build the output too 1273ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 466ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 493ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1171ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 459ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 629ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 740ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 627ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 600ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 457ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 549ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 589ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1032ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 311ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 318ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 371ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 317ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 309ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 566ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (103 tests) 18220ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 982ms
     ✓ names each net-new and worsened finding in the log and the JSON 513ms
     ✓ treats a net score at or below 0.001 as float noise 415ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 507ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 460ms
   ✓ bkit ci slop — real slop-scan (4)
     ✓ a genuinely new finding fails the gate 354ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 337ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 341ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 350ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 875ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 401ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 46988ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 738ms
   ✓ preserves the requested event for selected-workflow verification 542ms
   ✓ requires selected other-workflow success at the exact pushed head 1152ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1089ms
     ✓ saves the failed job count without the capstone job 373ms
     ✓ a CI selection keeps the failed job names, capstone left out 707ms
     ✓ filters branch and PR discovery by configured workflow and exact head 377ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 695ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 746ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 567ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 616ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 412ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 643ms
     ✓ checks the named repository base and fails closed on missing evidence 354ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 322ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 353ms
     ✓ rejects MCP capstone jobs belonging to another run 511ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 413ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 442ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1043ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 346ms
     ✓ a failed re-trigger push names the cause in the log 565ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 533ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 652ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 341ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 350ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 324ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 407ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 412ms
     ✓ CLI: verdict JSON, body scan, exit codes 332ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 522ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 595ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 626ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 685ms
     ✓ re-trigger on dev only uses the record of its own FID 428ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 464ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 385ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1147ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 962ms
   ✓ bkit runs context (21)
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 500ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 644ms
     ✓ debug: a failure test run is a failed run 503ms
     ✓ debug: a timed_out test run is a failed run 490ms
     ✓ debug: a startup_failure test run is a failed run 680ms
     ✓ debug: a test run still in progress or cancelled is not returned 636ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 494ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 605ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1271ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 456ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 412ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 420ms
     ✓ --file and --step go together 328ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1655ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 324ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 372ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 437ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 394ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 489ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 405ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 383ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 418ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 399ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (256 tests) 47658ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 806ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 390ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 567ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 304ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ clears a previous attempt's reports before the gate runs 392ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 652ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 467ms
     ✓ numbers runs within the workflow's active run and per step 473ms
     ✓ a FAIL test-run row records each failing case as file and name 471ms
     ✓ a PASS test-run row records no failed tests 389ms
   ✓ bkit tests run --changed-since (20)
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 596ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 426ms
     ✓ --since-pass-of skips failing runs and steps it does not name 556ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 432ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 339ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 339ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 349ms
     ✓ a failed importer search runs the whole check 349ms
     ✓ --changed-since=feature-base starts at the feature's start commit 378ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 330ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ uncommitted code blocks the receipt until it is committed 400ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 301ms
     ✓ only the required push gate records a receipt 354ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 403ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 319ms
     ✓ a file that fails to load is a red of kind red-not-loaded 366ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 381ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 458ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 336ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 622ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 394ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 414ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 737ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 555ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 492ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 489ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 762ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 580ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 668ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 361ms
       ✓ a resumed tests red skips a taken-over entry 702ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 680ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 694ms
     ✓ green: a passed-accepted test is already landed, not a gap 413ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 441ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 563ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 550ms
       ✓ green leaves a changed test the plan no longer names out of changed 741ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 713ms
       ✓ green lists a changed test when test-first is not enforced 317ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 509ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 462ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 621ms
     ✓ green: --group audits only that group's tasks 383ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 464ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 815ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 453ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 910ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 456ms
     ✓ green: lists each gap kind, with the runner output 458ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 717ms
   ✓ lockBaselines across build restarts (1)
     ✓ lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts 797ms
   ✓ changedTests approval matching and ordering (3)
     ✓ changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles 1537ms
     ✓ changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item 1214ms
     ✓ a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision 690ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (154 tests) 21947ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 343ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 499ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 346ms
     ✓ --path records its commit on the run's record, like every other commit mode 317ms
     ✓ a recorded ledger commits only the rows the run appended 477ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 607ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 471ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 407ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 361ms
     ✓ under --mode=commit counts the squashed paths as something to commit 370ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 2008ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 356ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 303ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (107 tests) 25453ms
   ✓ best effort comment friction (4)
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 1171ms
   ✓ bounded nonfatal publication (10)
     ✓ reserves new comment opportunity within total delivery budget 517ms
   ✓ progress inspection (11)
     ✓ edits by verified comment id through each existing transport 624ms
     ✓ seals unavailable or unstable representation evidence 398ms
     ✓ uses accepted final preflight eligibility without provider atomicity 354ms
     ✓ rejects marker preserving external edits 328ms
     ✓ preserves generated first line and extracts versioned h6 section markers 405ms
     ✓ returns owned comment identity and stable representation evidence 523ms
     ✓ selects newest created comment across complete pages 504ms
   ✓ github client (8)
     ✓ posts the body as JSON on stdin and returns the comment URL 521ms
     ✓ hands gh BKIT_GH_TOKEN as GH_TOKEN when it is set 415ms
     ✓ gh exit 1 (gh: Not Found (HTTP 404)) -> not-found 367ms
     ✓ gh exit 1 (gh: Bad credentials (HTTP 401)) -> auth 400ms
     ✓ gh exit 1 (error connecting to api.github.com) -> network 679ms
     ✓ gh exit 4 (To get started with GitHub CLI, please run:  gh auth login) -> auth 400ms
     ✓ fetches the issue and its comments as GitHub returns them 416ms
     ✓ github fetch marks a closed issue terminal and an open one not 593ms
   ✓ postCommentOnce (11)
     ✓ reuses original section time without changing duplicate identity 572ms
     ✓ caches exact engine source with available progress identity 457ms
     ✓ keeps original body identity separate from time and changed output 569ms
     ✓ reuses matching invocation state without adopting foreign ownership 827ms
     ✓ invalidates missing corrupt and unsupported progress cache 1031ms
     ✓ contains cache read and write failures as standalone degradation 932ms
     ✓ uses legacy receipts and contains receipt failures 538ms
     ✓ records an engine-action row and skips the same key + body on a re-run 539ms
     ✓ a recent identical comment counts as done (the final close comment) 587ms
     ✓ a failed post reports done false with the reason and never leaks a token 789ms
   ✓ label writes (4)
     ✓ github: reads names; POSTs the added labels as JSON, DELETEs each removed one 488ms
   ✓ board move (Projects v2) (3)
     ✓ looks up issue, board and Status option, adds the item, sets the option 485ms
     ✓ a board the token cannot see is scope 389ms
     ✓ an HTTP 403 from gh is scope 351ms
   ✓ blockers (4)
     ✓ github: the blocked-by block in the body, each issue's state 422ms
     ✓ github: no block, no blockers and no further reads 375ms
   ✓ postCommentOnce: re-runs compare the marker hash, never the rewritten text (5)
     ✓ github: a recent comment carrying the same marker hash is done 338ms
     ✓ a different marker hash posts 389ms
     ✓ a status.jsonl write that fails after the post is done with a warning, never done false 569ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (120 tests) 9907ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 425ms
     ✓ keeps each context's own section banner and drops every other context's 1072ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 306ms
   ✓ bkit context diff (10)
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 373ms
     ✓ --reset-log empties the step's clamp log before the record lands 530ms
   ✓ featureBase (#960) (7)
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 469ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 479ms
     ✓ context diff without --base leaves out an unpushed local dev commit 325ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (146 tests) 8330ms
   ✓ bkit decisions counts (38)
     ✓ Try again is offered for every base verdict 465ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (111 tests) 2112ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (73 tests) 69ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (71 tests) 99ms
 ✓ .bkit/core/engine/commands/launch.test.ts (45 tests) 45ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (21 tests) 103ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 161787ms
   ✓ branches rebase: behaviour (32)
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 581ms
     ✓ produces byte-identical output to merge=union 419ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 336ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 733ms
     ✓ refuses a lockfile whose regenerate command fails 415ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 335ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 308ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 361ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 345ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 442ms
     ✓ resolves a conflict in each of two replayed commits across rounds 322ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 367ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 314ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 314ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 376ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ runs (0) with the landed path count once dev moved 318ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 335ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 668ms
     ✓ runs exactly one git push 602ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 446ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 706ms
     ✓ --require-ci pushes as-is when dev has not moved 304ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 549ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 764ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 663ms
     ✓ --mode=abort pushes when the branch has no open PR 617ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 384ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 756ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 422ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 431ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2008ms
     ✓ skip-ci HEAD on the replay is refused 334ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 748ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1649ms
     ✓ a level local dev is a plain push, recording nothing extra 302ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 565ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 382ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 345ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 329ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 317ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 398ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 419ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 430ms
   ✓ branches scan-diff (41)
     ✓ --marker finds an added line carrying the marker outside docs/plans 302ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 319ms
     ✓ scan-diff finds an added skip 334ms
     ✓ scan-diff ignores a skip predating the base 363ms
     ✓ scan-diff ignores a removed comment in a test file 394ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 770ms
     ✓ a title that already carries the marker is left alone 509ms
     ✓ with no open PR: pushes the marker commit and edits no title 599ms
     ✓ a re-run is deduped: no second marker commit 729ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1037ms
     ✓ --title-set skips gh entirely 331ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 763ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1310ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 794ms
   ✓ branches sync feature reconciliation (10)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1571ms
     ✓ continues only the explicitly recorded target through the public merge command 1064ms
     ✓ fetches the unseen feature head before classifying the base 587ms
     ✓ fast forwards the feature before either base path is chosen 1188ms
     ✓ merges divergent feature tips without rebasing either side 736ms
     ✓ continues the feature merge before starting a dev merge 1208ms
     ✓ publishes local code with a CI running head before bookkeeping 1460ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 1953ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1394ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1061ms
   ✓ branches sync (28)
     ✓ Path A when origin/dev is an ancestor of HEAD 332ms
     ✓ Path B once dev moved; --head checks a given commit 568ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 517ms
     ✓ --merge-docs merges dev when docs/ is behind 582ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 590ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 834ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 681ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 701ms
     ✓ --merge-docs skips an empty bkit:generate script 607ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 516ms
     ✓ --merge-docs never merges on dev itself 482ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 709ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 758ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 640ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 597ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 312ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 765ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 833ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 876ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 830ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 711ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1230ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 940ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1095ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 714ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 518ms
     ✓ exits 10 when the fetch fails 432ms
     ✓ refuses --merge-docs with --head, and an unknown --head 356ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 746ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 875ms
     ✓ a failed install stops ship (16) 892ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 875ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 686ms
     ✓ exits 10 when the fetch fails 559ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 374ms
     ✓ preserves unlanded file type changes in the shared landed comparison 368ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 809ms
     ✓ names only the file whose branch version never reached dev 880ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 816ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 987ms
     ✓ a path under a directory named : that dev never touched is not reported landed 412ms
   ✓ branches land (28)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 377ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1866ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1870ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1807ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2001ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 4139ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 5112ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 737ms
     ✓ local: names unpushed dev as the cause when the branch carries it 878ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 945ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2570ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2922ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 2004ms
     ✓ uses tree entry equivalence for design and plan land cleanup 10034ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2250ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1750ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1659ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1056ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2557ms
     ✓ land removes the worktree when only the copied .env is untracked 2088ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 421ms
     ✓ reports undeclared and runs nothing with an empty script 489ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 504ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 590ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 391ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 5158ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1336ms
     ✓ runGit names ENOBUFS when output passes the limit 1019ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 915ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 913ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1057ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 993ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 769ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1150ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 880ms
     ✓ runs the full gate for replayed debug code 1351ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1168ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 940ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 954ms
     ✓ a push that fails without a server answer is returned once, never retried 865ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1253ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1053ms
     ✓ lands from a clone whose fetch refspec omits dev 1058ms
     ✓ build throwing stops the landing and removes the throwaway checkout 392ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows start (19)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 400ms
   ✓ bkit workflows fail (47)
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 319ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 323ms
   ✓ bkit workflows close (27)
     ✓ context peaks (4)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows handover (61)
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 323ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 722ms
     ✓ --flush with nothing to record commits and pushes nothing 358ms
     ✓ --flush carries the named worktree's logs into the dev commit 725ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1106ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1622ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1309ms
     ✓ closePr titles the PR by the record it carries 1282ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12690ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2240ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2718ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1098ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1295ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1458ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1734ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1165ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2132ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12239ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1433ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1486ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 3467ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1779ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1322ms
     ✓ a close that landed releases the lock 1886ms
     ✓ removes the worktree before it releases the lock 1950ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 2196ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1467ms
   ✓ --post on fail / links (4)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 517ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 306ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1579ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1453ms
       ✓ a run closed by workflow-failed keeps no parked copy 1559ms
       ✓ a run closed by workflow-done keeps no parked copy 1514ms
       ✓ a FAILED run gets no row 1835ms
       ✓ a DONE run gets no row 1370ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1313ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 445ms
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 775ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 551ms
     ✓ follows summary cursors even when the first page is shorter than the limit 605ms
     ✓ reports excluded intervals as unread even when pagination finishes 700ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 412ms
     ✓ reports an unread remainder at the page cap 535ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 391ms
     ✓ rejects missing summaries instead of treating them as empty results 363ms
     ✓ reports a failed first page as unavailable 353ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 675ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 370ms
     ✓ follows summary cursors even when the first page is shorter than the limit 516ms
     ✓ reports excluded intervals as unread even when pagination finishes 417ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 411ms
     ✓ reports an unread remainder at the page cap 359ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 383ms
     ✓ rejects missing summaries instead of treating them as empty results 375ms
     ✓ reports a failed first page as unavailable 505ms
     ✓ pins provisioning and refuses an unsupported installed CLI without replacing it 323ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (108 tests) 6821ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ never touches the main checkout and never pushes its local dev commits 1179ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1081ms
     ✓ a refused dev push is logged, never fails the close 1254ms
     ✓ an unreachable remote is logged, never fails the close 421ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (211 tests) 12606ms
   ✓ bkit fids parse --prompt-file (68)
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 975ms
     ✓ counts files committed since --base 454ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 654ms
     ✓ runs nothing and exits 0 when no file changed 336ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 346ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ prMarker writes a FID-only marker with github wired and no issue 377ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 392ms
     ✓ retries a failed create once, and exits 5 when it fails twice 492ms
     ✓ exits 5 when the open-PR probe errors 713ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 367ms
     ✓ prs open still opens against any other base 343ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ --number reads one PR, mergeable included 412ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 324ms
     ✓ exits 4 when gh errors and 80 when it needs auth 419ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 332ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ drops the force-build marker from the title subject 367ms
     ✓ runs no merge when the PR is already MERGED 380ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 402ms
     ✓ prs merge refuses when the PR base is unknown 445ms
     ✓ prs merge reads the base from the one pr view it already makes 311ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ exits 80 without updating when gh cannot read dev's required checks 492ms
   ✓ bkit prs checks (7)
     ✓ is not green when a check failed, naming it (exit 1) 380ms
     ✓ is not green on an empty rollup (total 0) 303ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 673ms
   ✓ bkit prs verbose-ci (4)
     ✓ is a no-op when the title already says so 406ms
> [bkit] TRUNCATED HERE — 745 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 398 lines omitted. Dropped content was NOT read.
     ✓ counts commits behind origin/dev and the divergence age 490ms
     ✓ origin/dev unknown -> behindDev null, never a false '0 behind' (fix) 325ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 592ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 344ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ prints the upgrade advisory when the pin is older than the newest release 426ms
     ✓ stays quiet when the pin is current or ahead (the bkit repo's own dev) 449ms
     ✓ an unknown newest release (remembered registry failure) is null, never an error 397ms
     ✓ an unpinned repo reports nulls and asks no registry 338ms
stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > upgrades a file with no consumer drift (update action)
> [bkit] TRUNCATED HERE — 49 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 24339ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 1947ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1653ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1668ms
     ✓ does not fall back through a malformed later success receipt 1069ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 546ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 574ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 670ms
     ✓ a gate that has not finished leaves no failed receipt 464ms
     ✓ the restore step leaves another worktree's .failed file alone 454ms
     ✓ a pending attempt whose process is gone is not treated as running 1574ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1565ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 558ms
     ✓ does not record a committed tree 497ms
     ✓ records no proof for a failed gate or lighter gate 1008ms
     ✓ requires integration proof when integration is declared 962ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1628ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ keeps whole-branch docs-only classification and rejects mixed argument modes 350ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 158ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 146ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 212ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (28 tests) 604ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

 ✓ .bkit/core/engine/checks/before/index.test.ts (16 tests) 170ms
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (10 tests) 403ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 1240ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 145ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 53ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (306 tests) 287ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 69ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 66ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 133ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 21ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (59 tests) 175ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 60ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 55ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (27 tests) 51ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 48ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 100ms
 ✓ .bkit/core/engine/tools/instructions-coverage.test.ts (29 tests) 761ms
   ✓ the repo (7)
     ✓ has no coverage findings 626ms
 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 373ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 250ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 484ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower applies the merge rule to a rebase that carries a raise above ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (66 tests) 353ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (353 tests) 470ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 93ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/install/cloud-env.test.ts (102 tests) 118ms
 ✓ .bkit/core/engine/ledgers/journal.test.ts (19 tests) 365ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 5130ms
   ✓ bkit setup protect-main — apply (5)
     ✓ PUTs the policy requiring the default capstone check 473ms
     ✓ reads bkit.testing.ciCapstone and bkit.testing.ciWorkflow from package.json 373ms
     ✓ resolves config from the repo root when run from a subdirectory 349ms
     ✓ exits 6 when the PUT fails 366ms
   ✓ bkit setup protect-main — dry run (2)
     ✓ checks everything and reports the payload without writing 411ms
   ✓ bkit setup protect-main — pre-flight (6)
     ✓ exits 4 when the CI workflow file is missing, before any write 340ms
     ✓ exits 5 when no CI job carries the capstone name — a check nobody reports wedges every PR 396ms
     ✓ asks a human to log in when gh is not authenticated 405ms
     ✓ exits 3 when gh repo view names no repository 378ms
   ✓ bkit setup protect-main --print (4)
     ✓ returns the current rule and skips the pre-flight 392ms
     ✓ reports an unprotected main (GitHub's 404) as protected: false 368ms
     ✓ exits 6 on any other api failure instead of calling main unprotected 370ms
     ✓ exits 6 when the api answer is not JSON 376ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (12 tests) 279ms
 ✓ .bkit/core/engine/render/trackers.test.ts (107 tests) 210ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (49 tests | 3 skipped) 85ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 122ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower carries an owner raise on one side through a merge with a lowered other side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (57 tests) 198ms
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

 ✓ .bkit/core/engine/render/hosts.test.ts (147 tests) 143ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 98ms
(node:81579) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (40 tests) 86ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (8 tests) 49ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (23 tests) 49ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (113 tests) 723ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary 612ms
 ✓ .bkit/core/engine/render/models.test.ts (37 tests) 46ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-jt6AuT/architecture.md — skipping (expected exactly one start/end)

 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 47ms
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

 ✓ .bkit/core/engine/install/write.test.ts (125 tests) 214ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (12 tests) 36ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1796134410266.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1796134410269.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1796134410271.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1796134410278.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 74ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/commands/analysis.test.ts (35 tests) 42ms
 ✓ .bkit/core/engine/commands/workflow/runtime.test.ts (50 tests) 9436ms
   ✓ bkit runtime detect — the table (17)
     ✓ local (no primitives) -> LOCAL, worktrees and dev pushes 447ms
     ✓ GITHUB_ACTIONS=true -> GITHUB_ACTION, fully capable 581ms
     ✓ CI=true -> GITHUB_ACTION 365ms
     ✓ CLAUDE_CODE_REMOTE=true -> CLOUD_CLAUDE, neither capability 359ms
     ✓ explicit falsy primitives (GITHUB_ACTIONS=false, CI=false) mean absence -> LOCAL 365ms
     ✓ a primitive neither truthy nor falsy (CI=banana) -> UNKNOWN, least-capable, loud 423ms
     ✓ the .bkit/.runtime-cursor marker -> CLOUD_CURSOR with GITHUB_ACTION-equivalent capability 389ms
     ✓ the marker is read from the main checkout even when run inside a linked worktree 408ms
     ✓ BKIT_RUNTIME overrides every primitive; an invalid value falls to UNKNOWN, loudly 314ms
     ✓ LOCAL -> runtimeHeadless=false 367ms
     ✓ CLOUD_CLAUDE -> runtimeHeadless=false 373ms
     ✓ GITHUB_ACTION -> runtimeHeadless=true 370ms
     ✓ CLOUD_CURSOR -> runtimeHeadless=false 373ms
     ✓ UNKNOWN -> runtimeHeadless=false 373ms
   ✓ bkit runtime row (6)
     ✓ builds the runtime-resolved row; runtimeGithubCli round-trips through it 551ms
 ✓ .bkit/core/engine/shared/settings.test.ts (39 tests) 96ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 47ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 37ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 58ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 26ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 33ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 34ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SWdYJy/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tEOyNu/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tEOyNu/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tEOyNu/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tEOyNu/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tEOyNu/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tEOyNu/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tEOyNu/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tEOyNu/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tEOyNu/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tEOyNu/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2gegMe/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2gegMe/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2gegMe/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2gegMe/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2gegMe/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2gegMe/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2gegMe/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2gegMe/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2gegMe/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2gegMe/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-2gegMe/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-25iNra/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-25iNra/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-25iNra/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-25iNra/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-25iNra/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-25iNra/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-25iNra/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-25iNra/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-25iNra/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-25iNra/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-25iNra/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YgU0YY/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YgU0YY/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YgU0YY/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YgU0YY/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YgU0YY/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YgU0YY/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YgU0YY/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YgU0YY/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YgU0YY/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YgU0YY/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jCyn7K/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jCyn7K/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jCyn7K/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jCyn7K/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jCyn7K/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jCyn7K/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jCyn7K/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jCyn7K/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jCyn7K/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jCyn7K/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jCyn7K/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jCyn7K/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jCyn7K/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jCyn7K/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jCyn7K/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jCyn7K/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jCyn7K/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jCyn7K/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jCyn7K/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jCyn7K/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 531ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 27ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (30 tests) 38ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 974ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 114ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (23 tests) 18ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (11 tests) 29ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (15 tests) 20ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 22ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 90ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 23ms
(node:88511) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:88511) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:88511) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:88511) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 57ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (11 tests) 103ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (12 tests) 31ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 185ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 13ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (7 tests) 9ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 7ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 66ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 45ms
 ✓ .bkit/core/engine/audits/templates/context-github-ci-block.test.ts (4 tests) 4203ms
   ✓ GitHub selected-evidence context blocks (4)
     ✓ fetches pinned attempts without branch discovery and filters unpinned discovery 1551ms
     ✓ emits complete receipts only after all selected job logs succeed 1700ms
     ✓ ends pinned diffs at selected commits with ancestral same-workflow baselines 948ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 21ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 46ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower settles a revert of a raise at ours' ceiling less the lowering theirs carries
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 27ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 318ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 228ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 19ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 10ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (12 tests) 512ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick of a raise that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 2210ms
   ✓ stepBase (7)
     ✓ returns the commit that holds the last step-done row 455ms
     ✓ with a step name returns the commit of the row before that step's latest row 328ms
     ✓ falls back to the run start commit, and null with no run 313ms
     ✓ with no file on a feat/{FID} branch, picks that FID's run when another run is in progress 323ms
     ✓ with no file on a branch that is not feat/{FID}, picks the run this branch started when another run is in progress 327ms
 ✓ .bkit/core/engine/install/modules/claude.test.ts (14 tests) 29ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (10 tests) 1064ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers reads the script's slots output and returns four workers on 10 local cores 460ms
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 594ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick -n run while a rebase is paused
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 664ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 28ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 23ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (9 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 7ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses git am -3 of a raise patch that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 14ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 2276ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 2268ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (11 tests) 16ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (16 tests) 10ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 21ms
 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (45 tests) 25212ms
   ✓ bkit-text-ceiling lower and raise (7)
     ✓ raise from a non-interactive caller refuses and leaves the record unchanged 322ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 447ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 332ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 328ms
     ✓ lower refuses a folder whose every prompt file is unstaged and names the folder 312ms
     ✓ lower names every counted file whose staged change is not yet committed 342ms
     ✓ lower prints no not-yet-committed note when the index equals HEAD for the counted files 318ms
     ✓ lower prints no not-counted note when a line-ending rule makes disk differ from the index byte for byte 332ms
     ✓ lower counts this root's index when the caller's GIT_DIR names another repo 428ms
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 393ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 467ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1045ms
     ✓ lower settles a rebase conflict between two lowering branches to a record check passes 958ms
     ✓ lower applies the merge rule to a rebase that carries a raise above ours' ceiling 1068ms
     ✓ lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total 1071ms
     ✓ lower keeps the reason of ours when both sides hold the same ceiling 872ms
     ✓ a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages 1029ms
     ✓ lower carries an owner raise on one side through a merge with a lowered other side 1215ms
     ✓ lower refuses a merged total above what both sides allow and leaves the conflicted record unchanged 1017ms
     ✓ lower refuses when both sides raised and the merged total is above the higher side 998ms
     ✓ lower refuses while a text file is still unmerged 1144ms
     ✓ check and raise on a record in a merge conflict name the lower command 859ms
   ✓ bkit-text-ceiling on a record conflict that is not a merge or a rebase (8)
     ✓ lower refuses a revert conflict whose merge-rule allowance is above ours' ceiling 1184ms
     ✓ lower refuses a replay that leaves no state file above the ours-only allowance 1079ms
     ✓ lower settles a revert of a raise at ours' ceiling less the lowering theirs carries 1101ms
     ✓ lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling 872ms
     ✓ lower refuses a cherry-pick of a raise that already landed 822ms
     ✓ lower refuses a revert run while a rebase is paused 944ms
     ✓ lower refuses a cherry-pick -n run while a rebase is paused 1034ms
     ✓ lower refuses git am -3 of a raise patch that already landed 1069ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 16ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (4 tests) 6ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 23ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 25ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 775ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 6ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 58ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 14ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 5ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 54ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1432ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 306ms
     ✓ limits execSync and execFileSync the same way 608ms
     ✓ stops a child that ignores SIGTERM at the remaining time 304ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 742ms
   ✓ featureBase and defaultRange (3)
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 324ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 6ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 23ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 6ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (5 tests) 13ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 4ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 5ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 9ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 4ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 10898ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 7709ms
     ✓ every fence parses under zsh -n 3149ms

 Test Files  185 passed (185)
      Tests  9074 passed | 3 skipped (9077)
   Start at  00:09:21
   Duration  266.25s (tests 97%, import 1%, transform 1%, setup 1%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1019-git-rules-shell/build-group-gate-3-3.log.reports/vitest-84949.xml

[bkit:gate:changed] named: node --test --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1019-git-rules-shell/build-group-gate-3-3.log.reports/node-84946.xml .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-test-awake.test.mjs scripts/gate/bkit-gate-changed.test.mjs scripts/harvest/bkit-harvest.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
  ok   collects every event-keyed site with its job and step
  ok   collects the workflow-level concurrency block and steps whose first key is not name/uses
  ok   an unregistered site is reported missing
  ok   a registry row that no longer exists is stale
  ok   a row with an unknown decision or no reason is flagged
  ok   a registered, live, reasoned site is clean

6 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs (71.72ms)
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (74.466917ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (685.077792ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (573.582542ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (479.516416ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (571.618209ms)
    ✔ direct cancellation waits for SIGTERM cleanup (159.820375ms)
    ✔ shell cancellation waits for SIGTERM cleanup (231.484917ms)
    ✔ direct cancellation waits for SIGINT cleanup (149.695167ms)
    ✔ shell cancellation waits for SIGINT cleanup (237.851666ms)
    ✔ direct cancellation waits for SIGHUP cleanup (159.805916ms)
    ✔ shell cancellation waits for SIGHUP cleanup (232.487083ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (332.503375ms)
    ✔ direct cancellation preserves a nested machine-lock owner (914.558375ms)
    ✔ shell cancellation preserves a nested machine-lock owner (977.840042ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1174.036958ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (137.303417ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (885.546167ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (245.435916ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (223.85425ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (106.60675ms)
  ✔ live-process (8481.107792ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (4040.902709ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (9847.181541ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (467.655167ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (932.348417ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3682.287833ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (419.039791ms)
    ✔ preserves arguments, output and nonzero exit status (59.499417ms)
    ✔ runs an entire shell chain and retains its failure (37.666291ms)
    ✔ reports a missing command as 127 (36.960792ms)
    ✔ requires a command (31.276333ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1194.9295ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (168.67175ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (88.480167ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1267.331125ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1205.385292ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (32.40275ms)
    ✔ --hold-s and --grace-s need whole numbers (129.6495ms)
    ✔ holds a real macOS assertion only while the command runs (92.049625ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (2963.372208ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4052.049875ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3549.290875ms)
  ✔ worker-pool (18141.802333ms)
  ✔ ships a command-scoped sleep prevention wrapper (57.507917ms)
✔ bkit-test-awake (18144.424625ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (79.536458ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (676.999292ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (581.705917ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (481.982625ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (571.999917ms)
    ✔ direct cancellation waits for SIGTERM cleanup (162.235916ms)
    ✔ shell cancellation waits for SIGTERM cleanup (229.106334ms)
    ✔ direct cancellation waits for SIGINT cleanup (148.782291ms)
    ✔ shell cancellation waits for SIGINT cleanup (240.313542ms)
    ✔ direct cancellation waits for SIGHUP cleanup (153.446209ms)
    ✔ shell cancellation waits for SIGHUP cleanup (237.415584ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (333.484875ms)
    ✔ direct cancellation preserves a nested machine-lock owner (939.091542ms)
    ✔ shell cancellation preserves a nested machine-lock owner (952.504542ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1156.801625ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (139.997416ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (851.976875ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (275.689792ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (214.283917ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (108.676167ms)
  ✔ live-process (8458.6795ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (4072.4985ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (9842.367917ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (699.57825ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (956.246625ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3780.796292ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (454.124ms)
    ✔ preserves arguments, output and nonzero exit status (74.899416ms)
    ✔ runs an entire shell chain and retains its failure (43.099291ms)
    ✔ reports a missing command as 127 (44.820292ms)
    ✔ requires a command (36.496458ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1203.513417ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (172.535334ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (85.167458ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1264.883958ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1198.934125ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (31.814334ms)
    ✔ --hold-s and --grace-s need whole numbers (144.29725ms)
    ✔ holds a real macOS assertion only while the command runs (94.863084ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (2971.929125ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4037.791833ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3590.409375ms)
  ✔ worker-pool (18364.974666ms)
  ✔ ships a command-scoped sleep prevention wrapper (60.490625ms)
✔ bkit-test-awake (18367.51825ms)
✔ format skips a changed symlink instead of failing on it (1737.257417ms)
✔ format still fails a changed regular file prettier would rewrite (1019.690834ms)
✔ passes the limit args to the node --test stage (1130.1105ms)
✔ a changed workflow or prompt file runs the text ceiling test (34935.05625ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (0.368375ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1071.677292ms)
bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (0.916666ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (1.448042ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (0.931459ms)
  ✔ modelFamily gives one name per model across hosts (0.525833ms)
  ✔ versionAt is null before the first recorded version (0.202542ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (22.580375ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (265.752709ms)
  ✔ a second scan appends nothing when the chats are unchanged (3.937792ms)
  ✔ a stored chat row without the split across runs is read again (6.80775ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (7.929458ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (47.694833ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (24.788ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (14.7295ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (99.752708ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (13.006791ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.472333ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (41.045208ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (34.68725ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (17.229917ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (10.513083ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.318916ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.556542ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.904667ms)
  ✔ splitRuns keeps a close step written after the end row in its run (7.289209ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.51875ms)
  ✔ derives held from a workflow-done row ending held (0.113083ms)
  ✔ keeps a normal done run as done (0.089666ms)
  ✔ counts held runs in the workflow report (4.150625ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (40.862958ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (105.359458ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (3.768125ms)
  ✔ the plan shape report reads a group plan (2.40525ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.983625ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (91.85975ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (1.39175ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (657.283292ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.170833ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (3.010708ms)
  ✔ plan marker and fence regexes are the TS parser's (0.606167ms)
  ✔ buildFacts keys verify rounds by group (0.94475ms)
  ✔ buildFacts still reads an old subPlan run (0.731208ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (2.440083ms)
  ✔ planShape reads groups (1.722375ms)
  ✔ planShape still reads an old sub-plan run (1.568792ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (1.753542ms)
  ✔ validateTotals accepts every row the scans wrote (0.94125ms)
  ✔ validateTotals refuses each kind of mismatched total (10.25525ms)
  ✔ the writer skips a row that fails validateTotals and says why (0.964083ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (0.779833ms)
  ✔ a schema-2 chat row reads with context names (0.282583ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.655625ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.163334ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.150291ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.118542ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.450416ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (3.975541ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.661833ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.777084ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.289458ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.921834ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.446333ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.274125ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.697208ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.089083ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.320667ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.349458ms)
  ✔ run usage splits one chat by turn time (1.629208ms)
  ✔ agent instance records context at turn 10 (0.27625ms)
  ✔ plan reads count full and partial (0.77425ms)
  ✔ run row records owner waits and stops (1.674959ms)
  ✔ MARK_ROWS is the engine's (0.373959ms)
  ✔ report shows per-run tokens and owner waits (1.635042ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (16.172666ms)
  ✔ writableRows skips a chat or run row missing a summary (1.366292ms)
✔ bkit-harvest (1822.076666ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (1700.063541ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (156.580791ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (595.931083ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (284.655084ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (271.528083ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (229.478833ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (337.954583ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (314.412917ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (379.786ms)
ℹ tests 175
ℹ suites 6
ℹ pass 175
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 40043.033125

[bkit:gate:changed] named: bats --report-formatter junit --output /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1019-git-rules-shell/build-group-gate-3-3.log.reports/bats-J2QuZa tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..48
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 508 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 274 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 292 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 351 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 281 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 293 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 137 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 299 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 296 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 293 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 312 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 314 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 309 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 392 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 1020 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 557 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 248 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 235 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 231 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 269 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 251 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 244 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 226 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 335 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 16 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 15 ms
ok 27 stub: the response selector is cleared before running its body # in 14 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 20 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 22 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 18 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 15 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 20 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 13 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 35 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 56 ms
ok 36 refresh builds the register from the staged files, not HEAD or unstaged edits # in 602 ms
ok 37 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 361 ms
ok 38 refresh drops a file deleted in the index from the build # in 318 ms
ok 39 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 384 ms
ok 40 a run replaces the text between the markers and leaves the text outside them unchanged # in 118 ms
ok 41 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 97 ms
ok 42 an absent doc is built from the starter # in 62 ms
ok 43 a doc with one marker stops the run and is not written # in 61 ms
ok 44 a doc with the markers out of order stops the run and is not written # in 61 ms
ok 45 a hand-written doc without markers stops the run and is not written # in 57 ms
ok 46 a marker named inside a sentence is not taken for a marker line # in 59 ms
ok 47 the sweep prints the summary line the lane greps for # in 313 ms
ok 48 the lane's grep pattern rejects output without the summary line # in 11 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/audits/hooks/antigravity-hook-commands.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts .bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts .bkit/core/engine/audits/repo/readme-models.test.ts .bkit/core/engine/audits/repo/rules-sync.test.ts .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts .bkit/core/engine/audits/repo/vitest-corepack-cache.integration.test.ts .bkit/core/engine/audits/templates/ci-scripts.test.ts .bkit/core/engine/audits/templates/context-templates.test.ts .bkit/core/engine/audits/templates/mcp-toolsets.test.ts .bkit/core/engine/audits/templates/template-ci-yml.test.ts .bkit/core/engine/audits/templates/template-path-refs.test.ts .bkit/core/engine/audits/templates/template-shape.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/audits/templates/templates.test.ts .bkit/core/engine/audits/workflows/catalog-parity.test.ts .bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts .bkit/core/engine/audits/workflows/untrusted-fence.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/after/github.test.ts .bkit/core/engine/checks/after/github.ts .bkit/core/engine/checks/tips/catalogue.test.ts .bkit/core/engine/checks/tips/catalogue.ts .bkit/core/engine/checks/tips/detect.test.ts .bkit/core/engine/checks/tips/detect.ts .bkit/core/engine/cli.test.ts .bkit/core/engine/cli.ts .bkit/core/engine/commands/ana … [bkit] line shortened, 4068 bytes dropped
Found 0 warnings and 0 errors.
Finished in 403ms on 119 files with 5 rules using 10 threads.

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/context.md .agents/docs.md .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md .agents/plugins/bkit/agents/bkit-utility-update-decisions.md .agents/plugins/bkit/agents … [bkit] line shortened, 25242 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1019-git-rules-shell
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1019-git-rules-shell
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] 3 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 1750 of 3416 lines (147 KB of 335 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
