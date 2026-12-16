
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/before/index.test.ts .bkit/core/engine/checks/before/index.ts .bkit/core/engine/checks/before/repo.test.ts .bkit/core/engine/checks/before/repo.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/analysis.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/stats.test.ts .bkit/core/engine/commands/stats.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.ts .bkit/core/engine/ledgers/status.test.ts .bkit/core/engine/ledgers/status.ts .bkit/core/engine/ledgers/telemetry.test.ts .bkit/core/engine/ledgers/telemetry.ts .bkit/core/engine/render/__snapshots__/bkit-build.none.txt .bkit/core/engine/render/__snapshots__/bkit-debug.none.txt .bkit/core/engine/render/__snapshots__/bkit-design.none.txt .bkit/core/engine/render/__snapshots__/bkit-pla … [bkit] line shortened, 1545 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (296 tests) 108717ms
   ✓ interrupted reviewer reports (7)
     ✓ re-asks for missing and empty reviewer reports without writing status 303ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 2647ms
     ✓ requires nonempty unfenced reviewer sections 431ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 396ms
     ✓ requires local evidence for the Build producer named by its clamp log 640ms
     ✓ finishes a CI round only with its own failed job count 412ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 367ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 424ms
     ✓ a failed commit leaves no row staged in the index 338ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 439ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 413ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 562ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 363ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 604ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 369ms
     ✓ --ref reads the status file as committed on that ref, not from disk 444ms
     ✓ --ref exits 3 when the ref does not carry the status file 417ms
     ✓ fails on a placeholder left in the artifact 356ms
     ✓ fails when the row's verdict differs from the artifact's 347ms
     ✓ fails when the row does not list the artifact, or carries another attempt 444ms
     ✓ fails on a missing artifact 355ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 365ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a diagnose row missing its strategy, passes with it 309ms
     ✓ fails a run-tests row missing its scope, and an empty scope 460ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 386ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 572ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 328ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 471ms
     ✓ --derived-artifact (13)
       ✓ keeps derived text out of comment bodies and commit descriptions 433ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 428ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 300ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 559ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 767ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 518ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 606ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 967ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 642ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 318ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 605ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 502ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 308ms
     ✓ --attempt-of checks the row carries the derived counter 328ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 868ms
     ✓ writeStepRow refuses when a recorded path changed 983ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 450ms
     ✓ writeStepRow appends its commit sha to the record 817ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 873ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 430ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 718ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 622ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 926ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 485ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1153ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 940ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 775ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 444ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1043ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 535ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 505ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 698ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 554ms
     ✓ the tests step's finish passes its own group's and taken-over tests 806ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 475ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 445ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 418ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 513ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 474ms
     ✓ the refusal names the recorded baseline to restore 422ms
     ✓ refuses a later code step that changes a BLOCKED change again 568ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 532ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 872ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 540ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 473ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 558ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 526ms
     ✓ the same contradicted finish run again adds no second task or row 583ms
     ✓ exit 11 adds a takeover while the owning task is open 453ms
     ✓ a mixed refusal names both tests and words the problem for each kind 583ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 550ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 482ms
     ✓ preserves the baseline blob in a legacy additive change record 441ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 857ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 609ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 782ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 785ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 469ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 438ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 650ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 789ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 937ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 547ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 862ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 377ms
     ✓ does not count an artifact the run found committed when it started 448ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 530ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 951ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1229ms
     ✓ the gaps-remediate and holistic steps build the output too 2038ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 582ms
     ✓ an empty bkit:generate script counts as undeclared 554ms
     ✓ a step that is not a code step never runs bkit:generate 551ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1349ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1188ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1184ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 902ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1153ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1151ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 938ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1140ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 875ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 938ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1310ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2286ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 979ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 860ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 683ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1055ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 786ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 833ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 806ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1146ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 678ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1085ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 426ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 317ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 641ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 441ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (148 tests) 177556ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 553ms
   ✓ the corpus matches the instructions store (9)
     ✓ has no findings 26100ms
     ✓ every prompt and workflow has the three header blocks 818ms
     ✓ sync has nothing left to rewrite 15189ms
     ✓ every clause reaches the cut-off of one surface it applies to 3005ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 25110ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 23581ms
   ✓ the plan-supersession-inventory clause (1)
     ✓ plan-supersession-inventory covers superseded whole test files via DELETE and in-file cases via UPDATE 20274ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 16916ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 23759ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 21560ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (113 tests) 70130ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ adopts the main checkout even when called from a linked worktree 319ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1503ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 513ms
     ✓ the adopted linked worktree holds the log directory 355ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 477ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1469ms
     ✓ says so when the adopted worktree has no hooks directory 623ms
     ✓ does not report a ~ hooks directory that exists 441ms
     ✓ names no package install for a missing hooks directory outside the checkout 458ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 477ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 678ms
     ✓ may debug in place on dev 327ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 722ms
     ✓ debug in place on dev from a linked worktree records its own checkout 743ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 641ms
     ✓ a new run of the same FID rewrites startSha 989ms
     ✓ a resume of the same FID reuses the record 967ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1198ms
       ✓ drops a commit id that is not on the branch 1291ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1216ms
       ✓ writes an empty commit list when the run has no run-commits row 1462ms
       ✓ ignores a row from before the open run started 1436ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1584ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1646ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1351ms
       ✓ ignores the row on origin/dev when the run there is closed 1381ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1887ms
         ✓ wins over the row on origin/dev, which is then not needed 2472ms
         ✓ wins over the row in the checkout's own log while the run is open 2097ms
         ✓ still drops a commit id that is not on the branch 2312ms
         ✓ is ignored and removed when the checkout's log shows the run closed 2148ms
         ✓ is ignored when it was parked for another workflow 2169ms
         ✓ is removed once the record is rebuilt 1511ms
         ✓ is removed when the live record already stands for the open run 1262ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 657ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 610ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 710ms
     ✓ a stale record without a lock is replaced 778ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 576ms
     ✓ refuses inherited unpublished dev commits in every ship mode 2098ms
     ✓ names inherited commits and ship recovery in the refusal 471ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 574ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 598ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 703ms
       ✓ preserves staged-only mode during landed cleanup 871ms
       ✓ preserves staged-only type during landed cleanup 951ms
       ✓ preserves staged-only deletion during landed cleanup 604ms
       ✓ removes landed staged content when both index and working contents are on dev 622ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 642ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 1163ms
         ✓ still refuses appended friction rows as uncommitted 817ms
         ✓ still refuses friction rows alone as uncommitted 632ms
         ✓ still refuses another dirty path as uncommitted 783ms
         ✓ still refuses an edited committed row as uncommitted 795ms
         ✓ still refuses a removed committed row as uncommitted 697ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 641ms
       ✓ deletes the proved local and remote branch at their landed tips 798ms
       ✓ retains the remote branch when origin refuses its conditional deletion 992ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1001ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1043ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 712ms
       ✓ still refuses as not-landed when a branch file differs from local dev 662ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 486ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 42425ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 962ms
   ✓ preserves the requested event for selected-workflow verification 440ms
   ✓ requires selected other-workflow success at the exact pushed head 1442ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 700ms
     ✓ a CI selection keeps the failed job names, capstone left out 346ms
     ✓ filters branch and PR discovery by configured workflow and exact head 450ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1140ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 938ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 914ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 810ms
     ✓ checks the named repository base and fails closed on missing evidence 334ms
     ✓ rejects MCP capstone jobs belonging to another run 308ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 322ms
     ✓ --fetch refreshes origin/<branch> before gating 348ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 337ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1073ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 413ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 642ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1029ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 455ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 402ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 401ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 507ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 542ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 303ms
     ✓ CLI: verdict JSON, body scan, exit codes 424ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 831ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 626ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 602ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 587ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 400ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1197ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1176ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 344ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 387ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1310ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 315ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 342ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 347ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 332ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 342ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 348ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 351ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (283 tests) 51263ms
   ✓ closed workflow runs do not supply a slop base to the full gate 690ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 491ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2381ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 948ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 768ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 313ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 648ms
     ✓ numbers runs within the workflow's active run and per step 724ms
     ✓ a PASS test-run row records no failed tests 666ms
     ✓ preserves the formal result when local evidence capture is unavailable 910ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 447ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 905ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 346ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 736ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 537ms
     ✓ --since-pass-of skips failing runs and steps it does not name 824ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 667ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 459ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 416ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 445ms
     ✓ a deleted file that no file mentions passes and the log says so 318ms
     ✓ a failed importer search runs the whole check 448ms
     ✓ --changed-since=feature-base starts at the feature's start commit 493ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 381ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 605ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 310ms
     ✓ uncommitted code blocks the receipt until it is committed 511ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 317ms
     ✓ only the required push gate records a receipt 381ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 485ms
   ✓ bkit tests red / green (54)
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 303ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 441ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 602ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 319ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 485ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 378ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 699ms
     ✓ takeover (8)
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 324ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 414ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 307ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 399ms
       ✓ a resumed tests red skips a taken-over entry 327ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 392ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 588ms
     ✓ green: a passed-accepted test is already landed, not a gap 303ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 351ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 416ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 432ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 429ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 557ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 448ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 311ms
     ✓ green: lists each gap kind, with the runner output 303ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 585ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 383ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 325ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 713ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 31381ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 459ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 318ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 538ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 3754ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2813ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 758ms
     ✓ a genuinely new finding fails the gate 550ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 544ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 619ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 586ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 869ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 370ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 370ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 386ms
     ✓ refuses docs/templates/sub/bkit-audit-x.md changed only below its bkit:end, beside an audit template changed only below 302ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 352ms
     ✓ --target=main refuses a change to an audit template's project section only 369ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 361ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 340ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 305ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 321ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 323ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 521ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 551ms
 ✓ .bkit/core/engine/commands/land.test.ts (46 tests) 27361ms
   ✓ pushToDev (32)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 790ms
     ✓ runs code.ts through its declared gate in the built checkout 818ms
     ✓ runs code.ts through its declared gate in the built checkout 833ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 851ms
     ✓ runs an audit template's project-section change through bkit:gate:min 974ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 705ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 786ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 762ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 429ms
     ✓ runs the full gate for replayed debug code 620ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 992ms
     ✓ installs local dependencies against the built target tree 1001ms
     ✓ runs the configured frozen install even without root dependencies 719ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 700ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 755ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 760ms
     ✓ never pushes local dev commits missing from origin/dev 771ms
     ✓ dev moved: rebuilds on the new dev and pushes again 1479ms
     ✓ dev moved before every push: exhausted, nothing landed 2139ms
     ✓ any other refusal is returned, not retried 904ms
     ✓ pushToDev replays a commit range onto origin/dev 932ms
     ✓ a replay retries on the new dev when dev moved 1441ms
     ✓ pushToDev log line names what it lands 751ms
     ✓ runs no git hooks in the throwaway checkout, and says so 755ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 815ms
     ✓ a push that fails without a server answer is returned once, never retried 695ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1079ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 861ms
     ✓ lands from a clone whose fetch refspec omits dev 843ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 919ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (272 tests) 274071ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 374ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1384ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 300ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 579ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 301ms
     ✓ writes no limits for a workflow with no ask point 312ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 312ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 396ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 620ms
       ✓ a new run in the same chat gets its own session row 360ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 515ms
       ✓ workflows start writes a session row with platform unknown when no host is found 540ms
       ✓ a run resumed in another host gets a second session row naming that host 767ms
     ✓ opens the next run after a finished one, and after another workflow's run 323ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 371ms
     ✓ design / plan / build / debug book in the current worktree 360ms
     ✓ --lock-held checks the lock is ours 369ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 301ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 534ms
   ✓ bkit workflows start — resume facts (12)
     ✓ an OPEN decision of an earlier run never resurfaces 381ms
     ✓ openDecision carries the Source changed header 316ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 587ms
     ✓ openDecision gate is null without the header 347ms
     ✓ openDecision gate ignores a Gate line below the header 318ms
     ✓ reads Test attempt from a tests pause 339ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2188ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 524ms
     ✓ merged ship failure preserves label order while replacing stale next labels 310ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 646ms
     ✓ writes no row when status.jsonl does not exist 440ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 465ms
     ✓ aborts a rebase only when one is in progress 903ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 762ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 674ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 483ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1439ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 397ms
     ✓ --max-exceeded says a handover is due without any sentinel 429ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 366ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 420ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 459ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 494ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 366ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 368ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 376ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 394ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 325ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 428ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 405ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1394ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1413ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 688ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 712ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 587ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 628ms
     ✓ skips an error file in the log folder that is a directory 639ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 671ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 604ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 634ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 360ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 369ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 365ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 370ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 310ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 364ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 577ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 367ms
     ✓ a debug run in SOAK mode always needs a handover 343ms
   ✓ bkit workflows close (32)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1333ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 960ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 859ms
     ✓ records ending held and publish false on the workflow-done row 839ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 640ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 773ms
     ✓ an unwritable stats path is logged and never fails the close 770ms
     ✓ appends the completeness row before the workflow-done row 842ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 748ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 969ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1451ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 844ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 754ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1577ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 755ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 721ms
     ✓ --number without --outbox is a usage error 781ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 798ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 354ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 324ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2257ms
     ✓ --flush with nothing to record commits and pushes nothing 1092ms
     ✓ --flush carries the named worktree's logs into the dev commit 2003ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2442ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2756ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2229ms
     ✓ closePr titles the PR by the record it carries 2269ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 15001ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3814ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3104ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1930ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1995ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1849ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1885ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1952ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3111ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13107ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2927ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2699ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 3134ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1622ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1263ms
     ✓ a close that landed releases the lock 1584ms
     ✓ removes the worktree before it releases the lock 1616ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 1714ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1416ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 497ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 502ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 728ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1416ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1407ms
       ✓ a run closed by workflow-failed keeps no parked copy 1515ms
       ✓ a run closed by workflow-done keeps no parked copy 1409ms
       ✓ a FAILED run gets no row 1439ms
       ✓ a DONE run gets no row 1476ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1510ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 406ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ a resumed start with another session keeps the run's first link 547ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 361ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (5)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 630ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 982ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 456ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1029ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 425ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (332 tests) 277688ms
   ✓ bkit branches parse (2)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 600ms
     ✓ refuses a code conflict and aborts the rebase on the spot 550ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 594ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 503ms
     ✓ produces byte-identical output to merge=union 1068ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 728ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 811ms
     ✓ refuses a lockfile whose regenerate command fails 637ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1050ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1089ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 641ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 893ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1071ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1335ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 760ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 620ms
       ✓ runs (0) with the landed path count once dev moved 1106ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 494ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 781ms
         ✓ compares with origin/dev when local dev is behind it 1085ms
         ✓ names the ref it skipped on when local dev and origin/dev match 620ms
         ✓ errors (2) when --against is given as well 533ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1207ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1525ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2284ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 673ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 607ms
     ✓ --mode=abort pushes when the branch has no open PR 847ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 655ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 572ms
     ✓ --open-pr carries the MCP answer and skips gh 710ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1253ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1446ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2692ms
     ✓ skip-ci HEAD on the replay is refused 920ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2271ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 757ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1237ms
     ✓ a fetch that fails exits 10 594ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 730ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 702ms
     ✓ scan-diff attributes deletion to its old test ins… 674ms
     ✓ scan-diff consumes each moved assertion once and … 729ms
     ✓ scan-diff does not match identical assertions fro… 650ms
     ✓ scan-diff does not match the same leaf test name … 642ms
     ✓ scan-diff does not match a same-named test with d… 643ms
     ✓ scan-diff does not match a same-named test with c… 610ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 697ms
     ✓ --paths with no match exits 1 562ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 498ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 892ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 908ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 551ms
     ✓ scan-diff ignores a removed comment in a test file 500ms
     ✓ scan-diff ignores an assertion moved within the file 491ms
     ✓ scan-diff still reports a removed assertion 484ms
     ✓ scan-diff reports an assertion re-added only outside the test file 503ms
     ✓ scan-diff finds an added pytest mark skip 530ms
     ✓ scan-diff finds an added unittest skip 510ms
     ✓ scan-diff finds an added bare skip call 494ms
     ✓ scan-diff ignores a quoted skip in a documentation file 514ms
     ✓ scan-diff ignores a marker literal in a non-test source file 519ms
     ✓ scan-diff ignores an assertion whose expectation changed 476ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 473ms
     ✓ scan-diff reports a deleted test file 475ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 359ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 3811ms
     ✓ publishes local code with a CI running head before bookkeeping 3124ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3692ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2440ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1749ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2513ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1522ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1366ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2376ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1502ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1328ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 843ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 924ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 398ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1046ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1095ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 919ms
     ✓ --merge-docs skips an empty bkit:generate script 786ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 684ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 949ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1316ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 924ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1121ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1460ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 798ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 358ms
     ✓ exits 10 when the fetch fails 343ms
     ✓ refuses --merge-docs with --head, and an unknown --head 376ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 925ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 975ms
     ✓ sync writes --sentinel under a linked folder inside the repository 839ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 857ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 862ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 851ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 732ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 902ms
     ✓ a failed install stops ship (16) 726ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 824ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 824ms
     ✓ exits 10 when the fetch fails 544ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 405ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1599ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1430ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1408ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 777ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2306ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 655ms
     ✓ reports undeclared and runs nothing with an empty script 715ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 992ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1019ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 691ms
