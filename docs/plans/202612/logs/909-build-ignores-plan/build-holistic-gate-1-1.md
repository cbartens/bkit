
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-ship/SKILL.md .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/workflows.md .bkit/core/docs/templates/bkit-plan.md .bkit/core/engine/audits/templates/template-shape.test.ts .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/tips/index.test.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/analysis.ts .bkit/core/engine/commands/stats.test.ts .bkit/core/engine/commands/stats.ts .bkit/core/engine/commands/tips.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/plans.test.ts .bkit/core/engine/commands/workflow/plans.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/step-table.test.ts .bkit/core/engine/commands/workflow/step-table.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/ledgers/telemetry.test.ts .bkit/core/engine/ledgers/ … [bkit] line shortened, 1817 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (113 tests) 94617ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1008ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1487ms
     ✓ says so when the adopted worktree has no hooks directory 837ms
     ✓ does not report a ~ hooks directory that exists 523ms
     ✓ names no package install for a missing hooks directory outside the checkout 527ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 610ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 778ms
     ✓ may debug in place on dev 417ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1003ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1092ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1177ms
     ✓ a new run of the same FID rewrites startSha 1865ms
     ✓ a resume of the same FID reuses the record 1759ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 2026ms
       ✓ drops a commit id that is not on the branch 2098ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 2131ms
       ✓ writes an empty commit list when the run has no run-commits row 2286ms
       ✓ ignores a row from before the open run started 2216ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2715ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 2154ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 2358ms
       ✓ ignores the row on origin/dev when the run there is closed 2290ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 2199ms
         ✓ wins over the row on origin/dev, which is then not needed 2558ms
         ✓ wins over the row in the checkout's own log while the run is open 2330ms
         ✓ still drops a commit id that is not on the branch 2548ms
         ✓ is ignored and removed when the checkout's log shows the run closed 2444ms
         ✓ is ignored when it was parked for another workflow 2630ms
         ✓ is removed once the record is rebuilt 2528ms
         ✓ is removed when the live record already stands for the open run 2236ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 1258ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 1136ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1316ms
     ✓ a stale record without a lock is replaced 1446ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 1038ms
     ✓ refuses inherited unpublished dev commits in every ship mode 3745ms
     ✓ names inherited commits and ship recovery in the refusal 846ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 1182ms
     ✓ ship names a missing feat branch 369ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 1114ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 360ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 322ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 331ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 320ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 337ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 301ms
     ✓ tells a caller inside the removed worktree where to cd 388ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 1134ms
       ✓ preserves staged-only mode during landed cleanup 1091ms
       ✓ preserves staged-only type during landed cleanup 1091ms
       ✓ preserves staged-only deletion during landed cleanup 992ms
       ✓ removes landed staged content when both index and working contents are on dev 806ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 741ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 1177ms
         ✓ still refuses appended friction rows as uncommitted 706ms
         ✓ still refuses friction rows alone as uncommitted 796ms
         ✓ still refuses another dirty path as uncommitted 1111ms
         ✓ still refuses an edited committed row as uncommitted 803ms
         ✓ still refuses a removed committed row as uncommitted 732ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 621ms
       ✓ deletes the proved local and remote branch at their landed tips 833ms
       ✓ retains the remote branch when origin refuses its conditional deletion 854ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1285ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1319ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 994ms
       ✓ still refuses as not-landed when a branch file differs from local dev 946ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 423ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 329ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 617ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (148 tests) 147144ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 508ms
   ✓ the corpus matches the instructions store (9)
     ✓ has no findings 18366ms
     ✓ every prompt and workflow has the three header blocks 522ms
     ✓ sync has nothing left to rewrite 12638ms
     ✓ every clause reaches the cut-off of one surface it applies to 1892ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 20216ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 20660ms
   ✓ the plan-supersession-inventory clause (1)
     ✓ plan-supersession-inventory covers superseded whole test files via DELETE and in-file cases via UPDATE 18005ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 16001ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 16381ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 21291ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (296 tests) 73664ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1765ms
     ✓ requires nonempty unfenced reviewer sections 315ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 305ms
     ✓ requires local evidence for the Build producer named by its clamp log 448ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 391ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 429ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 490ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 380ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 328ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 458ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 354ms
     ✓ --derived-artifact (13)
       ✓ keeps derived text out of comment bodies and commit descriptions 341ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 372ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 332ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 491ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 305ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 376ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 512ms
     ✓ writeStepRow refuses when a recorded path changed 560ms
     ✓ writeStepRow appends its commit sha to the record 484ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 463ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 403ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 335ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 492ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 630ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 456ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 471ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 618ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 301ms
     ✓ the tests step's finish passes its own group's and taken-over tests 469ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 324ms
     ✓ refuses a later code step that changes a BLOCKED change again 349ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 348ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 532ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 320ms
     ✓ the same contradicted finish run again adds no second task or row 347ms
     ✓ a mixed refusal names both tests and words the problem for each kind 329ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 314ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 315ms
     ✓ preserves the baseline blob in a legacy additive change record 321ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 485ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 391ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 583ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 554ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 324ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 317ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 516ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 545ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 570ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 381ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 547ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ does not count an artifact the run found committed when it started 317ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 307ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 560ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 931ms
     ✓ the gaps-remediate and holistic steps build the output too 1346ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 362ms
     ✓ an empty bkit:generate script counts as undeclared 351ms
     ✓ a step that is not a code step never runs bkit:generate 313ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 796ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 809ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 808ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 656ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 769ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 856ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 599ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 914ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 734ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 787ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1030ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1760ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 928ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 961ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 692ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 844ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 658ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 703ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 896ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1176ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 704ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 992ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 417ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 362ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 349ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (283 tests) 59814ms
   ✓ closed workflow runs do not supply a slop base to the full gate 766ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 549ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2561ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 996ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 864ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 324ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 367ms
     ✓ a log under the outbox is named main-checkout relative in the record 375ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 301ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 952ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 360ms
     ✓ numbers runs within the workflow's active run and per step 913ms
     ✓ tests run --file records the tested snapshot on its test-run row 386ms
     ✓ a FAIL test-run row records each failing case as file and name 365ms
     ✓ a PASS test-run row records no failed tests 927ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 507ms
     ✓ without --file no row is written and the output carries row null 336ms
     ✓ preserves the formal result when local evidence capture is unavailable 1201ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 638ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1205ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 426ms
     ✓ the nothing-to-run row records the tested snapshot 312ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 883ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 726ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1017ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 664ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 457ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 516ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 470ms
     ✓ a deleted file that no file mentions passes and the log says so 468ms
     ✓ a failed importer search runs the whole check 553ms
     ✓ --changed-since=feature-base starts at the feature's start commit 601ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 442ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 673ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 337ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 333ms
     ✓ uncommitted code blocks the receipt until it is committed 513ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 341ms
     ✓ only the required push gate records a receipt 417ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 454ms
   ✓ bkit tests red / green (54)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 335ms
     ✓ a planned test that passes is a vacuous gap, exit 1 309ms
     ✓ a planned test absent from a loaded report is a missing gap 308ms
     ✓ a file that fails to load is a red of kind red-not-loaded 374ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 367ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 482ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 658ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 411ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 582ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 426ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 817ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 371ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 346ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 471ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 364ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 434ms
       ✓ a resumed tests red skips a taken-over entry 389ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 457ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 625ms
     ✓ green: a passed-accepted test is already landed, not a gap 320ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 321ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 353ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 380ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 466ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 473ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 458ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 569ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 332ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 562ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 399ms
     ✓ green: lists each gap kind, with the runner output 432ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 784ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 393ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 443ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 320ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 333ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 337ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 368ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1014ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 327ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (61 tests) 799ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 48180ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1163ms
   ✓ preserves the requested event for selected-workflow verification 522ms
   ✓ requires selected other-workflow success at the exact pushed head 1548ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 804ms
     ✓ a CI selection keeps the failed job names, capstone left out 404ms
     ✓ filters branch and PR discovery by configured workflow and exact head 567ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1132ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 986ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 939ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 899ms
     ✓ checks the named repository base and fails closed on missing evidence 357ms
     ✓ rejects MCP capstone jobs belonging to another run 358ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 375ms
     ✓ --fetch refreshes origin/<branch> before gating 384ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 419ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1086ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 413ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 550ms
     ✓ a failed re-trigger push names the cause in the log 322ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 693ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1147ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 479ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 369ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 433ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 474ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 561ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 605ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 307ms
     ✓ CLI: verdict JSON, body scan, exit codes 442ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 913ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 663ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 613ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 640ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 488ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 332ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1229ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 315ms
       ✓ without --repo no call gains a --repo flag 337ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1524ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 300ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 370ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 448ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1429ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 364ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 314ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 312ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 382ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 384ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 378ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 386ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 402ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 391ms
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

 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (58 tests) 29725ms
   ✓ bkit-text-ceiling check (5)
     ✓ check in a shallow clone names the largest files when the record commit is the shallow boundary 316ms
   ✓ bkit-text-ceiling lower and update (19)
     ✓ update with nothing to raise names the other worktree whose total is above its ceiling, with a cd command 324ms
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 318ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 448ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 349ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 318ms
     ✓ lower names every counted file whose staged change is not yet committed 353ms
     ✓ lower prints no not-yet-committed note when the index equals HEAD for the counted files 307ms
     ✓ lower prints no not-counted note when a line-ending rule makes disk differ from the index byte for byte 315ms
     ✓ lower counts this root's index when the caller's GIT_DIR names another repo 422ms
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 349ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 466ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1171ms
     ✓ lower settles a rebase conflict between two lowering branches to a record check passes 1168ms
     ✓ lower applies the merge rule to a rebase that carries a raise above ours' ceiling 1037ms
     ✓ lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total 1053ms
     ✓ lower keeps the reason of ours when both sides hold the same ceiling 1003ms
     ✓ a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages 1132ms
     ✓ lower carries an owner raise on one side through a merge with a lowered other side 1204ms
     ✓ lower refuses a merged total above what both sides allow and leaves the conflicted record unchanged 1056ms
     ✓ lower refuses when both sides raised and the merged total is above the higher side 953ms
     ✓ lower refuses while a text file is still unmerged 1099ms
     ✓ check and update on a record in a merge conflict name the lower command 1446ms
   ✓ bkit-text-ceiling on a record conflict that is not a merge or a rebase (8)
     ✓ lower refuses a revert conflict whose merge-rule allowance is above ours' ceiling 1541ms
     ✓ lower refuses a replay that leaves no state file above the ours-only allowance 1576ms
     ✓ lower settles a revert of a raise at ours' ceiling less the lowering theirs carries 1746ms
     ✓ lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling 1423ms
     ✓ lower refuses a cherry-pick of a raise that already landed 1361ms
     ✓ lower refuses a revert run while a rebase is paused 1312ms
     ✓ lower refuses a cherry-pick -n run while a rebase is paused 892ms
     ✓ lower refuses git am -3 of a raise patch that already landed 839ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (200 tests) 31885ms
   ✓ bkit decisions skip (9)
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 353ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun false when an item stands beside the loop question 312ms
     ✓ recommends Decide when the last round changed no source 313ms
     ✓ recommends Try again when the last round made progress 375ms
     ✓ Try again is offered for every base verdict 890ms
   ✓ a pause file and its decision-counts row (34)
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 314ms
   ✓ decision provenance on new pauses (6)
     ✓ strict new recommendation checks preserve both historical pause layouts 340ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 400ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 515ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 321ms
   ✓ bkit decisions route (8)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 2996ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1482ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 1759ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1195ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1461ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 858ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 462ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 1527ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 475ms
 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (268 tests | 2 failed) 266421ms
   ❯ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 335ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1169ms
     × takes the lock and opens run 1 with a workflow-started row carrying HEAD 235ms
     × workflow-started freezes ask false defaults for build and debug runs 216ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 216ms
     ✓ writes no limits for a workflow with no ask point 219ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 203ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 255ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 459ms
       ✓ a new run in the same chat gets its own session row 256ms
       ✓ names the host with no session field when the host sets no chat-id variable 209ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 463ms
       ✓ workflows start writes a session row with platform unknown when no host is found 434ms
       ✓ a run resumed in another host gets a second session row naming that host 761ms
     ✓ opens the next run after a finished one, and after another workflow's run 304ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 335ms
     ✓ design / plan / build / debug book in the current worktree 343ms
     ✓ refuses when the lock is live, writing no row 140ms
     ✓ --lock-held checks the lock is ours 338ms
     ✓ rejects an unknown workflow 112ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 243ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ openDecision gate ignores a Gate line below the header 298ms
     ✓ reads Test attempt from a tests pause 313ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1972ms
     ✓ workflows fail before the lock keeps the waiting next label 242ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 206ms
     ✓ merged ship failure preserves label order while replacing stale next labels 220ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 723ms
     ✓ writes no row when status.jsonl does not exist 369ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 393ms
     ✓ aborts a rebase only when one is in progress 933ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 649ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 690ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 459ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1484ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 422ms
     ✓ --max-exceeded says a handover is due without any sentinel 367ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 438ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 444ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 442ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 229ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 233ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 248ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 232ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 220ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 348ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 384ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 448ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 402ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 387ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 336ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 410ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 394ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1324ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1486ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 626ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 561ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 423ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 460ms
     ✓ skips an error file in the log folder that is a directory 508ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 568ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 564ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 689ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 308ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 392ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 390ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 292ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 298ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 367ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 228ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 301ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 519ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 329ms
     ✓ bkit workflows fail treats an empty --next-step as absent 359ms
     ✓ a debug run in SOAK mode always needs a handover 351ms
   ✓ bkit workflows close (31)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1216ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 897ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 969ms
     ✓ records ending held and publish false on the workflow-done row 957ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 703ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 872ms
     ✓ an unwritable stats path is logged and never fails the close 799ms
     ✓ appends the completeness row before the workflow-done row 912ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 974ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 1011ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1459ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 877ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 900ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 540ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 545ms
     ✓ --number without --outbox is a usage error 539ms
     ✓ --flush is ship only 215ms
   ✓ bkit workflows handover (61)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 423ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 365ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1943ms
     ✓ --flush with nothing to record commits and pushes nothing 768ms
     ✓ --flush carries the named worktree's logs into the dev commit 1392ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2222ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1968ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1911ms
     ✓ closePr titles the PR by the record it carries 1962ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14474ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2835ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3695ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2375ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1914ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1662ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1897ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1886ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2499ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12934ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2055ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1914ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 3484ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1857ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1450ms
     ✓ a close that landed releases the lock 1819ms
     ✓ removes the worktree before it releases the lock 1833ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 192ms
     ✓ names the branch, not the remote-tracking ref, in each URL 186ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 473ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 221ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 176ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 163ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 493ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 247ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1396ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1336ms
       ✓ a run closed by workflow-failed keeps no parked copy 1255ms
       ✓ a run closed by workflow-done keeps no parked copy 1110ms
       ✓ a FAILED run gets no row 1241ms
       ✓ a DONE run gets no row 1179ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1169ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 124ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 118ms
     ✓ a missing summary file exits 13 before anything is written 117ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 139ms
     ✓ a folder outside the outbox sessions folder is kept 122ms
     ✓ without --session-dir prints no sessionRemoved 117ms
   ✓ bkit workflows summary (16)
     ✓ passes publish into the summary input 36ms
     ✓ lists ship-failure rows from a run started before their removal 14ms
     ✓ counts an assumed item in an engine file once 32ms
     ✓ summary is FAIL when a plan task is not done 14ms
     ✓ summary is CONCERNS when a deferral was written 14ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 15ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 16ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 18ms
     ✓ summary recommends /bkit-debug on FAIL 27ms
     ✓ summary reports the last attempt 13ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 14ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 31820ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 504ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 458ms
     ✓ treats a net score at or below 0.001 as float noise 400ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3235ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 786ms
     ✓ a genuinely new finding fails the gate 611ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 595ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 551ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 347ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 345ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 360ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 317ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 333ms
     ✓ refuses a code conflict and aborts the rebase on the spot 352ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 615ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 385ms
     ✓ produces byte-identical output to merge=union 975ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 627ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 948ms
     ✓ refuses a lockfile whose regenerate command fails 697ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1041ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1144ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 635ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 908ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1082ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1262ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 668ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 558ms
       ✓ runs (0) with the landed path count once dev moved 1106ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 470ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 692ms
         ✓ compares with origin/dev when local dev is behind it 1152ms
         ✓ names the ref it skipped on when local dev and origin/dev match 624ms
         ✓ errors (2) when --against is given as well 567ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1129ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1747ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2553ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 662ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 894ms
     ✓ --mode=abort pushes when the branch has no open PR 964ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 678ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 579ms
     ✓ --open-pr carries the MCP answer and skips gh 859ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 975ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1092ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3072ms
     ✓ skip-ci HEAD on the replay is refused 1078ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2123ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 699ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1041ms
     ✓ a fetch that fails exits 10 413ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 520ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 487ms
     ✓ scan-diff attributes deletion to its old test ins… 493ms
     ✓ scan-diff consumes each moved assertion once and … 523ms
     ✓ scan-diff does not match identical assertions fro… 457ms
     ✓ scan-diff does not match the same leaf test name … 421ms
     ✓ scan-diff does not match a same-named test with d… 450ms
     ✓ scan-diff does not match a same-named test with c… 451ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 437ms
     ✓ --paths with no match exits 1 422ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 363ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 587ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 604ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 560ms
     ✓ scan-diff ignores a removed comment in a test file 606ms
     ✓ scan-diff ignores an assertion moved within the file 608ms
     ✓ scan-diff still reports a removed assertion 638ms
     ✓ scan-diff reports an assertion re-added only outside the test file 670ms
     ✓ scan-diff finds an added pytest mark skip 673ms
     ✓ scan-diff finds an added unittest skip 606ms
     ✓ scan-diff finds an added bare skip call 613ms
     ✓ scan-diff ignores a quoted skip in a documentation file 618ms
     ✓ scan-diff ignores a marker literal in a non-test source file 632ms
     ✓ scan-diff ignores an assertion whose expectation changed 566ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 519ms
     ✓ scan-diff reports a deleted test file 463ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 344ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 2906ms
     ✓ publishes local code with a CI running head before bookkeeping 3000ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3883ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2568ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1749ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2182ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1194ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1445ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2283ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1348ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1801ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1131ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 991ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 499ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1373ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1285ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1125ms
     ✓ --merge-docs skips an empty bkit:generate script 916ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 725ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 990ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1568ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1027ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1264ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1606ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 846ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 511ms
     ✓ exits 10 when the fetch fails 464ms
     ✓ refuses --merge-docs with --head, and an unknown --head 480ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1146ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 994ms
     ✓ sync writes --sentinel under a linked folder inside the repository 940ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 981ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 937ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1002ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 928ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1074ms
     ✓ a failed install stops ship (16) 897ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 894ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 940ms
     ✓ exits 10 when the fetch fails 745ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 481ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1623ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1430ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1280ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 813ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2342ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 398ms
     ✓ reports undeclared and runs nothing with an empty script 398ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 448ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 591ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 400ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 827ms
     ✓ runs an audit template's project-section change through bkit:gate:min 961ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 663ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 714ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 784ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 428ms
     ✓ runs the full gate for replayed debug code 537ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 883ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 795ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 809ms
     ✓ a push that fails without a server answer is returned once, never retried 686ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1145ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 879ms
     ✓ lands from a clone whose fetch refspec omits dev 1273ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 896ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 20987ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 1537ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1744ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1761ms
     ✓ does not fall back through a malformed later success receipt 791ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 393ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 489ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 535ms
     ✓ a gate that has not finished leaves no failed receipt 416ms
     ✓ the restore step leaves another worktree's .failed file alone 390ms
     ✓ a pending attempt whose process is gone is not treated as running 1375ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1315ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 361ms
     ✓ does not record a committed tree 336ms
     ✓ records no proof for a failed gate or lighter gate 581ms
     ✓ requires integration proof when integration is declared 663ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1273ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2703ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2004ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 721ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 954ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 665ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2205ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 952ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 966ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 351ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 341ms
   ✓ bkit prs verbose-ci (4)
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 345ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 21851ms
   ✓ changedFiles (3)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 684ms
     ✓ counts files committed since --base 341ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 520ms
     ✓ runs nothing and exits 0 when no file changed 410ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 365ms
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 345ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1195ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 378ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 7456ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 599ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 894ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 313ms
     ✓ challenge gate without --base sizes only the branch's own lines 410ms
 ✓ .bkit/core/engine/commands/workflow/repo.test.ts (46 tests) 10127ms
   ✓ bkit repo info (11)
     ✓ takes owner/repo from gh when it answers 384ms
     ✓ counts commits behind origin/dev and the divergence age 458ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 536ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ from a worktree, still names the main checkout and its outbox 332ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ a host-made linked worktree holds the run 311ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1348ms
     ✓ runGit names ENOBUFS when output passes the limit 833ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 864ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 372ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1065ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 10871ms
   ✓ bkit roadmap mirror (8)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 544ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1779ms
     ✓ a refused dev push is logged, never fails the close 1639ms
     ✓ an unreachable remote is logged, never fails the close 588ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (27 tests) 4321ms
   ✓ publication ownership lock (4)
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
     ✓ validates adapted legacy and fallback context through the same receipt path 320ms
 ✓ .bkit/core/engine/render/trackers.test.ts (110 tests) 251ms
 ❯ .bkit/core/engine/checks/status-holes.test.ts (80 tests | 2 failed) 1546ms
   ❯ source derivation (9)
     × derives the expected step universe for every workflow 75ms
     ✓ puts the design grill record call on a branch arm 12ms
     ✓ reports table drift without failing 1ms
     ✓ records every BKIT literal in a step as a required call 2ms
     ✓ derives a required call from each {BKIT} literal of every live step section 90ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ classifies a MERGED-on-entry run (Step 2 routed to Step 11 before its writes) 0ms
     ✓ does NOT read a double hole as MERGED_ON_ENTRY (regression) 0ms
     ✓ classifies an aborted run (workflow-failed, no close-workflow) 0ms
     ✓ classifies an in-progress run (no close-workflow, no workflow-failed) 0ms
   ✓ computeMandatoryForPath (5)
     ✓ Path A excludes conflict-resolve 0ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ reports conflict-resolve as missing when skipped in a completed Path B run 0ms
     ✓ surfaces invented step names as unexpected (ship-resume-human-override) 0ms
     ✓ detectHoles reports a pre-change run's ship-failure rows as unexpected and no step as missing 0ms
     ✓ aborted run: flags pre-abort holes but not post-abort absences 0ms
     ✓ in-progress run: no holes reported 0ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ Path B: no holes against real bkit-ship.md 14ms
     ✓ MERGED-on-entry: no holes against real bkit-ship.md 13ms
     ✓ a pre-change run's ship-failure rows are unexpected against the current ship workflow 15ms
     ✓ holey fixture: ship-regression-guard missing surfaces in advisory report 15ms
     ✓ invented name (ship-resume-human-override) surfaces as unexpected 14ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ unparseable lines skipped without crash 14ms
   ✓ formatAdvisoryReport (2)
     ✓ includes ADVISORY prefix + fail-open note 14ms
     ✓ includes path classification in output 15ms
   ✓ CLI main() — advisory exit 0 (4)
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ reports an untaken route arm as unexercised 100ms
     ✓ credits a repeated route-arm call to the step that names it next 1ms
     × never reports the rows build writes outside its numbered steps as unexpected 68ms
     ✓ gives each group-loop repeat its own gaps 1ms
     ✓ charges a row two steps write to the step whose visit it sits in 1ms
