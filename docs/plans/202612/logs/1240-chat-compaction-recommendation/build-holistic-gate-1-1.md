
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/node/SKILL.md .agents/skills/node/rules/assets/graceful-server.test.ts .agents/skills/node/rules/assets/graceful-server.ts .agents/skills/node/rules/async-patterns.md .agents/skills/node/rules/caching.md .agents/skills/node/rules/environment.md .agents/skills/node/rules/error-handling.md .agents/skills/node/rules/flaky-tests.md .agents/skills/node/rules/graceful-shutdown.md .agents/skills/node/rules/logging.md .agents/skills/node/rules/modules.md .agents/skills/node/rules/node-modules-exploration.md .agents/skills/node/rules/performance.md .agents/skills/node/rules/profiling.md .agents/skills/node/rules/streams.md .agents/skills/node/rules/stuck-processes-and-tests.md .agents/skills/node/rules/testing.md .agents/skills/node/rules/typescript.md .agents/skills/node/tile.json .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/templates/compaction-parity.test.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/analysis.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/stats.test.ts .bkit/core/engine/commands/stats.ts .bkit/core/engine/commands/workflow/compaction-advice.test.ts .bkit/core/engine/commands/workflow/compaction-advice.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/status.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/ledgers/status.ts .bkit/core/engine/ledgers/telemetry.test.ts .bkit/core/engine/ledgers/telemetry.ts .bkit/core/engine/render/__sn … [bkit] line shortened, 761 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (113 tests) 33665ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 580ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 656ms
     ✓ says so when the adopted worktree has no hooks directory 311ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 357ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 387ms
     ✓ debug in place on dev from a linked worktree records its own checkout 422ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 369ms
     ✓ a new run of the same FID rewrites startSha 566ms
     ✓ a resume of the same FID reuses the record 536ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 669ms
       ✓ drops a commit id that is not on the branch 632ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 617ms
       ✓ writes an empty commit list when the run has no run-commits row 671ms
       ✓ ignores a row from before the open run started 634ms
       ✓ restores the commits from the row on origin/dev when the handover landed 823ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 784ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 697ms
       ✓ ignores the row on origin/dev when the run there is closed 753ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 653ms
         ✓ wins over the row on origin/dev, which is then not needed 793ms
         ✓ wins over the row in the checkout's own log while the run is open 681ms
         ✓ still drops a commit id that is not on the branch 705ms
         ✓ is ignored and removed when the checkout's log shows the run closed 681ms
         ✓ is ignored when it was parked for another workflow 677ms
         ✓ is removed once the record is rebuilt 627ms
         ✓ is removed when the live record already stands for the open run 555ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 318ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 320ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 382ms
     ✓ a stale record without a lock is replaced 401ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 309ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1095ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 316ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 318ms
       ✓ preserves staged-only mode during landed cleanup 324ms
       ✓ preserves staged-only type during landed cleanup 318ms
       ✓ preserves staged-only deletion during landed cleanup 321ms
       ✓ removes landed staged content when both index and working contents are on dev 359ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 345ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 575ms
         ✓ still refuses appended friction rows as uncommitted 368ms
         ✓ still refuses friction rows alone as uncommitted 356ms
         ✓ still refuses another dirty path as uncommitted 420ms
         ✓ still refuses an edited committed row as uncommitted 459ms
         ✓ still refuses a removed committed row as uncommitted 385ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 349ms
       ✓ deletes the proved local and remote branch at their landed tips 417ms
       ✓ retains the remote branch when origin refuses its conditional deletion 448ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 615ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 615ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 496ms
       ✓ still refuses as not-landed when a branch file differs from local dev 649ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 388ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (281 tests) 41841ms
   ✓ closed workflow runs do not supply a slop base to the full gate 552ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 375ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 1612ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 627ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 650ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 486ms
     ✓ numbers runs within the workflow's active run and per step 495ms
     ✓ a PASS test-run row records no failed tests 570ms
     ✓ preserves the formal result when local evidence capture is unavailable 646ms
   ✓ bkit tests run --changed-since (21)
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 710ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 574ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 490ms
     ✓ --since-pass-of skips failing runs and steps it does not name 720ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 509ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 323ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 367ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 367ms
     ✓ a failed importer search runs the whole check 365ms
     ✓ --changed-since=feature-base starts at the feature's start commit 426ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 333ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 540ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ uncommitted code blocks the receipt until it is committed 410ms
     ✓ only the required push gate records a receipt 319ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 346ms
   ✓ bkit tests red / green (52)
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 396ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 508ms
     ✓ per-test proof (5)
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 412ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 308ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 600ms
     ✓ takeover (8)
       ✓ tests red records a passing pre-run takeover as updated against the run start 412ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 401ms
       ✓ a resumed tests red skips a taken-over entry 336ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 413ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 560ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 321ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 413ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 376ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 381ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 486ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 394ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 528ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 331ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 307ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 828ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (147 tests) 81678ms
   ✓ the corpus matches the instructions store (9)
     ✓ has no findings 7943ms
     ✓ sync has nothing left to rewrite 5114ms
     ✓ every clause reaches the cut-off of one surface it applies to 797ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 7842ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 8390ms
   ✓ the plan-supersession-inventory clause (1)
     ✓ plan-supersession-inventory covers superseded whole test files via DELETE and in-file cases via UPDATE 9737ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 10635ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 12256ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 18175ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 45822ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1012ms
   ✓ preserves the requested event for selected-workflow verification 439ms
   ✓ requires selected other-workflow success at the exact pushed head 1417ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 735ms
     ✓ a CI selection keeps the failed job names, capstone left out 394ms
     ✓ filters branch and PR discovery by configured workflow and exact head 430ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1035ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1050ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1309ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 904ms
     ✓ checks the named repository base and fails closed on missing evidence 345ms
     ✓ rejects MCP capstone jobs belonging to another run 348ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 335ms
     ✓ --fetch refreshes origin/<branch> before gating 368ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 344ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1077ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 430ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 615ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1036ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 511ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 301ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 416ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 421ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 544ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 595ms
     ✓ CLI: verdict JSON, body scan, exit codes 391ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 870ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 657ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 601ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 589ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 404ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1216ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1433ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 411ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 362ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 436ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 317ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1514ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 371ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 309ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 311ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 396ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 381ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 402ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 407ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 369ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 387ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 33075ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 529ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 328ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 on a dropped net field instead of silently passing 301ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 512ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 4487ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3297ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 833ms
     ✓ a genuinely new finding fails the gate 628ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 625ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 612ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 631ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1101ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 396ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 385ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 365ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 403ms
     ✓ --target=main refuses a change to an audit template's project section only 364ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 361ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 311ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 308ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 354ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 354ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (302 tests) 76989ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 2509ms
     ✓ requires nonempty unfenced reviewer sections 309ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 722ms
     ✓ finishes a CI round only with its own failed job count 348ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 406ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 318ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 465ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 476ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 337ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 371ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 302ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 337ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 461ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 346ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 392ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 629ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 397ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 350ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 453ms
     ✓ writeStepRow refuses when a recorded path changed 530ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 352ms
     ✓ writeStepRow appends its commit sha to the record 569ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 523ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 572ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 509ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 666ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 494ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 928ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 608ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 456ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 696ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 371ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 348ms
     ✓ the tests step's finish passes its own group's and taken-over tests 568ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 307ms
     ✓ refuses a later code step that changes a BLOCKED change again 351ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 350ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 619ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 304ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 327ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 323ms
     ✓ the same contradicted finish run again adds no second task or row 365ms
     ✓ exit 11 adds a takeover while the owning task is open 331ms
     ✓ a mixed refusal names both tests and words the problem for each kind 488ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 378ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 531ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 399ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 549ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 539ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 353ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 446ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 563ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 369ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 492ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ does not count an artifact the run found committed when it started 331ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 328ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 574ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 926ms
     ✓ the gaps-remediate and holistic steps build the output too 1294ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 360ms
     ✓ an empty bkit:generate script counts as undeclared 360ms
     ✓ a step that is not a code step never runs bkit:generate 342ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 792ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 782ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 744ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 644ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 802ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 907ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 542ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 857ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 635ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 633ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 948ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1644ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 606ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 611ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 490ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 684ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 546ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 603ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 534ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 693ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 408ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 693ms
   ✓ bkit steps finish — compaction advice (6)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 568ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 522ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 819ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 510ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 364ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 528ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (197 tests) 29248ms
   ✓ bkit decisions counts (43)
     ✓ recommends Try again when the last round made progress 312ms
     ✓ Try again is offered for every base verdict 389ms
   ✓ decision provenance on new pauses (6)
     ✓ strict new recommendation checks preserve both historical pause layouts 340ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 381ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 305ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 908ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 409ms
   ✓ bkit decisions route (7)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 3206ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1564ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 1833ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1210ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1407ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 847ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 1534ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 544ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 29169ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 494ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 500ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 517ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 552ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 641ms
     ✓ commits a deleted literal file and a filename beginning with two dots 686ms
     ✓ commits a new dangling symlink as one file 422ms
     ✓ refuses removed directories and staged directory replacements without changing the index 382ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 469ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 411ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 594ms
     ✓ --path records its commit on the run's record, like every other commit mode 886ms
     ✓ a recorded ledger commits only the rows the run appended 959ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 1028ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 581ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 392ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 405ms
     ✓ under --mode=commit counts the squashed paths as something to commit 389ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 2424ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 321ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 355ms
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 469ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (332 tests) 191816ms
   ✓ branches rebase: behaviour (32)
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 433ms
     ✓ produces byte-identical output to merge=union 419ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 344ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 533ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 411ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 395ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 367ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 307ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 391ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 342ms
     ✓ resolves a conflict in each of two replayed commits across rounds 313ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 378ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 302ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 329ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 303ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 358ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ runs (0) with the landed path count once dev moved 341ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ compares with origin/dev when local dev is behind it 358ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 379ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 560ms
     ✓ runs exactly one git push 474ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 465ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 739ms
     ✓ --require-ci pushes as-is when dev has not moved 301ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 549ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 795ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 442ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 821ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 428ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 469ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1332ms
     ✓ skip-ci HEAD on the replay is refused 333ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 944ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1246ms
     ✓ a level local dev is a plain push, recording nothing extra 407ms
     ✓ a record with no commits pushes nothing 306ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 504ms
     ✓ a rewritten branch is refused, never forced 302ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 581ms
     ✓ refuses a detached HEAD (exit 5) 308ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 704ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 579ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 508ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 552ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 560ms
     ✓ an up-to-date branch is a no-op 352ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 535ms
   ✓ branches scan-diff (41)
     ✓ scan-diff recognizes a renamed test file 312ms
     ✓ scan-diff recognizes a suite moved into a differe… 335ms
     ✓ scan-diff consumes each moved assertion once and … 306ms
     ✓ scan-diff does not match identical assertions fro… 314ms
     ✓ scan-diff does not match a same-named test with c… 309ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 394ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 397ms
     ✓ --marker reads a diff over 1 MiB 337ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 375ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 363ms
     ✓ scan-diff finds an added skip 385ms
     ✓ scan-diff ignores a skip predating the base 351ms
     ✓ scan-diff reports a disabled test with its line 407ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 338ms
     ✓ scan-diff ignores a removed comment in a test file 325ms
     ✓ scan-diff ignores an assertion moved within the file 303ms
     ✓ scan-diff still reports a removed assertion 334ms
     ✓ scan-diff reports an assertion re-added only outside the test file 336ms
     ✓ scan-diff finds an added pytest mark skip 384ms
     ✓ scan-diff finds an added unittest skip 338ms
     ✓ scan-diff finds an added bare skip call 366ms
     ✓ scan-diff ignores a quoted skip in a documentation file 341ms
     ✓ scan-diff ignores a marker literal in a non-test source file 346ms
     ✓ scan-diff ignores an assertion whose expectation changed 352ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 346ms
     ✓ scan-diff reports a deleted test file 349ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 828ms
     ✓ a title that already carries the marker is left alone 492ms
     ✓ with no open PR: pushes the marker commit and edits no title 521ms
     ✓ a re-run is deduped: no second marker commit 671ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 767ms
     ✓ --title-set skips gh entirely 498ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 894ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1590ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 925ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2102ms
     ✓ continues only the explicitly recorded target through the public merge command 1445ms
     ✓ fetches the unseen feature head before classifying the base 978ms
     ✓ fast forwards the feature before either base path is chosen 1963ms
     ✓ merges divergent feature tips without rebasing either side 1272ms
     ✓ continues the feature merge before starting a dev merge 2150ms
     ✓ publishes local code with a CI running head before bookkeeping 2367ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2795ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2179ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1549ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1955ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1142ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1399ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2157ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1445ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1522ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 789ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 892ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 443ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1126ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1107ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 876ms
     ✓ --merge-docs skips an empty bkit:generate script 743ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 702ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 996ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1392ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 963ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1203ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1418ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1074ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 603ms
     ✓ exits 10 when the fetch fails 485ms
     ✓ refuses --merge-docs with --head, and an unknown --head 488ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1066ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1008ms
     ✓ sync writes --sentinel under a linked folder inside the repository 937ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 945ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 980ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1005ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 774ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 970ms
     ✓ a failed install stops ship (16) 793ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 874ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 747ms
     ✓ exits 10 when the fetch fails 570ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 406ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1459ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1509ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2116ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1185ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 4189ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 489ms
     ✓ reports undeclared and runs nothing with an empty script 389ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 452ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 501ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 329ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
       ✓ workflows start writes a session row with platform unknown when no host is found 353ms
       ✓ a run resumed in another host gets a second session row naming that host 592ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 567ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 457ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 397ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 376ms
   ✓ bkit workflows close (33)
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 407ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 311ms
     ✓ writes one completeness row per close 425ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 432ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows handover (61)
     ✓ handover --push commits the record when a copy entry points outside the checkout 320ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 768ms
     ✓ --flush with nothing to record commits and pushes nothing 444ms
     ✓ --flush carries the named worktree's logs into the dev commit 860ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 843ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1114ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1113ms
     ✓ closePr titles the PR by the record it carries 1618ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12573ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2052ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2243ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1379ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1436ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1469ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1415ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1474ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2226ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12404ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1637ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1679ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 3176ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1633ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1256ms
     ✓ a close that landed releases the lock 1580ms
     ✓ removes the worktree before it releases the lock 1577ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 2576ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1544ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 455ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 496ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 700ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1403ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1416ms
       ✓ a run closed by workflow-failed keeps no parked copy 1407ms
       ✓ a run closed by workflow-done keeps no parked copy 1561ms
       ✓ a FAILED run gets no row 1363ms
       ✓ a DONE run gets no row 1154ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1101ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 496ms
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 818ms
     ✓ counts files committed since --base 471ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 675ms
     ✓ runs nothing and exits 0 when no file changed 387ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 394ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 883ms
     ✓ runs an audit template's project-section change through bkit:gate:min 994ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 896ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1100ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1057ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 636ms
     ✓ runs the full gate for replayed debug code 767ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1328ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 979ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1085ms
     ✓ a push that fails without a server answer is returned once, never retried 898ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1368ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 926ms
     ✓ lands from a clone whose fetch refspec omits dev 1095ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (214 tests) 15751ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3893ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2613ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1004ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 27721ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 2048ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2051ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1974ms
     ✓ does not fall back through a malformed later success receipt 1085ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 659ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 753ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 803ms
     ✓ a gate that has not finished leaves no failed receipt 587ms
     ✓ the restore step leaves another worktree's .failed file alone 483ms
     ✓ a pending attempt whose process is gone is not treated as running 1940ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1809ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 460ms
     ✓ does not record a committed tree 479ms
     ✓ records no proof for a failed gate or lighter gate 801ms
     ✓ requires integration proof when integration is declared 998ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1759ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ returns an explicit terminal reason for other merge refusals 357ms
   ✓ bkit prs merge (11)
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 302ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 16642ms
   ✓ best effort comment friction (4)
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 366ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1188ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 385ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 433ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1412ms
     ✓ a refused dev push is logged, never fails the close 1394ms
     ✓ an unreachable remote is logged, never fails the close 501ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 305ms
     ✓ counts commits behind origin/dev and the divergence age 409ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 497ms
   ✓ bkit repo info — where the wired tracker's issues live (12)
     ✓ prints nulls under github without a board, and for keys left unset 447ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 476ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 382ms
     ✓ follows summary cursors even when the first page is shorter than the limit 314ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 308ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ follows summary cursors even when the first page is shorter than the limit 310ms
 ✓ .bkit/core/engine/commands/lib.test.ts (81 tests) 5795ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1343ms
     ✓ runGit names ENOBUFS when output passes the limit 833ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 840ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1020ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower settles a revert of a raise at ours' ceiling less the lowering theirs carries
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 543ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1033ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 327ms
     ✓ challenge gate without --base sizes only the branch's own lines 538ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick of a raise that already landed
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 386ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 539ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 416ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 379ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 442ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 568ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1414ms
> [bkit] TRUNCATED HERE — 1012 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 478 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 86 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1424ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 305ms
     ✓ limits execSync and execFileSync the same way 607ms
     ✓ stops a child that ignores SIGTERM at the remaining time 302ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (22 tests) 1518ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 345ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 411ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 1329ms
