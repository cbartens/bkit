
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts dist/commands/workflow/decisions.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts dist/commands/workflow/decisions.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open

 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 77213ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 883ms
   ✓ preserves the requested event for selected-workflow verification 420ms
   ✓ requires selected other-workflow success at the exact pushed head 1359ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 613ms
     ✓ a CI selection keeps the failed job names, capstone left out 341ms
     ✓ filters branch and PR discovery by configured workflow and exact head 419ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 884ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 811ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1376ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1241ms
     ✓ checks the named repository base and fails closed on missing evidence 343ms
     ✓ rejects MCP capstone jobs belonging to another run 450ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 403ms
     ✓ --fetch refreshes origin/<branch> before gating 480ms
     ✓ --capstone-only (ship post-merge) (6)
       ✓ a cancelled capstone is 15; a completed run without the capstone is 13 411ms
       ✓ a required lane that was skipped does not refuse: the capstone alone decides 422ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 765ms
       ✓ a source change past the validated head refuses (17) and names the path 345ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 599ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1155ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 502ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 924ms
     ✓ a failed re-trigger push names the cause in the log 580ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1514ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 2194ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 761ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 581ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 897ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 819ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 363ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1133ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 1135ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 452ms
     ✓ CLI: verdict JSON, body scan, exit codes 690ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 398ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1776ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 1079ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 1031ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1155ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 897ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 484ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 308ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 541ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 407ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1551ms
       ✓ a wait that runs out exits 11 and writes no ship-merge-ci row 388ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 542ms
       ✓ without --repo no call gains a --repo flag 601ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 2606ms
     ✓ an unmoved head needs no CI wait: validated at the code head, nothing dispatched 409ms
     ✓ exits 1 when the PR head cannot be read, 80 when gh needs auth 340ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 403ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 437ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 443ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 383ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 440ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 437ms
     ✓ debug: a failure test run is a failed run 519ms
     ✓ debug: a timed_out test run is a failed run 578ms
     ✓ debug: a startup_failure test run is a failed run 470ms
     ✓ debug: a test run still in progress or cancelled is not returned 418ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 473ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 405ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 791ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 650ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 998ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 590ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 572ms
     ✓ --file and --step go together 480ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 3502ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 809ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 526ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 573ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 787ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 680ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 728ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 758ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 796ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 1011ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (113 tests) 109636ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 930ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1200ms
     ✓ says so when the adopted worktree has no hooks directory 514ms
     ✓ does not report a ~ hooks directory that exists 419ms
     ✓ names no package install for a missing hooks directory outside the checkout 411ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 367ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 527ms
     ✓ may debug in place on dev 360ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1163ms
     ✓ debug in place on dev from a linked worktree records its own checkout 799ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 878ms
     ✓ a new run of the same FID rewrites startSha 1227ms
     ✓ a resume of the same FID reuses the record 1134ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1756ms
       ✓ drops a commit id that is not on the branch 2471ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 2726ms
       ✓ writes an empty commit list when the run has no run-commits row 3068ms
       ✓ ignores a row from before the open run started 2066ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2817ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 3175ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 2630ms
       ✓ ignores the row on origin/dev when the run there is closed 2758ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 2106ms
         ✓ wins over the row on origin/dev, which is then not needed 2922ms
         ✓ wins over the row in the checkout's own log while the run is open 2276ms
         ✓ still drops a commit id that is not on the branch 2570ms
         ✓ is ignored and removed when the checkout's log shows the run closed 2488ms
         ✓ is ignored when it was parked for another workflow 2871ms
         ✓ is removed once the record is rebuilt 2710ms
         ✓ is removed when the live record already stands for the open run 2397ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 1108ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 1190ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1467ms
     ✓ a stale record without a lock is replaced 1827ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 1370ms
     ✓ refuses inherited unpublished dev commits in every ship mode 4510ms
     ✓ names inherited commits and ship recovery in the refusal 1056ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 1682ms
     ✓ ship names a missing feat branch 377ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 1078ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 407ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 457ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 439ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 562ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 461ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 406ms
     ✓ never commits an entry only the main checkout's copy list names 601ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 572ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 351ms
     ✓ tells a caller inside the removed worktree where to cd 431ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 992ms
       ✓ preserves staged-only mode during landed cleanup 1165ms
       ✓ preserves staged-only type during landed cleanup 1198ms
       ✓ preserves staged-only deletion during landed cleanup 1215ms
       ✓ removes landed staged content when both index and working contents are on dev 1291ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 1312ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 2921ms
         ✓ still refuses appended friction rows as uncommitted 1321ms
         ✓ still refuses friction rows alone as uncommitted 1316ms
         ✓ still refuses another dirty path as uncommitted 1485ms
         ✓ still refuses an edited committed row as uncommitted 1313ms
         ✓ still refuses a removed committed row as uncommitted 1496ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 1290ms
       ✓ deletes the proved local and remote branch at their landed tips 1222ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1489ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1971ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1805ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 1236ms
       ✓ still refuses as not-landed when a branch file differs from local dev 1725ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 484ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 448ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 457ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 815ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (296 tests) 118603ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1515ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 473ms
     ✓ finishes a CI round only with its own failed job count 301ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 470ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 470ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 402ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 652ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 609ms
   ✓ bkit steps gate (8)
     ✓ fails when the row does not list the artifact, or carries another attempt 326ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 399ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 487ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 650ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 399ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 592ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 319ms
       ✓ keeps derived text out of comment bodies and commit descriptions 742ms
       ✓ rejects overlapping artifact roles after attempt expansion 416ms
       ✓ rejects filesystem aliases across authored and derived roles 386ms
       ✓ a PENDING in --artifact still refuses while a --derived-artifact is passed 316ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 421ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 513ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 683ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 559ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 716ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1037ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 985ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 570ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 421ms
     ✓ --attempt-of checks the row carries the derived counter 374ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 1060ms
     ✓ writeStepRow refuses when a recorded path changed 1057ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 642ms
     ✓ writeStepRow appends its commit sha to the record 1007ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 792ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 363ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 782ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 721ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1146ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 509ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1037ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 801ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 756ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 470ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1218ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 515ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 448ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 742ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 714ms
     ✓ the tests step's finish passes its own group's and taken-over tests 864ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 437ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 515ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 517ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 579ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 685ms
     ✓ the refusal names the recorded baseline to restore 576ms
     ✓ refuses a later code step that changes a BLOCKED change again 596ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 699ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1063ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 742ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 538ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 671ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 535ms
     ✓ the same contradicted finish run again adds no second task or row 709ms
     ✓ exit 11 adds a takeover while the owning task is open 617ms
     ✓ a mixed refusal names both tests and words the problem for each kind 685ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 620ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 478ms
     ✓ preserves the baseline blob in a legacy additive change record 632ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 1143ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 935ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 1173ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 1008ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 707ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 465ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 712ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 932ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 1204ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 832ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 1516ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 422ms
     ✓ does not count an artifact the run found committed when it started 487ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 352ms
     ✓ commits a package.json change outside bkit.workflows 571ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 956ms
   ✓ bkit steps finish (28)
     ✓ counts a verify gap line ending Fixable with a bold label 329ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1579ms
     ✓ the gaps-remediate and holistic steps build the output too 2397ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 612ms
     ✓ an empty bkit:generate script counts as undeclared 671ms
     ✓ a step that is not a code step never runs bkit:generate 636ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 2275ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1754ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1556ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1014ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1603ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1471ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 901ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1622ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1196ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1045ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1488ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2951ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 993ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 942ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 816ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1181ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 894ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1107ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 871ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1023ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 634ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1137ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 423ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 451ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 488ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 54733ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 614ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 428ms
     ✓ brand-new untracked ledger is staged and committed 328ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 357ms
     ✓ path containing a space is staged and committed 445ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 387ms
     ✓ staging failure: exit 4 and no commit is created, no false success 383ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 496ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 478ms
     ✓ empty pathspec list: exit 6, and an unrelated staged file is not swept into a commit 417ms
     ✓ --mode=stage stages the sweep but creates no commit 394ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 1321ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 677ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 487ms
     ✓ scope=pr refuses to commit on dev (exit 12) with nothing committed 303ms
     ✓ scope=pr refuses to commit on a detached HEAD (exit 12) with nothing committed 346ms
     ✓ --root defaults to the working directory 321ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 1029ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 891ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 488ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 839ms
     ✓ commits a deleted literal file and a filename beginning with two dots 968ms
     ✓ commits a new dangling symlink as one file 629ms
     ✓ refuses removed directories and staged directory replacements without changing the index 565ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 559ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 392ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 902ms
     ✓ --path records its commit on the run's record, like every other commit mode 1077ms
     ✓ a recorded ledger commits only the rows the run appended 1087ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 1015ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 1071ms
     ✓ commitBookkeeping refuses when a recorded path changed 545ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 670ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 710ms
     ✓ under --mode=commit counts the squashed paths as something to commit 590ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 389ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 364ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 345ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 670ms
     ✓ a source file in the range: exit 7, path listed 476ms
     ✓ only-bookkeeping refuses a wildcard or climbing --fid instead of passing a source change 474ms
     ✓ only-bookkeeping refuses --month=* from the command line 331ms
     ✓ another FID's plan file in the range: exit 7 391ms
     ✓ from not an ancestor of to: exit 7 353ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 4166ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 538ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 364ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 476ms
     ✓ the correction-events file has mode 0600 569ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 592ms
     ✓ issues the same operation for rows whose keys are reordered 412ms
   ✓ bkit ledgers append --operation (6)
     ✓ returns durable append receipt and permits a deliberate same-key update 358ms
     ✓ keeps ledger operation intents and receipts out of committed book paths 1247ms
     ✓ refuses --issue-operation without an invocation or beside --operation, writing nothing 350ms
   ✓ parked run commits (3)
     ✓ round-trips the record's start, commits and pushed list for its workflow 842ms
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 557ms
     ✓ is invisible to the record listing and removes by fid 505ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 341ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 922ms
     ✓ real ledger append refuses supplied attribution without changing bytes 920ms
     ✓ an agent revision of an owner decision key is refused before any write 601ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 591ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 404ms
       ✓ real appended decision revisions reach only their run summary after resume 1588ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 54713ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 5151ms
     ✓ a foreign commit made mid-run never reaches the remote 4209ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 9436ms
     ✓ push from a level local dev is a plain push 3507ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 7077ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 4672ms
     ✓ two records on dev: each push selects its own FID's commits 7366ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 2875ms
     ✓ close commit tree excludes foreign files 6550ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 3866ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 36664ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ writes friction to the run's own book root 477ms
     ✓ a call launched from a git hook writes no engine-call row 796ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 1407ms
     ✓ branches anchor-read with a plan --file journals into the active run 323ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 1370ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 962ms
     ✓ completes missing subagent attribution before a real append 631ms
   ✓ canonical ledger reads on real files (1)
     ✓ distinguishes unreadable missing malformed and clean ledger coverage without writing 466ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 759ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2993ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 849ms
     ✓ resolves a pending ledger intent after its invocation is stale 926ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 531ms
     ✓ refuses to re-append a partly landed block after a foreign writer appended 462ms
     ✓ prepares afresh when nothing landed and a foreign row followed 442ms
     ✓ receipts a lost-response block that a rebase moved behind upstream rows instead of appending it again 438ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 15480ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1704ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 2299ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 688ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1898ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 8208ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 1282ms
     ✓ workflow progress command wiring progress specialized completion producers 3975ms
     ✓ workflow progress command wiring progress gate only completions 417ms
     ✓ progress excludes noncompletions 1299ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (123 tests) 15342ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 606ms
     ✓ keeps each context's own section banner and drops every other context's 1583ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ clamps a ci block with the ci profile and a runtime block without it 371ms
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 605ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 445ms
     ✓ --base narrows the range to the commits after a group's start sha 480ms
     ✓ diff from a group start covers only the group's commits 378ms
     ✓ an empty range writes a one-line note and zero numbers 371ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 463ms
     ✓ --reset-log empties the step's clamp log before the record lands 641ms
     ✓ whole: nothing omitted and no copy kept 331ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 422ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 304ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 600ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 717ms
     ✓ featureBase uses the origin/dev meeting point when there is no local dev 315ms
     ✓ context diff without --base leaves out an unpushed local dev commit 518ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (207 tests) 62345ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 448ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 337ms
     ✓ decisions skip exits 1 when the Source changed header is missing 356ms
     ✓ decisions skip exits 1 when an item is not Accept 518ms
     ✓ decisions skip exits 1 when the loop question is not Decide 524ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 522ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 1440ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 540ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 399ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 379ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 342ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 315ms
     ✓ pending --defer keeps the answer and marks it needs-decision 367ms
     ✓ --defer letters the options in the deferral row 326ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 513ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 783ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 721ms
     ✓ recommends Decide when the last round changed no source 487ms
     ✓ recommends Try again when the last round made progress 673ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 526ms
     ✓ base check all in adopt mode adds the merge sentence 344ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 405ms
     ✓ a used-up limit with ask false recommends Decide, and Stop with no items of its own 448ms
     ✓ Try again is offered for every base verdict 1119ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 323ms
   ✓ bkit decisions record (16)
     ✓ writes a settled row with its evidence for plan.questions and design.questions 303ms
     ✓ refuses settled-questions files with subheadings or an empty section instead of silently exiting 0 389ms
   ✓ bkit decisions record --from-grill (7)
     ✓ --from-grill refuses an assumed answer that only repeats the default's option letter 340ms
   ✓ decision provenance on new pauses (6)
     ✓ strict new recommendation checks preserve both historical pause layouts 667ms
     ✓ headless apply and record carry the step 368ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 512ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 328ms
     ✓ an owner answer settles a pause whose automatic Stop stays listed 311ms
     ✓ a live-session apply --by=headless on a pause whose loop already took an automatic Stop asks instead of stopping again 355ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 1496ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 824ms
   ✓ bkit decisions route (7)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 7462ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 3266ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 3693ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 2262ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 2093ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1266ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 2754ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 1034ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (2)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 448ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (92 tests) 3239ms
   ✓ bkit counters route --point (9)
     ✓ route and max return ask false by default for non-grill points and true for design.grill 464ms
   ✓ bkit counters grant (6)
     ✓ grant at an ask:false debug or ship point needs an owner answer after the pause 302ms
   ✓ bkit counters progress (19)
     ✓ judges codeChanged on source only, from the rounds' parent commits 343ms
     ✓ judges codeChanged between the compared same-scope rounds 337ms
 ✓ .bkit/core/engine/commands/lib.test.ts (82 tests) 6944ms
   ✓ repo facts on a real repository (5)
     ✓ a host-made linked worktree holds the run 435ms
     ✓ ship: the tree it runs in — the worktree being shipped, or the adopted checkout 324ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1379ms
     ✓ runGit names ENOBUFS when output passes the limit 971ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1020ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 370ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1079ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (56 tests) 2804ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 2236ms
   ✓ bkit guard retries (7)
     ✓ bkit guard retries › lists the retry lines since the given time 311ms
     ✓ bkit guard retries › a second roll-up over the same retries raises no count 355ms
     ✓ bkit guard retries › two roll-ups at once count each retry once 315ms
     ✓ bkit guard retries › a retry before --since is counted by a later run with an earlier --since 406ms
     ✓ bkit guard retries › never writes command text into .bkit/friction.jsonl 304ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (127 tests) 8340ms
   ✓ bkit status route (22)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 1559ms
   ✓ bkit status invocation (10)
     ✓ records the issued invocation in the run status log and rebuilds a deleted receipt 336ms
     ✓ binds group and attempt and registers setup, remediation and ship steps 381ms
   ✓ bkit status resume with an unticked takeover task (3)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 1787ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (394 tests) 1184ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 1107ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 996ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (98 tests) 1655ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 841ms
   ✓ bkit challenge merge with the real ledger commands (2)
     ✓ an out-of-goal row passes the ledger check and triage keeps it Exempt 339ms
     ✓ steps finish rows from two rounds drive the round-2 merge to pause on a stuck trend 498ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 423ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 350ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (77 tests) 782ms
   ✓ question option format: one layout across the corpus (12)
     ✓ counts the option lines found per directory 440ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 99ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 35ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 115ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 202965ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1083ms
     ✓ isolates two overlapping executed gates sharing requested output paths 2245ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1773ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 2565ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 5445ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 3769ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 2536ms
     ✓ uses tested on a local formal row with no source discriminator 5497ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 9619ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 6861ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 9277ms
     ✓ diagnostic comparison runs each unchanged failed file once 3029ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 2576ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 1377ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1964ms
     ✓ cannot verify a comparison when the runner edits the tracked source 3022ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 5038ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 2901ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 8866ms
     ✓ does not attribute a later report generation to the original suite 3838ms
     ✓ compares distinct classes in one file with one runner invocation 4055ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 10038ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 2152ms
     ✓ keeps gate generations separate across resume and reused log retries 4505ms
     ✓ recognizes passing reports and custom logs by captured provenance 3191ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 6180ms
     ✓ rejects source edits and unsafe generated output claims 15039ms
     ✓ invalidates passing observations when source or capture changes during comparison 9788ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 6054ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 1516ms
     ✓ a failing file absent at the base commit is the branch's 812ms
     ✓ no JUnit report reads unknown 366ms
     ✓ an undeclared bkit:test:file reads unknown 701ms
     ✓ a failed base install reads unknown and removes the worktree 746ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 1140ms
     ✓ copies the worktreeCopy entries into the base checkout 1635ms
     ✓ no origin/dev ref reads unknown 450ms
     ✓ a base file run that writes no report reads unknown 1430ms
     ✓ a missing required flag is a usage error 358ms
     ✓ a passing CI run at the exact base sha settles none without a local run 686ms
     ✓ a CI run that cannot settle the base falls back to the local run 7897ms
     ✓ a pull_request-event CI run at the base sha does not settle none 988ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 1010ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 929ms
     ✓ the base test run does not inherit the hooks-off git config 1023ms
     ✓ adopt follows the run's runtimeWorktrees 1893ms
     ✓ worktreeInstall off reads unknown 624ms
     ✓ preserves pinned plain base numbers and nested-report case order 4516ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 3342ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 10380ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 7161ms
     ✓ refuses to overwrite a symlink target at --out 3612ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 1974ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 3489ms

 Test Files  25 passed (25)
   Affected  25 of 268 test files (related to 3 files)
      Tests  2368 passed (2368)
   Start at  07:50:57
   Duration  203.24s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797457856944-87336-9e77c403368e-dQ8ncU/reports/vitest-87586.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/repo/ledger-integrity.test.ts .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/audits/workflows/question-option-format.test.ts .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts .bkit/core/engine/commands/ci/ci.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/tests-changed.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/ledgers/compact.test.ts .bkit/core/engine/ledgers/journal.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (283 tests) 75981ms
   ✓ closed workflow runs do not supply a slop base to the full gate 1408ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 959ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 4696ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1874ms
   ✓ Darwin helper clock identity (5)
     ✓ expires conservatively for unreadable Darwin identity null 334ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1278ms
   ✓ bkit tests run (14)
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 496ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 307ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 304ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 528ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 441ms
     ✓ clears a previous attempt's reports before the gate runs 312ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 409ms
     ✓ a log under the outbox is named main-checkout relative in the record 385ms
     ✓ a log small enough is copied whole: not clamped, raw null 337ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1256ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 446ms
     ✓ numbers runs within the workflow's active run and per step 1114ms
     ✓ tests run --file records the tested snapshot on its test-run row 506ms
     ✓ a FAIL test-run row records each failing case as file and name 440ms
     ✓ a PASS test-run row records no failed tests 1209ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 522ms
     ✓ preserves the formal result when local evidence capture is unavailable 1223ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 616ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1747ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 808ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 476ms
     ✓ the nothing-to-run row records the tested snapshot 507ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 587ms
     ✓ an empty selection whose raw log cannot be written records no PASS 468ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1293ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1122ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1961ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1178ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 647ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 672ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 584ms
     ✓ a deleted file that no file mentions passes and the log says so 437ms
     ✓ a failed importer search runs the whole check 581ms
     ✓ --changed-since=feature-base starts at the feature's start commit 657ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 514ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 1037ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 480ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 492ms
     ✓ a failing required push gate leaves the failed marker 352ms
     ✓ uncommitted code blocks the receipt until it is committed 633ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 445ms
     ✓ only the required push gate records a receipt 546ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 517ms
   ✓ bkit tests red / green (54)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 314ms
     ✓ a file that fails to load is a red of kind red-not-loaded 367ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 381ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 618ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 705ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 446ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 622ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 418ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 884ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 365ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 348ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 498ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 350ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 446ms
       ✓ a resumed tests red skips a taken-over entry 432ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 475ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 778ms
     ✓ green: a passed-accepted test is already landed, not a gap 344ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 351ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 364ms
     ✓ green: --group audits only that group's tasks 332ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 553ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 552ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 526ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 496ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 611ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 342ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 535ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 337ms
     ✓ green: lists each gap kind, with the runner output 372ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 674ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 303ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 383ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 387ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 311ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 311ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1058ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 345ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (207 tests) 30142ms
   ✓ bkit decisions skip (9)
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 385ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun false when an item stands beside the loop question 343ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 336ms
     ✓ recommends Decide when the last round changed no source 308ms
     ✓ recommends Try again when the last round made progress 371ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 308ms
     ✓ Try again is offered for every base verdict 480ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 482ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 306ms
   ✓ bkit decisions route (7)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 3162ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 2496ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 2368ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1430ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1720ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1034ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 1862ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 540ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (2)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 348ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 30143ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 308ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 658ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 381ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 353ms
     ✓ scope=pr refuses to commit on dev (exit 12) with nothing committed 526ms
     ✓ --root defaults to the working directory 305ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 344ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 323ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 365ms
     ✓ commits a deleted literal file and a filename beginning with two dots 488ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 330ms
     ✓ --path records its commit on the run's record, like every other commit mode 586ms
     ✓ a recorded ledger commits only the rows the run appended 639ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 684ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 502ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 366ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 314ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 2818ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 697ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 342ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 440ms
     ✓ lands a standalone corrected candidate and reports the spend 306ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 354ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 500ms
     ✓ real ledger append refuses supplied attribution without changing bytes 408ms
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 676ms
 ✓ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts (156 tests) 164966ms
   ✓ .husky/pre-push delete-only push (6)
     ✓ .bkit/templates/.husky/pre-push: a delete mixed with an update → gates still run 443ms
     ✓ .bkit/templates/.husky/pre-push: empty stdin → gates still run 437ms
     ✓ .husky/pre-push: a delete mixed with an update → gates still run 434ms
     ✓ .husky/pre-push: empty stdin → gates still run 435ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 411ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 583ms
     ✓ tag delete alongside that tag → still skipped 529ms
     ✓ tag on a commit no origin branch holds → gates run 870ms
     ✓ tag pushed with a branch → gates run 933ms
     ✓ release branch with the files of origin/dev → exits 0 without running a gate 544ms
     ✓ release branch and a tag, both already tested → still skipped 685ms
     ✓ branch with files no origin dev / main tip has → gates run 842ms
     ✓ dev push with the files origin/dev already has → gates run 811ms
     ✓ main push with the files origin/main already has → gates run 863ms
     ✓ no origin dev / main ref fetched → a branch push gates 720ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a release branch push 619ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a tag-only push 697ms
   ✓ .husky/pre-push CI-suppressor guard (16)
     ✓ .bkit/templates/.husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 879ms
     ✓ .bkit/templates/.husky/pre-push: the open-PR block names bkit branches push, not a raw git push 807ms
     ✓ .bkit/templates/.husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 1298ms
     ✓ .bkit/templates/.husky/pre-push: HEAD without a token → the gates run 955ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 1529ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1384ms
     ✓ .bkit/templates/.husky/pre-push: no integration gate declared → the unit gate runs 851ms
     ✓ .bkit/templates/.husky/pre-push: integration gate declared → it runs in place of the unit gate 1099ms
     ✓ .husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 938ms
     ✓ .husky/pre-push: the open-PR block names bkit branches push, not a raw git push 836ms
     ✓ .husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 881ms
     ✓ .husky/pre-push: HEAD without a token → the gates run 956ms
     ✓ .husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 1625ms
     ✓ .husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1337ms
     ✓ .husky/pre-push: no integration gate declared → the unit gate runs 894ms
     ✓ .husky/pre-push: integration gate declared → it runs in place of the unit gate 1138ms
   ✓ .husky/pre-push tmp/ prune (6)
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 675ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 433ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 526ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 686ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 565ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 599ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 408ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 426ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 433ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 502ms
     ✓ .husky/pre-push: a gate fails → no disk prune 543ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 639ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 531ms
     ✓ a stale register stops the push before any gate runs 497ms
     ✓ bkit check fails → the push stops before any gate runs 392ms
     ✓ the dependency audit runs before any gate, when its script is present 545ms
     ✓ no dependency-audit script → skipped, the gates still run 423ms
     ✓ no register script → skipped, the gates still run 399ms
   ✓ .husky/pre-push slop base (8)
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 719ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 510ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 599ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 506ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 632ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 556ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 700ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 641ms
   ✓ graphify register pre-push gate (18)
     ✓ push to another branch → no check, push goes on 848ms
     ✓ branch with no open PR → no check, push goes on 517ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 503ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 548ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 606ms
     ✓ .husky/pre-push: push to a feature branch → the register gate does not run 635ms
     ✓ .husky/pre-push: push of the checked-out branch with an open PR → the gate checks the pushed commit 913ms
   ✓ .husky/pre-push min push (42)
     ✓ .bkit/templates/.husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 2789ms
     ✓ .bkit/templates/.husky/pre-push: a checked empty trigger uses minimum validation 2751ms
     ✓ .bkit/templates/.husky/pre-push: a remote code head without checked evidence still runs the full gate 1805ms
     ✓ .bkit/templates/.husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 3089ms
     ✓ .bkit/templates/.husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1451ms
     ✓ .bkit/templates/.husky/pre-push: a code file in the push → the full gate 1632ms
     ✓ .bkit/templates/.husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1783ms
     ✓ .bkit/templates/.husky/pre-push: the dev-push block names bkit branches push, not a raw git push 1934ms
     ✓ .bkit/templates/.husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 1993ms
     ✓ .bkit/templates/.husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1955ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 2231ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1646ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1989ms
     ✓ .bkit/templates/.husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 2095ms
     ✓ .bkit/templates/.husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1767ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1637ms
     ✓ .bkit/templates/.husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1814ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1512ms
     ✓ .bkit/templates/.husky/pre-push: code to dev with a clean head → not blocked, full gate 1350ms
     ✓ .husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 2210ms
     ✓ .husky/pre-push: a checked empty trigger uses minimum validation 2225ms
     ✓ .husky/pre-push: a remote code head without checked evidence still runs the full gate 1335ms
     ✓ .husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 3870ms
     ✓ .husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1626ms
     ✓ .husky/pre-push: a code file in the push → the full gate 1692ms
     ✓ .husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1691ms
     ✓ .husky/pre-push: the dev-push block names bkit branches push, not a raw git push 1692ms
     ✓ .husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 2006ms
     ✓ .husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 2142ms
     ✓ .husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 2109ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1781ms
     ✓ .husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 2467ms
     ✓ .husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 2035ms
     ✓ .husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1871ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1579ms
     ✓ .husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1420ms
     ✓ .husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1291ms
     ✓ .husky/pre-push: code to dev with a clean head → not blocked, full gate 1458ms
     ✓ .husky/pre-push: a min push skips bkit's dist and actionlint checks 1222ms
     ✓ .husky/pre-push: a code push still runs them 1566ms
     ✓ .husky/pre-push: a push to dev checks the commit pushed to dev, which wins over the branch commit 2073ms
     ✓ .husky/pre-push: a push with no dev or branch commit runs the dist check with no argument 2201ms
   ✓ .husky/pre-push direnv (11)
     ✓ trusted .envrc → the gate sees its variables 971ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 348ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 328ms
     ✓ untrusted .envrc still prints the direnv allow line 324ms
     ✓ no .envrc → no direnv call 601ms
     ✓ direnv not on PATH → gates run, no warning 1325ms
     ✓ CI set → no direnv call 571ms
     ✓ delete-only push through direnv exec → exit 0, no gate 405ms
     ✓ trusted .envrc → .bkit/.env tooling keys do not reach the gate 806ms
     ✓ trusted .envrc → spaced and colon .bkit/.env keys do not reach the gate 758ms
     ✓ no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it 1293ms
   ✓ the gate's vitest run (1)
     ✓ the gate's vitest run does not inherit BKIT_PRE_PUSH_LOGGED 1611ms
   ✓ .husky/pre-push PR conflict (16)
     ✓ open PR whose base conflicts → blocked before bkit check, names the file 1613ms
     ✓ open PR that merges cleanly → gates run, no message 1715ms
     ✓ no open PR → no fetch, gates run 1646ms
     ✓ gh not on PATH → warns, gates run 1138ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1163ms
     ✓ base fetch fails → warns, gates run 1525ms
     ✓ dev push → no PR lookup 1146ms
     ✓ min push of a conflicting PR → blocked 1662ms
     ✓ BKIT_PR_CONFLICT_CHECK=false on a conflicting PR → no fetch, off line, gates run 1458ms
     ✓ open PR whose only conflict is a merge=union ledger → blocked 2071ms
     ✓ single-branch fetch refspec → checks the fetched base, no false block 1661ms
     ✓ fork PR with the same head branch name → ignored, gates run 1402ms
     ✓ shallow clone → no base fetch, warns, gates run 1609ms
     ✓ fork contributor's own PR with a skip-ci head → blocked by the CI-suppressor guard 1371ms
     ✓ full page of fork PRs with a skip-ci head → CI-suppressor guard does not read it as no open PR 1374ms
     ✓ fork PRs past gh's page limit → same-repo PR still found, conflict blocked 1690ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts (386 tests) 36447ms
   ✓ codex gateguard — complete patches and shell (1)
     ✓ routes Codex complete patches and initial shell commands 575ms
   ✓ gateguard parity — rendered shell advice (3)
     ✓ keeps rendered classification advice and acknowledgement equivalent 1725ms
     ✓ keeps a fetch-plus-edit command advised within each host budget 367ms
     ✓ bounds rendered cold-start time and complete response size 1344ms
   ✓ edit tiers › a live hook or permission file edit is a hard deny on all five hosts 910ms
   ✓ edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny 891ms
   ✓ edit tiers › an edit to bkit's own hook sources, shipped settings or a template copy is not a live file 1494ms
   ✓ edit tiers › a ledger hand edit is a hard deny 856ms
   ✓ edit tiers › a .github/workflows edit is refused once, then runs 1061ms
   ✓ edit tiers › a write in a system temp folder is refused once, then runs with no checklist 1116ms
   ✓ edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist 1184ms
   ✓ scratch › an edit or create under the repo-root tmp/ gets no checklist on all five hosts, while src/tmp/ still does 1026ms
   ✓ scratch › a docs, agent-read or gate-config path under tmp/ gets no advisory on all five hosts 781ms
   ✓ edit tiers › an edit-tier hold and a checklist hold on one file neither release nor repeat each other 998ms
   ✓ edit tiers › an absolute path to a ledger or live file is a hard deny from a subfolder 964ms
   ✓ shell advice › a shell edit from a subfolder acknowledges the file the edit tools name 857ms
   ✓ scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts 643ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 17267ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 549ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 565ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 465ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 315ms
     ✓ completes missing subagent attribution before a real append 398ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 375ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2239ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 342ms
     ✓ resolves a pending ledger intent after its invocation is stale 420ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 5999ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1033ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1315ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 307ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1007ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 35672ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 451ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 304ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 397ms
     ✓ exits 4 on a dropped net field instead of silently passing 339ms
     ✓ exits 4 on no summary instead of silently passing 455ms
     ✓ exits 4 on output that is not JSON instead of silently passing 305ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 498ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 4632ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3739ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 774ms
     ✓ a genuinely new finding fails the gate 590ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 625ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 678ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 658ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1199ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 394ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 458ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 448ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 306ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 487ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 314ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 337ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 330ms
     ✓ --target=main refuses a change to an audit template's project section only 416ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 441ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 325ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 310ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 336ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 310ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 308ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 418ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 411ms
 ✓ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts (11 tests) 15355ms
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 404ms
     ✓ stops the step when the command crashed or was misused 475ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
     ✓ ship pushes the held branch and opens a dev PR 1385ms
     ✓ ship gates on CI and merges the pinned head 2338ms
   ✓ choices taken without the owner reach the summary (headless, built CLI) (6)
     ✓ the build, debug and design lines end in summaries listing every choice 2043ms
     ✓ the comment body and the final message carry the same section 1882ms
     ✓ ship rolls up a design grill assumption and a build assumed accept 2526ms
     ✓ CLI decision provenance survives persistence and resume 2780ms
     ✓ an agent decision row is attributed by the built CLI and listed in its own run summary 1061ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (54 tests) 29407ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 346ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8288ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8210ms
   ✓ lost work › git -C into a dirty worktree keeps reset --hard a hard deny 384ms
   ✓ lost work › a cd that may not take effect checks the folder before it as well as its target 1369ms
   ✓ lost work › a command chained by && after a cd runs only in the cd's folder 323ms
   ✓ lost work › a cd to the checkout's own top folder resolves; an unresolved target says how to name it 301ms
   ✓ lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier 599ms
   ✓ lost work › checkout or restore --theirs/--ours of a conflicted path is not denied 489ms
   ✓ lost work › fixture rows for --theirs/--ours split on the unmerged state of every path under them 680ms
   ✓ lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in 456ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts (39 tests) 7455ms
   ✓ dogfood authoring advisories — each file gets the sections whose scope names it (27)
     ✓ claude: doc gets § All Agent-Read Files, § Docs 485ms
     ✓ cursor: .bkit/core/prompts/*.md gets § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Prompts Only 301ms
     ✓ cursor: doc gets § All Agent-Read Files, § Docs 621ms
     ✓ cursor: agent-read file gets § All Agent-Read Files 405ms
     ✓ cursor: files no agent reads get no authoring advisory 418ms
     ✓ codex: doc gets § All Agent-Read Files, § Docs 610ms
     ✓ codex: agent-read file gets § All Agent-Read Files 352ms
     ✓ codex: files no agent reads get no authoring advisory 396ms
     ✓ opencode: doc gets § All Agent-Read Files, § Docs 737ms
     ✓ opencode: agent-read file gets § All Agent-Read Files 469ms
     ✓ opencode: files no agent reads get no authoring advisory 667ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (77 tests) 543ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (61 tests) 729ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (309 tests) 323ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 234ms
 ✓ .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts (18 tests) 167ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (81 tests) 118ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 26ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 18413ms
   ✓ tests changed (16)
     ✓ runs bkit:gate:changed with the changed files as its arguments 666ms
     ✓ counts files committed since --base 363ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 519ms
     ✓ runs nothing and exits 0 when no file changed 315ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 323ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 507ms
     ✓ runs the --fallback gate even when no file changed, as it did before 490ms
     ✓ exits 4 when the gate could not run 418ms
     ✓ changed-since exits 81 with the holder read from the status file 920ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 624ms
     ✓ exits 1 when the gate exits 75 and writes no status file 652ms
     ✓ tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate 593ms
     ✓ tests changed prints the waiting-for-room note while it waits 521ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 1410ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 2341ms
     ✓ lists a file the subagent committed after the last step-done commit 614ms
     ✓ lists the same file when it is left uncommitted 463ms
     ✓ leaves out a file only the previous step's own commit touched 513ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 483ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 666ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 478ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 624ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 648ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (267 tests) 245781ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 579ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1887ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 439ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 876ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 353ms
     ✓ writes no limits for a workflow with no ask point 395ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 371ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 411ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 699ms
       ✓ a new run in the same chat gets its own session row 434ms
       ✓ names the host with no session field when the host sets no chat-id variable 359ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 676ms
       ✓ workflows start writes a session row with platform unknown when no host is found 616ms
       ✓ a run resumed in another host gets a second session row naming that host 844ms
     ✓ opens the next run after a finished one, and after another workflow's run 487ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 438ms
     ✓ design / plan / build / debug book in the current worktree 333ms
     ✓ --lock-held checks the lock is ours 350ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 319ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 645ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 385ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 317ms
     ✓ an OPEN decision of an earlier run never resurfaces 431ms
     ✓ an OPEN decision mid-build prints its header fields 319ms
     ✓ openDecision carries the Gate header 353ms
     ✓ openDecision carries the Source changed header 358ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 334ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 965ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 469ms
     ✓ openDecision gate is null without the header 394ms
     ✓ openDecision gate ignores a Gate line below the header 352ms
     ✓ reads Test attempt from a tests pause 372ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1831ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 454ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 564ms
     ✓ writes no row when status.jsonl does not exist 385ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 424ms
     ✓ aborts a rebase only when one is in progress 861ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 577ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 609ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 473ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1445ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 439ms
     ✓ --max-exceeded says a handover is due without any sentinel 375ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 388ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 329ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 343ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 329ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 455ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 313ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 434ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 383ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 492ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 418ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 407ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1525ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1287ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 653ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 607ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 684ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 835ms
     ✓ skips an error file in the log folder that is a directory 649ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 624ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 565ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 599ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 305ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 421ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 728ms
       ✓ counts subagents of an earlier chat the run's session rows name 789ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 761ms
       ✓ records no context block, and still closes, outside a Claude Code session 648ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 645ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 659ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 863ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 521ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 620ms
     ✓ records ending held and publish false on the workflow-done row 683ms
     ✓ defaults the close row to ending done 822ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 605ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 566ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 563ms
     ✓ always writes the telemetry, whatever the runtime 517ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 428ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 431ms
     ✓ an unwritable stats path is logged and never fails the close 516ms
     ✓ appends the completeness row before the workflow-done row 573ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 557ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 624ms
     ✓ writes one completeness row per close 993ms
     ✓ leaves out the previous run's rows that share a second with this run's start 511ms
     ✓ still closes when the completeness check throws 555ms
     ✓ still closes when the completeness row write throws 555ms
     ✓ ship: run.pr, size of the squash commit, and coverage 626ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 921ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 568ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 457ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 680ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 608ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 775ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 720ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 664ms
     ✓ --record-step writes the close step's row before workflow-done 463ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 551ms
     ✓ --number without --outbox is a usage error 555ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 664ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 622ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 634ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 602ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 507ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1459ms
     ✓ --flush with nothing to record commits and pushes nothing 762ms
     ✓ --flush carries the named worktree's logs into the dev commit 1528ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1545ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2264ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1961ms
     ✓ closePr titles the PR by the record it carries 1878ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14087ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3575ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3144ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1926ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1891ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2050ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1792ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2089ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3517ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13057ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2806ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2549ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2862ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1893ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1859ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1897ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2100ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1755ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1580ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1716ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1677ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2591ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2689ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2663ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1732ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1640ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2650ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1738ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1876ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 779ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 451ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 590ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 517ms
       ✓ --ref, no push → route stop, no message 346ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 685ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1486ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1727ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1436ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1975ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1255ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1321ms
     ✓ --push on dev never carries a row whose references name another feature 1466ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1298ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2392ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1615ms
     ✓ --push commits in the named worktree, not the checkout it runs from 724ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1925ms
     ✓ preserves unlanded file deletions and ledger additions on close 3470ms
     ✓ preserves dirty work and uncertain branch evidence during close 3206ms
     ✓ preserves a local feature ref changed after its cleanup proof 2974ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1289ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 988ms
     ✓ a close that landed releases the lock 1567ms
     ✓ removes the worktree before it releases the lock 1337ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1735ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12543ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3805ms
       ✓ closePr refuses when the PR base is unknown 2206ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1731ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 739ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 306ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 565ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 792ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 333ms
     ✓ a second run's record does not let this FID's close commit 332ms
     ✓ record is present after workflows close and before the push 702ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1217ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1045ms
       ✓ a run closed by workflow-failed keeps no parked copy 1009ms
       ✓ a run closed by workflow-done keeps no parked copy 1012ms
       ✓ a FAILED run gets no row 1045ms
       ✓ a DONE run gets no row 939ms
     ✓ failed handover from dev removes the record and keeps recorded paths 986ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 444ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 335ms
     ✓ puts each --line after the summary, in flag order 326ms
     ✓ --summary prints the file and keeps a copy in --outbox 333ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 348ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (332 tests) 246492ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 767ms
     ✓ rejects missing explicit and ambiguous existing branch selections 494ms
   ✓ branches rebase: classification (32)
     ✓ reads the embedded docs from the script's assignment, and none when it is empty or absent 331ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 964ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 1091ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 626ms
     ✓ a refused --continue carries git's own reason 843ms
     ✓ --file records nothing for a refused rebase 660ms
     ✓ refuses a code conflict and aborts the rebase on the spot 656ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 915ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 714ms
     ✓ produces byte-identical output to merge=union 1523ms
     ✓ restores a trailing newline so the next append starts on its own line 686ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 640ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 990ms
     ✓ refuses a union that leaves a line which is not JSON 631ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 925ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1041ms
     ✓ refuses a lockfile whose regenerate command fails 999ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1396ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1165ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 1148ms
     ✓ refuses and aborts when both sides changed the hand-written region 667ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 778ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1108ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1142ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 675ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 852ms
     ✓ refuses and aborts when a side deleted the install record 684ms
     ✓ refuses a conflicted doc the repo's script does not list 715ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 548ms
     ✓ removes a stale sentinel when the rebase succeeds 662ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 911ms
     ✓ resolves a conflict in each of two replayed commits across rounds 1002ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 1132ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1375ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 1121ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 1022ms
     ✓ refuses another feature's plan log and names the rule in the reason 697ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 593ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 1139ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 1040ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 656ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 872ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 678ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 768ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 469ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 639ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 674ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 730ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1167ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 457ms
       ✓ skips (12) with no anchor 374ms
       ✓ skips (12) when the base is unreachable in this clone 466ms
       ✓ skips (12) when nothing landed since the base 453ms
       ✓ runs (0) with the landed path count once dev moved 820ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 378ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 459ms
         ✓ compares with origin/dev when local dev is behind it 902ms
         ✓ names the ref it skipped on when local dev and origin/dev match 455ms
         ✓ errors (2) when --against is given as well 487ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 892ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 481ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 601ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 960ms
     ✓ runs exactly one git push 764ms
     ✓ --set-upstream records the upstream 550ms
     ✓ refuses with no branch checked out 394ms
     ✓ --mode=dev refuses a feature checkout 422ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1140ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1532ms
     ✓ --require-ci pushes as-is when dev has not moved 621ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1193ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1647ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 447ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 631ms
     ✓ --mode=abort pushes when the branch has no open PR 572ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 485ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 429ms
     ✓ --open-pr carries the MCP answer and skips gh 594ms
     ✓ --mode=abort on dev pushes plainly without probing 528ms
     ✓ rejects an unknown mode 398ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1892ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 870ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 935ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2209ms
     ✓ skip-ci HEAD on the replay is refused 614ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1712ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2151ms
     ✓ a level local dev is a plain push, recording nothing extra 858ms
     ✓ a record with no commits pushes nothing 628ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 424ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 798ms
     ✓ a rewritten branch is refused, never forced 640ms
     ✓ refuses dev and main with exit 21 and pushes nothing 396ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 978ms
     ✓ refuses a detached HEAD (exit 5) 420ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 799ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 756ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 726ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 979ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 481ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 903ms
     ✓ an up-to-date branch is a no-op 544ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 773ms
     ✓ a fetch that fails exits 10 301ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 416ms
     ✓ scan-diff still reports a new skip when its test … 394ms
     ✓ scan-diff reports a skip moved onto a different t… 388ms
     ✓ scan-diff does not cancel a skip moved between am… 402ms
     ✓ scan-diff does not spend an unchanged duplicate t… 400ms
     ✓ scan-diff recognizes a renamed test file 407ms
     ✓ scan-diff recognizes a suite moved into a differe… 413ms
     ✓ scan-diff does not let unrelated additions hide a… 360ms
     ✓ scan-diff attributes deletion to its old test ins… 398ms
     ✓ scan-diff consumes each moved assertion once and … 426ms
     ✓ scan-diff does not match identical assertions fro… 415ms
     ✓ scan-diff does not match the same leaf test name … 416ms
     ✓ scan-diff does not match a same-named test with d… 419ms
     ✓ scan-diff does not match a same-named test with c… 411ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 375ms
     ✓ --paths with no match exits 1 367ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 312ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 729ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1150ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 767ms
     ✓ --marker reads a diff over 1 MiB 559ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 683ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 654ms
     ✓ scan-diff finds an added skip 620ms
     ✓ scan-diff ignores a skip predating the base 474ms
     ✓ scan-diff reports a disabled test with its line 615ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 519ms
     ✓ scan-diff ignores a removed comment in a test file 457ms
     ✓ scan-diff ignores an assertion moved within the file 509ms
     ✓ scan-diff still reports a removed assertion 518ms
     ✓ scan-diff reports an assertion re-added only outside the test file 525ms
     ✓ scan-diff finds an added pytest mark skip 576ms
     ✓ scan-diff finds an added unittest skip 505ms
     ✓ scan-diff finds an added bare skip call 531ms
     ✓ scan-diff ignores a quoted skip in a documentation file 511ms
     ✓ scan-diff ignores a marker literal in a non-test source file 535ms
     ✓ scan-diff ignores an assertion whose expectation changed 492ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 485ms
     ✓ scan-diff reports a deleted test file 550ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 419ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1156ms
     ✓ a title that already carries the marker is left alone 643ms
     ✓ with no open PR: pushes the marker commit and edits no title 705ms
     ✓ a re-run is deduped: no second marker commit 912ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1091ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 531ms
     ✓ --title-set skips gh entirely 1179ms
     ✓ refuses dev and main (exit 21) 343ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1271ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2189ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1423ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2278ms
     ✓ continues only the explicitly recorded target through the public merge command 1435ms
     ✓ fetches the unseen feature head before classifying the base 1013ms
     ✓ fast forwards the feature before either base path is chosen 2301ms
     ✓ merges divergent feature tips without rebasing either side 1625ms
     ✓ continues the feature merge before starting a dev merge 3368ms
     ✓ publishes local code with a CI running head before bookkeeping 3894ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3863ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2513ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1529ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1091ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2242ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1050ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1288ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1796ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1146ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1173ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 727ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 782ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 478ms
     ✓ Path B once dev moved; --head checks a given commit 655ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 622ms
     ✓ --merge-docs merges dev when docs/ is behind 739ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 648ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1032ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1010ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 842ms
     ✓ --merge-docs skips an empty bkit:generate script 755ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 672ms
     ✓ --merge-docs never merges on dev itself 583ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 819ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1016ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 778ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 814ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 432ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1139ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 991ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1803ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1055ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1279ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1509ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1076ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1250ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 898ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 529ms
     ✓ exits 10 when the fetch fails 414ms
     ✓ refuses --merge-docs with --head, and an unknown --head 552ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1055ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 847ms
     ✓ sync writes --sentinel under a linked folder inside the repository 772ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 890ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 952ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 891ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 439ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 389ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2555ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 849ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 757ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1019ms
     ✓ a failed install stops ship (16) 829ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 843ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 814ms
     ✓ exits 10 when the fetch fails 583ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 417ms
     ✓ preserves unlanded file type changes in the shared landed comparison 426ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 935ms
     ✓ names only the file whose branch version never reached dev 943ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 965ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 974ms
     ✓ a path under a directory named : that dev never touched is not reported landed 414ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 313ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 503ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1602ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1408ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1332ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1702ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2952ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 3174ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 346ms
     ✓ local: names unpushed dev as the cause when the branch carries it 393ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 442ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1151ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1753ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1064ms
     ✓ uses tree entry equivalence for design and plan land cleanup 4680ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1652ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1678ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1591ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 878ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3402ms
     ✓ land removes the worktree when only the copied .env is untracked 2380ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1617ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1625ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2031ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1238ms
     ✓ landPr refuses a main-based PR without retrying 460ms
     ✓ landPr refuses when the PR base is unknown 449ms
     ✓ PR not open (closed): stops (17) at once, no retry 591ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 445ms
     ✓ --attempt names the merge round in a fix commit 491ms
     ✓ commits a rewritten and a deleted tracked file 503ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 438ms
     ✓ reports undeclared and runs nothing with no scripts 307ms
     ✓ reports undeclared and runs nothing with an empty script 352ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 419ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 483ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 400ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 380ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 430ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 416ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 834ms

 Test Files  20 passed (20)
      Tests  2673 passed (2673)
   Start at  07:54:22
   Duration  247.41s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797457856944-87336-9e77c403368e-dQ8ncU/reports/vitest-92398.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts dist/commands/workflow/decisions.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