> [bkit] TRUNCATED HERE — 107 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 316ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 322ms
       ✓ real appended decision revisions reach only their run summary after resume 935ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower settles a revert of a raise at ours' ceiling less the lowering theirs carries
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 34097ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 2476ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2365ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 323ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 338ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 364ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2912ms
     ✓ does not fall back through a malformed later success receipt 1305ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 892ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 908ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1031ms
     ✓ a gate that has not finished leaves no failed receipt 666ms
     ✓ the restore step leaves another worktree's .failed file alone 620ms
     ✓ a pending attempt whose process is gone is not treated as running 2348ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 2065ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 624ms
     ✓ does not record a committed tree 611ms
     ✓ records no proof for a failed gate or lighter gate 972ms
     ✓ requires integration proof when integration is declared 1242ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2076ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 456ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 816ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 497ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 423ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 511ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 571ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 2055ms
> [bkit] TRUNCATED HERE — 50 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 4360ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2912ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1029ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1358ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 838ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2454ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1196ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1242ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit prs open (42)
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 310ms
     ✓ retries a failed create once, and exits 5 when it fails twice 387ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1360ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ drops the force-build marker from the title subject 309ms
     ✓ takes an explicit --subject 475ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 604ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ updates when a dev ruleset requires status checks 365ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ exits 80 without updating when gh cannot read dev's required checks 320ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 654ms
   ✓ bkit prs verbose-ci (4)
     ✓ strips the marker, with or without its bkit prefix 576ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 869ms
     ✓ counts files committed since --base 499ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 687ms
     ✓ runs nothing and exits 0 when no file changed 438ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 502ms