> [bkit] TRUNCATED HERE — 168 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.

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

 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 477ms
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

stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-wJFo1c/architecture.md — skipping (expected exactly one start/end)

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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 525ms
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

 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 428ms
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

 ✓ .bkit/core/engine/install/write.test.ts (132 tests) 379ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 338ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (309 tests) 332ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 369ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 277ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 419ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 354ms
 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 285ms
 ✓ .bkit/core/engine/render/trackers.test.ts (110 tests) 250ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (57 tests) 243ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 239ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 262ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 305ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (106 tests) 235ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (60 tests) 227ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 136ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 215ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (18 tests) 243ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 162ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 229ms
(node:88493) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:88493) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (85 tests) 136ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 226ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 146ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (79 tests) 154ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 151ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 158ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 177ms
 ✓ .bkit/core/engine/shared/settings.test.ts (43 tests) 142ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 184ms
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

 ✓ .bkit/core/engine/render/hosts.test.ts (148 tests) 135ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 131ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (31 tests) 89ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (33 tests) 122ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 93ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 116ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 124ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (52 tests | 3 skipped) 105ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 109ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (111 tests) 134ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 109ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (11 tests) 77ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests) 84ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-LrJkO7/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 89ms
 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 133ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 94ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 87ms
 ✓ .bkit/core/engine/render/models.test.ts (39 tests) 70ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 74ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 81ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 89ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 79ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 64ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 78ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (27 tests) 80ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 77ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 77ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 79ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 70ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 55ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (44 tests) 71ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 71ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (7 tests) 66ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 51ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 22ms