> [bkit] TRUNCATED HERE — 986 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 485 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 206 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 605ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (80 tests) 248ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (319 tests) 603ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 591ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-yttPts/architecture.md — skipping (expected exactly one start/end)

 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 397ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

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

 ✓ .bkit/core/engine/install/write.test.ts (132 tests) 349ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 396ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 325ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 358ms
(node:78970) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 133ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 266ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 256ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 468ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (31 tests) 88ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (309 tests) 315ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (18 tests) 216ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 329ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 142ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 157ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 150ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (60 tests) 208ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (106 tests) 210ms
 ✓ .bkit/core/engine/shared/settings.test.ts (45 tests) 138ms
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

 ✓ .bkit/core/engine/render/hosts.test.ts (148 tests) 124ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 112ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (33 tests) 115ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 121ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 76ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 258ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 124ms
(node:83324) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:83324) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (85 tests) 106ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 164ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (53 tests | 3 skipped) 103ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 83ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 85ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests) 80ms
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (22 tests) 1640ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 347ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 443ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 79ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (26 tests) 41ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 28ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 943ms
   ✓ featureBase and defaultRange (3)
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 409ms
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (26 tests) 858ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 847ms
   ✓ bkit tests jump (4)
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 325ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 1505ms
   ✓ bkit setup protect-main — apply (5)
     ✓ PUTs the policy requiring the default capstone check 323ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 196ms
 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 451ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 111ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 87ms
 ✓ .bkit/core/engine/render/models.test.ts (39 tests) 65ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (27 tests) 73ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (19 tests) 251ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 83ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 67ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (41 tests) 57ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 51ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 61ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 163ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 37ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 25ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (15 tests) 47ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (12 tests) 25ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 43ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 30ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 19ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 181ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 29ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797382109092.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797382109095.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797382109095.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1797382109103.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 24ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 767ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 457ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 20ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 9ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 908ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 147ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 196ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 21ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 27ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 123ms
 ✓ .bkit/core/engine/audits/templates/context-github-ci-block.test.ts (4 tests) 3671ms
   ✓ GitHub selected-evidence context blocks (4)
     ✓ fetches pinned attempts without branch discovery and filters unpinned discovery 1211ms
     ✓ emits complete receipts only after all selected job logs succeed 1426ms
     ✓ ends pinned diffs at selected commits with ancestral same-workflow baselines 1030ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 131ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-GcVeKm/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — skippedSeedable (#459) > block-merge skip is seedable even though disk carries consumer prose outside the block
[bkit-upgrade] upgrade (merge): docs/foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — skippedSeedable (#459) > a consumer edit survives a no-op upgrade and is a conflict on the next template change
[bkit-upgrade] conflict: .bkit/scripts/bkit-foo.sh — consumer drift detected, NOT overwriting

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — markered-text (#422) > template with a slash-prefixed HTML marker (// <!-- bkit:start -->) is classified html-comment, not slash-comment (site-9 mis-classification trap)
[bkit-upgrade] upgrade (merge): weird.js

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — markered-text (#422) > a marker-less consumer file gets the block appended, its own content kept
[bkit-upgrade] upgrade (merge): .claude/hooks/gateguard.cjs

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 115ms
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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 141ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 1780ms
   ✓ repoConfigFile (3)
     ✓ answers for the cwd, not an inherited GIT_DIR 338ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 91ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 80ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 79ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 75ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 45ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 56ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (22 tests) 24ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 28ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (114 tests) 108ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 27ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 35ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (7 tests) 14ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 18ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 9ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (7 tests) 23ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 233ms
(node:2500) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:2500) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:2500) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:2500) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 46ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 5257ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 424ms
     ✓ follows summary cursors even when the first page is shorter than the limit 331ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 311ms
     ✓ reports an unread remainder at the page cap 327ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ follows summary cursors even when the first page is shorter than the limit 318ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 8ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 30ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 19ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (19 tests) 15ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 11ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 17ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 8ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 67ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 13ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 19ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 27ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 18ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (4 tests) 15ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 957ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 25ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 40ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 2770ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 2762ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 8ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 20ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 68ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 8ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1434ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 306ms
     ✓ limits execSync and execFileSync the same way 608ms
     ✓ stops a child that ignores SIGTERM at the remaining time 304ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 7ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 10ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 9ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 6ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 13631ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 8295ms
     ✓ every fence parses under zsh -n 5273ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > source derivation > derives the expected step universe for every workflow
AssertionError: build: expected [ 'build-branch-sync', …(22) ] to deeply equal [ 'build-branch-sync', …(21) ]

- Expected
+ Received

@@ -1,10 +1,11 @@
  [
    "build-branch-sync",
    "build-challenge",
    "build-close-workflow",
    "build-create-pr",
+   "build-decision",
    "build-failure-diagnose",
    "build-failure-remediate",
    "build-group-gate",
    "build-group-start",
    "build-holistic-gate",

 ❯ .bkit/core/engine/checks/status-holes.test.ts:137:51
    135|     for (const name of FLOWS) {
    136|       const contract = deriveContract(flowMd(name), name);
    137|       expect([...contract.universe].sort(), name).toEqual([...tableKey…
       |                                                   ^
    138|       expect(contract.drift, name).toEqual([]);
    139|       expect(contract.orphanSteps, name).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > check — hole classes > never reports the rows build writes outside its numbered steps as unexpected
AssertionError: expected [ { step: 'build-decision', …(3) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "index": 2,
+     "missing": [
+       {
+         "flags": [
+           "plan",
+           "existence",
+           "log",
+         ],
+         "noun": "tests",
+         "verb": "plan-check",
+       },
+     ],
+     "number": 4,
+     "step": "build-decision",
+   },
+ ]

 ❯ .bkit/core/engine/checks/status-holes.test.ts:1646:35
    1644|     expect(verdict.unexpected).toEqual([]);
    1645|     expect(verdict.unattributable).toEqual([]);
    1646|     expect(verdict.evidenceHoles).toEqual([]);
       |                                   ^
    1647|     expect(verdict.verdict).toBe("CLEAN");
    1648|     const report = auditRun(rows, "build", md);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start > takes the lock and opens run 1 with a workflow-started row carrying HEAD
AssertionError: expected [ { type: 'workflow-started', …(5) } ] to deeply equal [ { type: 'workflow-started', …(5) } ]

- Expected
+ Received

@@ -9,10 +9,14 @@
        },
        "build.holistic": {
          "ask": false,
          "max": 2,
        },
+       "build.plan": {
+         "ask": true,
+         "max": 1,
+       },
        "build.tests": {
          "ask": false,
          "max": 2,
        },
        "build.verify": {

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:307:69
    305|     expect(r.json.lock.month).toBe(M);
    306|     expect(fs.existsSync(r.json.lock.path)).toBe(true);
    307|     expect(rows(statusOf(cwd)).filter((x) => x.type !== "session")).to…
       |                                                                     ^
    308|       {
    309|         type: "workflow-started",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start > workflow-started freezes ask false defaults for build and debug runs
AssertionError: expected { …(5) } to deeply equal { 'build.verify': { …(2) }, …(3) }

- Expected
+ Received

@@ -5,10 +5,14 @@
    },
    "build.holistic": {
      "ask": false,
      "max": 2,
    },
+   "build.plan": {
+     "ask": true,
+     "max": 1,
+   },
    "build.tests": {
      "ask": false,
      "max": 2,
    },
    "build.verify": {

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:325:71
    323|
    324|   it("workflow-started freezes ask false defaults for build and debug …
    325|     expect((await run(repo(), wf("start", "build"))).json.row.limits).…
       |                                                                       ^
    326|       "build.verify": { ask: false, max: 2 },
    327|       "build.holistic": { ask: false, max: 2 },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  2 failed | 195 passed (197)
      Tests  4 failed | 9942 passed | 3 skipped (9949)
   Start at  10:42:32
   Duration  375.61s (tests 98%, import 1%, transform 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797381751284-73909-52616c600a33-CCVuRe/reports/vitest-75480.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797381751284-73909-52616c600a33-CCVuRe/reports/node-75371.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (102.89775ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (100.56275ms)
✔ format skips a changed symlink instead of failing on it (861.88175ms)
✔ format still fails a changed regular file prettier would rewrite (976.610542ms)
✔ passes the limit args to the node --test stage (1177.245667ms)
✔ a changed workflow or prompt file runs the text ceiling test (138041.722791ms)
✔ a deleted tracked prompt file runs the text ceiling test (78.248167ms)
✔ a missing ceiling test file fails the named stage when a text path changed (66.155375ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (76.577ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (74.660792ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (25.64925ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1493.10525ms)
✔ prose stage passes on a clean changed covered .md file (1327.419042ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1124.401875ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1236.155209ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (4898.066084ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2212.102583ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2157.113291ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (12.829875ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (881.136625ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (115.586041ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (556.36975ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (291.722291ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (280.5535ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (242.50275ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (348.503125ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (274.172792ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (299.610417ms)
ℹ tests 28
ℹ suites 0
ℹ pass 28
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 156032.900625

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797381751284-73909-52616c600a33-CCVuRe/reports/bats-hTespv tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..22
ok 1 stub: a response script keeps argv and exit status through the stable executable # in 30 ms
ok 2 stub: a missing response script fails instead of using the normal fixtures # in 34 ms
ok 3 stub: the response selector is cleared before running its body # in 37 ms
ok 4 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 44 ms
ok 5 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 44 ms
ok 6 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 35 ms
ok 7 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 27 ms
ok 8 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 39 ms
ok 9 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 26 ms
ok 10 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 79 ms
ok 11 stub: --paginate emits one document per page; --slurp collapses them into an array # in 128 ms
ok 12 refresh builds the register from the staged files, not HEAD or unstaged edits # in 625 ms
ok 13 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 387 ms
ok 14 refresh drops a file deleted in the index from the build # in 363 ms
ok 15 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 441 ms
ok 16 a run replaces the text between the markers and leaves the text outside them unchanged # in 192 ms
ok 17 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 129 ms
ok 18 an absent doc is built from the starter # in 98 ms
ok 19 a doc with one marker stops the run and is not written # in 96 ms
ok 20 a doc with the markers out of order stops the run and is not written # in 105 ms
ok 21 a hand-written doc without markers stops the run and is not written # in 105 ms
ok 22 a marker named inside a sentence is not taken for a marker line # in 91 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/templates/template-shape.test.ts .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/tips/index.test.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/analysis.ts .bkit/core/engine/commands/stats.test.ts .bkit/core/engine/commands/stats.ts .bkit/core/engine/commands/tips.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/plans.test.ts .bkit/core/engine/commands/workflow/plans.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/step-table.test.ts .bkit/core/engine/commands/workflow/step-table.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/ledgers/telemetry.test.ts .bkit/core/engine/ledgers/telemetry.ts .bkit/core/engine/shared/settings.test.ts .bkit/core/engine/shared/settings.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-ship/SKILL.md .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/workflows.md .bkit/core/docs/templates/bkit-plan.md .bkit/core/engine/audits/templates/template-shape.test.ts .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/tips/index.test.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/analysis.ts .bkit/core/engine/commands/stats.test.ts .bkit/core/engine/commands/stats.ts .bkit/core/engine/commands/tips.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/plans.test.ts .bkit/core/engine/commands/workflow/plans.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/step-table.test.ts .bkit/core/engine/commands/workflow/step-table.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/ledgers/telemetry.test.ts .bkit/core/engine/ledgers/telemetry.ts .bkit/core/engine/render … [bkit] line shortened, 1780 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/jsonl.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/docs/templates/bkit-plan.md --glob=.bkit/core/prompts/bkit-build-plan-convert.md --glob=.bkit/core/prompts/bkit-debug-abort-handover.md --glob=.bkit/core/prompts/bkit-plan-generate.md --glob=.bkit/core/prompts/bkit-plan-update.md --glob=.bkit/core/workflows/bkit-build.md --glob=.bkit/core/workflows/bkit-ship.md --glob=DETAILS.md --glob=docs/capabilities.md --glob=docs/data-schema.md
✔ 0 errors, 0 warnings and 0 suggestions in 13 files.
passed: true
skipped: null
files: 13

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> tsc -p tsconfig.test.json


[bkit:gate:changed] failed: unit
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] 2 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 1972 of 4388 lines (148 KB of 358 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