> [bkit] TRUNCATED HERE — 61 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 42363ms
   ✓ workflow shell fences (4)
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ checks the run proof before skipping an issue-less call 324ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 2284ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 518ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 32044ms
   ✓ best effort comment friction (4)
     ✓ records redacted exhausted comment friction with authorized fields 422ms
     ✓ continues after friction and diagnostic writes fail without recursion 349ms
     ✓ distinguishes fallback attempts from known delivery and lost reports 565ms
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 2934ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ rolls over after intervening comments external edits and deletion 406ms
     ✓ starts only new source after overflow or missing source 561ms
     ✓ uses exact new comment after a failed eligibility read 316ms
   ✓ bounded nonfatal publication (10)
     ✓ keeps multipart loss and duplicate handling bounded and nonfatal 302ms
     ✓ reserves new comment opportunity within total delivery budget 799ms
     ✓ contains preparation state lock and reconciliation exceptions 316ms
     ✓ attempts independent attention after routine uncertainty 370ms
   ✓ trackerTarget (3)
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 425ms
     ✓ invalidates missing corrupt and unsupported progress cache 1426ms
     ✓ contains cache read and write failures as standalone degradation 467ms
     ✓ uses legacy receipts and contains receipt failures 365ms
     ✓ records an engine-action row and skips the same key + body on a re-run 401ms
   ✓ label writes (5)
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ a host-made linked worktree holds the run 544ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1384ms
     ✓ runGit names ENOBUFS when output passes the limit 1435ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1845ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 455ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1174ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 15724ms
   ✓ bkit tasks currency (6)
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ counts commits behind origin/dev and the divergence age 805ms
     ✓ origin/dev unknown -> behindDev null, never a false '0 behind' (fix) 392ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 875ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 512ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ prints the upgrade advisory when the pin is older than the newest release 485ms
     ✓ stays quiet when the pin is current or ahead (the bkit repo's own dev) 576ms
     ✓ an unknown newest release (remembered registry failure) is null, never an error 548ms
     ✓ an unpinned repo reports nulls and asks no registry 671ms
   ✓ bkit repo preflight (4)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 776ms
     ✓ subdirectory root checks HEAD ancestors relative to root 3322ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 758ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 9837ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (78 tests) 16640ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 1400ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 2112ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 873ms
     ✓ challenge gate without --base sizes only the branch's own lines 1262ms
     ✓ challenge gate exits 5 when --base names no commit 375ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 1020ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 790ms
     ✓ follows summary cursors even when the first page is shorter than the limit 1233ms
     ✓ reports excluded intervals as unread even when pagination finishes 748ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 888ms
     ✓ reports an unread remainder at the page cap 700ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 734ms
     ✓ self-skips explicitly for an incompatible installed CLI without attempting logs 354ms
     ✓ rejects missing summaries instead of treating them as empty results 675ms
     ✓ reports a failed first page as unavailable 699ms
     ✓ pins provisioning and refuses an unsupported installed CLI without replacing it 468ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 711ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 548ms
     ✓ follows summary cursors even when the first page is shorter than the limit 3261ms
     ✓ reports excluded intervals as unread even when pagination finishes 2375ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 1288ms
     ✓ reports an unread remainder at the page cap 1084ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 1385ms
     ✓ self-skips explicitly for an incompatible installed CLI without attempting logs 430ms
     ✓ rejects missing summaries instead of treating them as empty results 732ms
     ✓ reports a failed first page as unavailable 788ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 35701ms
   ✓ bkit roadmap feature (7)
     ✓ is fail-open: an unwritable ledger is logged and the command still exits 0 326ms
   ✓ bkit roadmap mirror (8)
     ✓ writes the row in the worktree, then commits and pushes the same row on dev 4077ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 1420ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 3609ms
     ✓ a refused dev push is logged, never fails the close 4026ms
     ✓ an unreachable remote is logged, never fails the close 1246ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (68 tests) 14816ms
   ✓ pause settlement and live source change (9)
> [bkit] TRUNCATED HERE — 75 lines omitted. Dropped content was NOT read.
   ✓ bkit runtime detect — the gh probe (3)
     ✓ runtimeGithubCli=true when gh auth status succeeds 549ms
     ✓ runtimeGithubCli=false, loudly, with the last non-empty stderr line, when gh auth fails 407ms
   ✓ bkit runtime detect — worktree path and contract (5)
     ✓ re-derives per call: one run's answer does not leak into the next 353ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ a taken lock prints heldBy null 853ms
     ✓ reclaims an IN_PROGRESS run idle 30+ minutes 750ms
     ✓ reclaims a finished (DONE or FAILED) run's old lock 1052ms
     ✓ reclaims a fresh lock over a finished run: the lock file's age is not checked 375ms
     ✓ reclaims a fresh lock over an IN_PROGRESS run idle 30+ minutes 389ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ runs repo steps from the checkout top, then machine steps from the home folder 330ms
     ✓ --scope runs only that file's steps 386ms
     ✓ a failing or throwing step is reported and the next step still runs 445ms
     ✓ a broken file is reported and the other file's steps still run 347ms
     ✓ drops an invalid step and runs the valid ones 339ms
> [bkit] TRUNCATED HERE — 125 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 1099ms
     ✓ passes every rule on a clean head 554ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 441ms
stdout | .bkit/core/engine/commands/install/uninstall.test.ts > buildDecisionTable — markered-text format > docs/ > deletes the owned docs/templates/bkit-*.md and keeps the consumer's own templates
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 881 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 438 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1516ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 310ms
     ✓ limits execSync and execFileSync the same way 639ms
     ✓ stops a child that ignores SIGTERM at the remaining time 321ms
> [bkit] TRUNCATED HERE — 63 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 70 lines omitted. Dropped content was NOT read.
   ✓ #1079 — syncAreaMap migration, reconciliation and recovery (21)
     ✓ preserves a new-only map and creates the canonical starter when neither exists 410ms
     ✓ retains recoverable originals after a partial write failure 643ms
     ✓ rerun after interrupted migration with #components anchor and intro prose converges 336ms
     ✓ keeps non-semver tag citations when run from a linked worktree 469ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 3248ms
   ✓ bkit setup protect-main — apply (5)
     ✓ PUTs the policy requiring the default capstone check 534ms
     ✓ exits 6 when the PUT fails 366ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (56 tests) 6104ms
   ✓ bkit status resume (46)
     ✓ a build that stopped after Plan Convert resumes at Plan Convert (Step 4) 495ms
     ✓ a failed build-group-gate or a non-PASS verify resumes at Plan Verify (Step 8) for the same group 433ms
     ✓ challengeDone is true once a round-2 challenge has merged 362ms
     ✓ design: a completed step resumes at the next one 504ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ guardRepoConfig (6)
     ✓ passes when only another key changed, such as a branch's upstream 341ms
     ✓ fails the test whose temp-repo `git init` re-initialised the checkout, and puts core.bare back 399ms
     ✓ fails a fixture identity written through a leaked GIT_DIR, and removes it 457ms
     ✓ fails a write from a test whose cwd is the checkout itself, and restores the old identity 337ms
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (22 tests) 12959ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 3341ms
     ✓ shell-permissions › generated Claude and OpenCode rows deny git stash drop and git stash clear, with and without global git options 1430ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 2428ms
> [bkit] TRUNCATED HERE — 76 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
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

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-22qFpt/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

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

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nmA80V/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nmA80V/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nmA80V/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nmA80V/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nmA80V/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nmA80V/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nmA80V/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nmA80V/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nmA80V/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nmA80V/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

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

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yq0WYZ/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yq0WYZ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yq0WYZ/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yq0WYZ/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yq0WYZ/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yq0WYZ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yq0WYZ/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yq0WYZ/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yq0WYZ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yq0WYZ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yq0WYZ/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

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

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6xsFuD/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6xsFuD/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6xsFuD/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6xsFuD/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6xsFuD/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6xsFuD/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6xsFuD/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6xsFuD/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6xsFuD/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6xsFuD/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6xsFuD/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 1236ms
   ✓ renderAntigravityAgentsSkills (4)
     ✓ is idempotent — a second render writes nothing 311ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CAylDT/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CAylDT/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CAylDT/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CAylDT/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CAylDT/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CAylDT/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CAylDT/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CAylDT/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CAylDT/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CAylDT/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIMC0L/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIMC0L/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIMC0L/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIMC0L/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIMC0L/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIMC0L/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIMC0L/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIMC0L/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIMC0L/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIMC0L/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIMC0L/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIMC0L/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIMC0L/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIMC0L/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIMC0L/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIMC0L/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIMC0L/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIMC0L/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIMC0L/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dIMC0L/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 1239ms
   ✓ Harvest dedup by per-kind composite identity (WS4-T2) (3)
     ✓ repeat harvest of same rows does not duplicate (idempotent) 319ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-hZEnfB/architecture.md — skipping (expected exactly one start/end)

 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 1060ms
   ✓ agent wording (9)
     ✓ installed copies in this checkout carry none of the swept phrases 390ms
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

stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

 ✓ .bkit/core/engine/render/hosts.test.ts (148 tests) 312ms
 ✓ .bkit/core/engine/install/write.test.ts (132 tests) 1135ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 667ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 1835ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 1574ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (60 tests) 346ms
 ✓ .bkit/core/engine/render/trackers.test.ts (110 tests) 580ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (57 tests) 682ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 556ms
 ✓ .bkit/core/engine/shared/settings.test.ts (47 tests) 196ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (113 tests) 227ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (309 tests) 558ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 462ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 647ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 479ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (106 tests) 361ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (35 tests) 329ms
 ✓ .bkit/core/engine/render/models.test.ts (39 tests) 196ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 686ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 578ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 901ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 692ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 735ms
   ✓ whole node_modules symlinks are confined to the read-only allowlist (4)
     ✓ tracked test files and scripts linking a whole node_modules folder equal the exact allowlist 717ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 641ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 1028ms
   ✓ no test file sets a bare limit (2)
     ✓ no test file sets a bare numeric test or hook limit 552ms
   ✓ no test file sets a limit through a named constant (2)
     ✓ no test file sets a numeric test limit through a named constant 450ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 590ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 479ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (79 tests) 384ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 342ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 472ms
   ✓ journal identifier boundaries (2)
     ✓ invalid run identifiers avoid IO while valid identifiers retain engine-call journaling 415ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 367ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (53 tests | 3 skipped) 326ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 421ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-DgTpdp/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 451ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 294ms
(node:57008) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:57008) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (85 tests) 611ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 405ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 168ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests) 226ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 311ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (42 tests) 237ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 716ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 305ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 157ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 118ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 165ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 157ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (27 tests) 376ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 324ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 328ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 232ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 236ms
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

 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 175ms
 ✓ .bkit/core/engine/commands/stats.test.ts (15 tests) 169ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (12 tests) 172ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 142ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 175ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 283ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 313ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 164ms
stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > writes the file when absent and records the write
[test] core: .bkit/allowlist.json

 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 74ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 134ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (26 tests) 85ms
(node:69830) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:69830) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:69830) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:69830) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 334ms
   ✓ consumer-facing names carry the bkit prefix (6)
     ✓ workflow and job display names 318ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 63ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 239ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 70ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 103ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 95ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 54ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 134ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 70ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 116ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (12 tests) 115ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 264ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 144ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 204ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 436ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 36ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 205ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 38ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 182ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 38ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 302ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 165ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (7 tests) 35ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 33ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797388603806.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797388603811.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797388603814.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1797388603875.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 221ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 92ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 82ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 34ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 31ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 113ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 184ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 73ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (4 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 256ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 139ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (19 tests) 49ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 40ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 16ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (7 tests) 24ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 11ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 16ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 21ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 12ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 14ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 13ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 14ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 16ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 15ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 10ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 15ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 10ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 8ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 8ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 8ms

 Test Files  197 passed (197)
      Tests  9950 passed | 3 skipped (9953)
   Start at  12:28:08
   Duration  520.17s (tests 95%, import 2%, setup 1%, transform 1%)

    Isolate  197 workers spawned · ~358ms startup each (spawn + environment, per file)
             at least ~17.26s faster with isolate: false — reuses workers across files instead of one per file

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797388087461-19967-59189f74fcb1-l7FfiJ/reports/vitest-26952.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797388087461-19967-59189f74fcb1-l7FfiJ/reports/node-26537.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (182.85925ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (179.05725ms)
✔ format skips a changed symlink instead of failing on it (2046.03075ms)
✔ format still fails a changed regular file prettier would rewrite (2104.2495ms)
✔ passes the limit args to the node --test stage (5662.960541ms)
✔ a changed workflow or prompt file runs the text ceiling test (269982.802291ms)
✔ a deleted tracked prompt file runs the text ceiling test (125.110541ms)
✔ a missing ceiling test file fails the named stage when a text path changed (103.161541ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (129.299875ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (113.304625ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (43.870292ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (3173.528542ms)
✔ prose stage passes on a clean changed covered .md file (3341.44775ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1769.902084ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (2052.63125ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (8331.232542ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (3204.31325ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (3386.17125ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (17.059916ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (1881.470625ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (230.609ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (1154.5195ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (549.185042ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (523.997334ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (743.787917ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (1237.430625ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (940.891291ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (903.0945ms)
ℹ tests 28
ℹ suites 0
ℹ pass 28
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 305970.381208

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797388087461-19967-59189f74fcb1-l7FfiJ/reports/bats-X7qyoq tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..24
ok 1 stub: a response script keeps argv and exit status through the stable executable # in 65 ms
ok 2 stub: a missing response script fails instead of using the normal fixtures # in 50 ms
ok 3 stub: the response selector is cleared before running its body # in 57 ms
ok 4 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 68 ms
ok 5 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 65 ms
ok 6 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 50 ms
ok 7 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 63 ms
ok 8 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 84 ms
ok 9 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 49 ms
ok 10 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 101 ms
ok 11 stub: --paginate emits one document per page; --slurp collapses them into an array # in 156 ms
ok 12 refresh builds the register from the staged files, not HEAD or unstaged edits # in 834 ms
ok 13 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 584 ms
ok 14 refresh drops a file deleted in the index from the build # in 471 ms
ok 15 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 641 ms
ok 16 a run replaces the text between the markers and leaves the text outside them unchanged # in 309 ms
ok 17 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 210 ms
ok 18 an absent doc is built from the starter # in 161 ms
ok 19 a doc with one marker stops the run and is not written # in 155 ms
ok 20 a doc with the markers out of order stops the run and is not written # in 158 ms
ok 21 a hand-written doc without markers stops the run and is not written # in 156 ms
ok 22 a marker named inside a sentence is not taken for a marker line # in 163 ms
ok 23 the sweep prints the summary line the lane greps for # in 926 ms
ok 24 the lane's grep pattern rejects output without the summary line # in 45 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/before/index.test.ts .bkit/core/engine/checks/before/index.ts .bkit/core/engine/checks/before/repo.test.ts .bkit/core/engine/checks/before/repo.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/analysis.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/stats.test.ts .bkit/core/engine/commands/stats.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.ts .bkit/core/engine/ledgers/status.test.ts .bkit/core/engine/ledgers/status.ts .bkit/core/engine/ledgers/telemetry.test.ts .bkit/core/engine/ledgers/telemetry.ts .bkit/core/engine/shared/settings.test.ts .bkit/core/engine/shared/settings.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/before/index.test.ts .bkit/core/engine/checks/before/index.ts .bkit/core/engine/checks/before/repo.test.ts .bkit/core/engine/checks/before/repo.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/analysis.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/stats.test.ts .bkit/core/engine/commands/stats.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.ts .bkit/core/engine/ledgers/status.test.ts .bkit/core/engine/ledgers/status.ts .bkit/core/engine/ledgers/telemetry.test.ts .bkit/core/engine/ledgers/telemetry.ts .bkit/core/engine/render/__snapshots__/bkit-build.none.txt .bkit/core/engine/render/__snapshots__/bkit-debug.none.txt .bkit/core/engine/render/__snapshots__/bkit-design.none.txt .bkit/core/engine/render/__snapshots__/bkit-plan.none.txt .bkit/core/engine/render/_ … [bkit] line shortened, 1508 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/jsonl.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/prompts/bkit-debug-abort-handover.md --glob=.bkit/core/workflows/bkit-build.md --glob=.bkit/core/workflows/bkit-debug.md --glob=.bkit/core/workflows/bkit-design.md --glob=.bkit/core/workflows/bkit-plan.md --glob=.bkit/core/workflows/bkit-ship.md --glob=DETAILS.md --glob=docs/capabilities.md --glob=docs/data-schema.md --glob=docs/observability.md
✔ 0 errors, 0 warnings and 0 suggestions in 13 files.
passed: true
skipped: null
files: 13

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] 2 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 1970 of 4509 lines (160 KB of 374 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