(node:99037) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:99037) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:99037) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:99037) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 57ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 64ms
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

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > is idempotent — a second run finds nothing to migrate
[test] core: .bkit/allowlist.json
[test] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 45ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 26ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (16 tests) 55ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 52ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 37ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 31ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 34ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (4 tests) 18ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (12 tests) 31ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 43ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 61ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (7 tests) 26ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (21 tests) 24ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 26ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797345684670.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797345684673.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797345684674.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1797345684683.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 25ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 33ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 20ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 28ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 29ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 27ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 19ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 23ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 23ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 19ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 18ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (19 tests) 17ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 21ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 24ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 18ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 13ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 13ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (7 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 10ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 12ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 9ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 9ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 10ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 6ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 7ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 5ms

 Test Files  198 passed (198)
      Tests  9904 passed | 3 skipped (9907)
   Start at  00:36:29
   Duration  297.90s (tests 98%, import 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797345388900-80435-12d6ac71ddce-pEXIQ9/reports/vitest-81207.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797345388900-80435-12d6ac71ddce-pEXIQ9/reports/node-81204.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (128.29025ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (122.748875ms)
✔ format skips a changed symlink instead of failing on it (1328.208791ms)
✔ format still fails a changed regular file prettier would rewrite (1474.624834ms)
✔ passes the limit args to the node --test stage (1845.091583ms)
✔ a changed workflow or prompt file runs the text ceiling test (133080.77675ms)
✔ a deleted tracked prompt file runs the text ceiling test (84.97475ms)
✔ a missing ceiling test file fails the named stage when a text path changed (64.804667ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (76.616333ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (70.497333ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (26.153667ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1879.597833ms)
✔ prose stage passes on a clean changed covered .md file (1623.460542ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1350.133041ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1529.4705ms)
✖ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (4705.337834ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2703.355916ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2633.603375ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (11.163209ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (1090.998167ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (143.969291ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (680.936375ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (323.765625ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (313.801042ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (279.552875ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (473.913ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (384.832875ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (377.401542ms)
ℹ tests 28
ℹ suites 0
ℹ pass 27
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 154712.353291

✖ failing tests:

test at scripts/gate/bkit-gate-changed.test.mjs:336:1
✖ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (4705.337834ms)
  AssertionError [ERR_ASSERTION]: The input was expected to not match the regular expression /failed: .*\b(format|types)\b/. Input:
  
  '[bkit:gate:changed] lint: .bkit/core/engine/probe-lint-ff9cPu/lint-only-13505.test.ts (directly changed) — 1 error, 0 warnings: vitest(expect-expect)\n' +
    '  .bkit/core/engine/probe-lint-ff9cPu/lint-only-13505.test.ts:3:1 error [vitest(expect-expect)] Test has no assertions\n' +
    '\n' +
    '[bkit:gate:changed] failed: lint, types\n'
  
      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation/scripts/gate/bkit-gate-changed.test.mjs:350:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: '[bkit:gate:changed] lint: .bkit/core/engine/probe-lint-ff9cPu/lint-only-13505.test.ts (directly changed) — 1 error, 0 warnings: vitest(expect-expect)\n  .bkit/core/engine/probe-lint-ff9cPu/lint-only-13505.test.ts:3:1 error [vitest(expect-expect)] Test has no assertions\n\n[bkit:gate:changed] failed: lint, types\n',
    expected: /failed: .*\b(format|types)\b/,
    operator: 'doesNotMatch',
    diff: 'simple'
  }

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797345388900-80435-12d6ac71ddce-pEXIQ9/reports/bats-kpXEHS tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..24
ok 1 stub: a response script keeps argv and exit status through the stable executable # in 30 ms
ok 2 stub: a missing response script fails instead of using the normal fixtures # in 31 ms
ok 3 stub: the response selector is cleared before running its body # in 31 ms
ok 4 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 39 ms
ok 5 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 42 ms
ok 6 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 35 ms
ok 7 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 35 ms
ok 8 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 41 ms
ok 9 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 26 ms
ok 10 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 63 ms
ok 11 stub: --paginate emits one document per page; --slurp collapses them into an array # in 105 ms
ok 12 refresh builds the register from the staged files, not HEAD or unstaged edits # in 631 ms
ok 13 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 425 ms
ok 14 refresh drops a file deleted in the index from the build # in 341 ms
ok 15 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 449 ms
ok 16 a run replaces the text between the markers and leaves the text outside them unchanged # in 208 ms
ok 17 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 129 ms
ok 18 an absent doc is built from the starter # in 114 ms
ok 19 a doc with one marker stops the run and is not written # in 109 ms
ok 20 a doc with the markers out of order stops the run and is not written # in 108 ms
ok 21 a hand-written doc without markers stops the run and is not written # in 106 ms
ok 22 a marker named inside a sentence is not taken for a marker line # in 115 ms
ok 23 the sweep prints the summary line the lane greps for # in 568 ms
ok 24 the lane's grep pattern rejects output without the summary line # in 20 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/templates/compaction-parity.test.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/analysis.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/stats.test.ts .bkit/core/engine/commands/stats.ts .bkit/core/engine/commands/workflow/compaction-advice.test.ts .bkit/core/engine/commands/workflow/compaction-advice.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/status.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/ledgers/status.ts .bkit/core/engine/ledgers/telemetry.test.ts .bkit/core/engine/ledgers/telemetry.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/node/SKILL.md .agents/skills/node/rules/assets/graceful-server.test.ts .agents/skills/node/rules/assets/graceful-server.ts .agents/skills/node/rules/async-patterns.md .agents/skills/node/rules/caching.md .agents/skills/node/rules/environment.md .agents/skills/node/rules/error-handling.md .agents/skills/node/rules/flaky-tests.md .agents/skills/node/rules/graceful-shutdown.md .agents/skills/node/rules/logging.md .agents/skills/node/rules/modules.md .agents/skills/node/rules/node-modules-exploration.md .agents/skills/node/rules/performance.md .agents/skills/node/rules/profiling.md .agents/skills/node/rules/streams.md .agents/skills/node/rules/stuck-processes-and-tests.md .agents/skills/node/rules/testing.md .agents/skills/node/rules/typescript.md .agents/skills/node/tile.json .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/templates/compaction-parity.test.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/analysis.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/stats.test.ts .bkit/core/engine/commands/stats.ts .bkit/core/engine/commands/workflow/compaction-advice.test.ts .bkit/core/engine/commands/workflow/compaction-advice.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/status.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/ledgers/status.ts .bkit/core/engine/ledgers/telemetry.test.ts .bkit/core/engine/ledgers/telemetry.ts .bkit/core/engine/render/__snapshots__/bkit-debug.none.txt .bkit/c … [bkit] line shortened, 724 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.bkit/core/.bkit/jsonl.md --glob=.bkit/core/.bkit/providers.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/workflows/bkit-debug.md --glob=DETAILS.md --glob=docs/capabilities.md --glob=docs/data-schema.md --glob=docs/observability.md
✔ 0 errors, 0 warnings and 0 suggestions in 8 files.
passed: true
skipped: null
files: 8

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> tsc -p tsconfig.test.json

.bkit/core/engine/commands/workflow/run-facts.test.ts(1503,9): error TS2322: Type '({ reason?: undefined; at: string; workflow: string; type: string; step: string; platform: string; session: string; result: string; size: number; window: number; posted: boolean; } | { size?: undefined; ... 9 more ...; reason: string; })[]' is not assignable to type 'readonly Row[]'.
  Type '{ reason?: undefined; at: string; workflow: string; type: string; step: string; platform: string; session: string; result: string; size: number; window: number; posted: boolean; } | { size?: undefined; ... 9 more ...; reason: string; }' is not assignable to type 'Row'.
    Type '{ reason?: undefined; at: string; workflow: string; type: string; step: string; platform: string; session: string; result: string; size: number; window: number; posted: boolean; }' is not assignable to type 'Row'.
      Type '{ reason?: undefined; at: string; workflow: string; type: string; step: string; platform: string; session: string; result: string; size: number; window: number; posted: boolean; }' is not assignable to type '{ type: "step-done"; workflow: string; } & Step & Record<string, unknown>'.
        Type '{ reason?: undefined; at: string; workflow: string; type: string; step: string; platform: string; session: string; result: string; size: number; window: number; posted: boolean; }' is not assignable to type '{ type: "step-done"; workflow: string; }'.
          Types of property 'type' are incompatible.
            Type 'string' is not assignable to type '"step-done"'.
.bkit/core/engine/commands/workflow/run-facts.test.ts(1554,9): error TS2322: Type '({ size?: undefined; window?: undefined; posted?: undefined; at: string; workflow: string; type: string; step: string; platform: string; session: string; result: string; reason: string; } | { reason?: undefined; ... 9 more ...; posted: boolean; })[]' is not assignable to type 'readonly Row[]'.
  Type '{ size?: undefined; window?: undefined; posted?: undefined; at: string; workflow: string; type: string; step: string; platform: string; session: string; result: string; reason: string; } | { reason?: undefined; ... 9 more ...; posted: boolean; }' is not assignable to type 'Row'.
    Type '{ size?: undefined; window?: undefined; posted?: undefined; at: string; workflow: string; type: string; step: string; platform: string; session: string; result: string; reason: string; }' is not assignable to type 'Row'.
      Type '{ size?: undefined; window?: undefined; posted?: undefined; at: string; workflow: string; type: string; step: string; platform: string; session: string; result: string; reason: string; }' is not assignable to type '{ type: "step-done"; workflow: string; } & Step & Record<string, unknown>'.
        Type '{ size?: undefined; window?: undefined; posted?: undefined; at: string; workflow: string; type: string; step: string; platform: string; session: string; result: string; reason: string; }' is not assignable to type '{ type: "step-done"; workflow: string; }'.
          Types of property 'type' are incompatible.
            Type 'string' is not assignable to type '"step-done"'.
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.

[bkit:gate:changed] failed: named, types
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] 2 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 1744 of 3868 lines (135 KB of 323 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
