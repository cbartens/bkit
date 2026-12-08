
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/tasks.test.ts .bkit/core/engine/commands/workflow/tasks.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts DETAILS.md dist/commands/workflow/steps.js dist/commands/workflow/tasks.js dist/commands/workflow/tests.js docs/capabilities.md docs/plans/202611/1002-build-one-planned-plan.md docs/plans/202611/logs/1002-build-one-planned/build-brief-1-1.md docs/plans/202611/logs/1002-build-one-planned/build-brief-tests-1-1.md docs/plans/202611/logs/1002-build-one-planned/build-diff-1-1.md docs/plans/202611/logs/1002-build-one-planned/build-diff-1-2.md docs/plans/202611/logs/1002-build-one-planned/build-plan-gaps-remediate-1-1-log.md docs/plans/202611/logs/1002-build-one-planned/build-plan-tasks-1-log.md docs/plans/202611/logs/1002-build-one-planned/build-plan-tests-1-log.md docs/plans/202611/logs/1002-build-one-planned/build-plan-verify-1-1.md docs/plans/202611/logs/1002-build-one-planned/build-plan-verify-1-2.md docs/plans/202611/logs/1002-build-one-planned/build-tests-green-1-1.md docs/plans/202611/logs/1002-build-one-planned/build-tests-green-1-2.md docs/plans/202611/logs/1002-build-one-planned/build-tests-red-1-1.md

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1002-build-one-planned build-group-gate-1 is waiting for tests (up to 60s), 1st in line: in use by bkit tests run bkit:gate:changed 1549-time-zones-show build-holistic-gate — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1549-time-zones-show (pid 61036, since 14:12:24), last run took 24m36s; bkit tests run bkit:gate:changed 1473-paused-overlay-deletion build-group-gate-2 — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1473-paused-overlay-deletion (pid 98967, since 13:47:45), last run took 20m18s

[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/tasks.test.ts .bkit/core/engine/commands/workflow/tasks.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts DETAILS.md dist/commands/workflow/steps.js dist/commands/workflow/tasks.js dist/commands/workflow/tests.js docs/capabilities.md docs/plans/202611/1002-build-one-planned-plan.md docs/plans/202611/logs/1002-build-one-planned/build-brief-1-1.md docs/plans/202611/logs/1002-build-one-planned/build-brief-tests-1-1.md docs/plans/202611/logs/1002-build-one-planned/build-diff-1-1.md docs/plans/202611/logs/1002-build-one-planned/build-diff-1-2.md docs/plans/202611/logs/1002-build-one-planned/build-plan-gaps-remediate-1-1-log.md docs/plans/202611/logs/1002-build-one-planned/build-plan-tasks-1-log.md docs/plans/202611/logs/1002-build-one-planned/build-plan-tests-1-log.md docs/plans/202611/logs/1002-build-one-planned/build-plan-verify-1-1.md docs/plans/202611/logs/1002-build-one-planned/build-plan-verify-1-2.md docs/plans/202611/logs/1002-build-one-planned/build-tests-green-1-1.md docs/plans/202611/logs/1002-build-one-planned/build-tests-green-1-2.md docs/plans/202611/logs/1002-build-one-planned/build-tests-red-1-1.md

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned

 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (238 tests) 94038ms
   ✓ reviewer repair paths (11)
     ✓ accepts section suffixes and ignores commented completion sections 310ms
   ✓ interrupted reviewer reports (7)
     ✓ re-asks for missing and empty reviewer reports without writing status 364ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 2757ms
     ✓ requires nonempty unfenced reviewer sections 627ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 386ms
     ✓ requires local evidence for the Build producer named by its clamp log 868ms
     ✓ finishes validated CI evidence rounds without local clamp records 447ms
     ✓ finishes a CI round only with its own failed job count 473ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 367ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 414ms
     ✓ reports a failed commit with exit 8 without writing the row 675ms
     ✓ a failed commit leaves no row staged in the index 691ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 896ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 703ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 1028ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 543ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 812ms
   ✓ bkit steps gate (8)
     ✓ fails on a placeholder left in the artifact 317ms
     ✓ fails when the row does not list the artifact, or carries another attempt 321ms
     ✓ fails on a missing artifact 318ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 634ms
   ✓ bkit steps finish (30)
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 341ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 356ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 404ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 511ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 424ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 578ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 726ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 451ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 615ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 376ms
     ✓ --attempt-of checks the row carries the derived counter 303ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 692ms
     ✓ writeStepRow refuses when a recorded path changed 830ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 361ms
     ✓ writeStepRow appends its commit sha to the record 602ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1115ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (46)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 533ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 512ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 575ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 305ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 854ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 538ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 500ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 333ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1175ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 340ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 353ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 479ms
     ✓ the tests step's finish passes its own group's and taken-over tests 838ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 318ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 307ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 321ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 362ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 336ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 523ms
     ✓ refuses a later code step that changes a BLOCKED change again 342ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 352ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 618ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 332ms
     ✓ the refusal of a restored BLOCKED change names the recorded change as the lines to put back 431ms
     ✓ a repeated BLOCKED reason cannot permit an edit to a legacy recorded change 410ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 312ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 408ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 352ms
     ✓ the same contradicted finish run again adds no second task or row 381ms
     ✓ exit 11 adds a takeover while the owning task is open 324ms
     ✓ a mixed refusal names both tests and words the problem for each kind 361ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 325ms
     ✓ preserves the baseline blob in a legacy additive change record 342ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 581ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 473ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 601ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 590ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 322ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ does not count an artifact the run found committed when it started 342ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 313ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 579ms
   ✓ bkit steps finish — a build code step makes the generated output current first (26)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1167ms
     ✓ the gaps-remediate and holistic steps build the output too 1955ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 571ms
     ✓ an empty bkit:generate script counts as undeclared 817ms
     ✓ a step that is not a code step never runs bkit:generate 765ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1547ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1811ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1068ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1383ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1212ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1224ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 980ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1877ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1458ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1792ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 2218ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 3581ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 1278ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1334ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 909ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1290ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 878ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 903ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 983ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1335ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 85863ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1416ms
   ✓ preserves the requested event for selected-workflow verification 1179ms
   ✓ requires selected other-workflow success at the exact pushed head 1908ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1655ms
     ✓ saves the failed job count without the capstone job 575ms
     ✓ a CI selection keeps the failed job names, capstone left out 1645ms
     ✓ counts the capstone job when it is the only failed job 615ms
     ✓ saves no failed job count when no job failed 775ms
     ✓ counts fallback evidence jobs without the capstone job 318ms
     ✓ filters branch and PR discovery by configured workflow and exact head 887ms
     ✓ freezes explicit workflow run attempt and all failed job pages 636ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1680ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1995ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 580ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 540ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 773ms
     ✓ rejects a workflow result count smaller than its returned records 526ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 1185ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1323ms
     ✓ checks the named repository base and fails closed on missing evidence 747ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 619ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 741ms
     ✓ rejects MCP capstone jobs belonging to another run 965ms
     ✓ --fetch refreshes origin/<branch> before gating 499ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 500ms
       ✓ a source change past the validated head refuses (17) and names the path 601ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 569ms
       ✓ --validated without --month / --fid is a usage error (2) 314ms
       ✓ a validated sha that is not an ancestor refuses (17) 362ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 546ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 960ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1118ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 487ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 945ms
     ✓ a failed re-trigger push names the cause in the log 1042ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1363ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1817ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 740ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 308ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 728ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 767ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 497ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 797ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 840ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 317ms
     ✓ CLI: verdict JSON, body scan, exit codes 724ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 521ms
     ✓ CLI: dispatch without a run's invocation is refused, and nothing is polled or committed 304ms
     ✓ CLI: --poll-result=found is not a dispatch flag: a turn loop records what it saw with runs handoff 314ms
     ✓ CLI: --attempts=3 is not a dispatch flag: a turn loop records what it saw with runs handoff 304ms
     ✓ CLI: --all-errored is not a dispatch flag: a turn loop records what it saw with runs handoff 300ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 931ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 1123ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 1167ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1007ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 397ms
     ✓ re-trigger on dev only uses the record of its own FID 605ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 665ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 671ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 362ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1253ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 424ms
       ✓ without --repo no call gains a --repo flag 408ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1450ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 397ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 420ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 364ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 857ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 1506ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 795ms
     ✓ debug: a failure test run is a failed run 853ms
     ✓ debug: a timed_out test run is a failed run 902ms
     ✓ debug: a startup_failure test run is a failed run 723ms
     ✓ debug: a test run still in progress or cancelled is not returned 883ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 906ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 865ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1636ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 557ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 519ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 592ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 558ms
     ✓ --file and --step go together 451ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2455ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 503ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 479ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 426ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 643ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 654ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 792ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 728ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 609ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 634ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 255615ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 2840ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 17374ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1512ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 1494ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 1048ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1437ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 2036ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2685ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1250ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 1211ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 517ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 1033ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 991ms
     ✓ design installs dependencies like build and debug 958ms
     ✓ plan installs dependencies like build and debug 865ms
     ✓ design stops on a failed install (5) 957ms
     ✓ plan stops on a failed install (5) 925ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 928ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1089ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 1123ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1285ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 2381ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 3494ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 3361ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2617ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 2406ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 2629ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 3879ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 3018ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1488ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1784ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1714ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 2441ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 3526ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 4160ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 3686ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 3530ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 3134ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2684ms
     ✓ build: a leftover in a path with a space is set aside 2990ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 2589ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 2370ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 3360ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 3192ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 2879ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2377ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 2554ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 2033ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 2090ms
     ✓ build: restoring a file over a fully saved directory succeeds 2174ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 2223ms
     ✓ build: saves an ignored submodule commit alone 3745ms
     ✓ build: saves an ignored submodule commit beside a source edit 3156ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 3762ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 2575ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 2801ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1527ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1502ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1895ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1675ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 2282ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1920ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 2197ms
     ✓ build: honors a stable excludes file with different case in the config 2189ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1859ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 2931ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 2380ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 2397ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 2507ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 2001ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2938ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1910ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 2365ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1848ms
     ✓ build: a submodule with a changed commit survives resume 3822ms
     ✓ build: a submodule with an inner edit survives resume 3392ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2373ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2171ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2504ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2739ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2483ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 456ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 2048ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 2253ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1889ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2192ms
     ✓ commits leftovers when a copy entry points outside the checkout 1811ms
     ✓ never commits the entries setup copies in from the main checkout 1905ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 2063ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 961ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 998ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1158ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1693ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1266ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1551ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1814ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1940ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1936ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 859ms
     ✓ leaves a clean worktree's history alone 1941ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 2146ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2690ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2513ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2418ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2441ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2922ms
     ✓ does not mark a resumed worktree it did not create 1319ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 720ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 532ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 429ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 307ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 712ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1481ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1949ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1108ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 74902ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 13392ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 2651ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1718ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1130ms
     ✓ node — with no report path the test file is left as it was 12838ms
     ✓ bats — with no report path the test file is left as it was 2449ms
     ✓ node — with no report path the test file is left as it was 1926ms
     ✓ vitest — with no report path the test file is left as it was 1462ms
     ✓ a run naming files of two kinds is refused as a usage error 905ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1029ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1250ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 749ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 772ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 945ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 772ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30905ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 287674ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 547ms
     ✓ rejects missing explicit and ambiguous existing branch selections 417ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 836ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 782ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 542ms
     ✓ a refused --continue carries git's own reason 688ms
     ✓ --file records nothing for a refused rebase 608ms
     ✓ refuses a code conflict and aborts the rebase on the spot 570ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1285ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 590ms
     ✓ produces byte-identical output to merge=union 1302ms
     ✓ restores a trailing newline so the next append starts on its own line 735ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 658ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 963ms
     ✓ refuses a union that leaves a line which is not JSON 514ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 653ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1272ms
     ✓ refuses a lockfile whose regenerate command fails 778ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1187ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1174ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 905ms
     ✓ refuses and aborts when both sides changed the hand-written region 603ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 713ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 766ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1079ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 631ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 714ms
     ✓ refuses and aborts when a side deleted the install record 769ms
     ✓ refuses a conflicted doc the repo's script does not list 711ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 525ms
     ✓ removes a stale sentinel when the rebase succeeds 624ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 854ms
     ✓ resolves a conflict in each of two replayed commits across rounds 837ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 948ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1078ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 767ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 933ms
     ✓ refuses another feature's plan log and names the rule in the reason 484ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 502ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 757ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 979ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 584ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 829ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 595ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 770ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 554ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 653ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 614ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 717ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 923ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 428ms
       ✓ skips (12) with no anchor 421ms
       ✓ skips (12) when the base is unreachable in this clone 458ms
       ✓ skips (12) when nothing landed since the base 421ms
       ✓ runs (0) with the landed path count once dev moved 862ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 522ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1191ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 554ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 841ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1396ms
     ✓ runs exactly one git push 1500ms
     ✓ --set-upstream records the upstream 583ms
     ✓ refuses with no branch checked out 470ms
     ✓ --mode=dev refuses a feature checkout 468ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1221ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1756ms
     ✓ --require-ci pushes as-is when dev has not moved 656ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1346ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1982ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 466ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 913ms
     ✓ --mode=abort pushes when the branch has no open PR 976ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 973ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 340ms
     ✓ --open-pr carries the MCP answer and skips gh 508ms
     ✓ --mode=abort on dev pushes plainly without probing 558ms
     ✓ rejects an unknown mode 455ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1979ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1173ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1316ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3382ms
     ✓ skip-ci HEAD on the replay is refused 591ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1807ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 3680ms
     ✓ a level local dev is a plain push, recording nothing extra 1121ms
     ✓ a record with no commits pushes nothing 918ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 636ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1906ms
     ✓ a rewritten branch is refused, never forced 1016ms
     ✓ refuses dev and main with exit 21 and pushes nothing 739ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1903ms
     ✓ refuses a detached HEAD (exit 5) 705ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 1516ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 1371ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 1221ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1536ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 557ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1277ms
     ✓ an up-to-date branch is a no-op 818ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1203ms
     ✓ a fetch that fails exits 10 533ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 618ms
     ✓ scan-diff still reports a new skip when its test … 645ms
     ✓ scan-diff reports a skip moved onto a different t… 555ms
     ✓ scan-diff does not cancel a skip moved between am… 487ms
     ✓ scan-diff does not spend an unchanged duplicate t… 478ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 625ms
     ✓ scan-diff attributes deletion to its old test ins… 571ms
     ✓ scan-diff consumes each moved assertion once and … 545ms
     ✓ scan-diff does not match identical assertions fro… 619ms
     ✓ scan-diff does not match the same leaf test name … 624ms
     ✓ scan-diff does not match a same-named test with d… 726ms
     ✓ scan-diff does not match a same-named test with c… 656ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 655ms
     ✓ --paths with no match exits 1 769ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 654ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 884ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1026ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 615ms
     ✓ scan-diff ignores a removed comment in a test file 653ms
     ✓ scan-diff ignores an assertion moved within the file 602ms
     ✓ scan-diff still reports a removed assertion 542ms
     ✓ scan-diff reports an assertion re-added only outside the test file 532ms
     ✓ scan-diff finds an added pytest mark skip 576ms
     ✓ scan-diff finds an added unittest skip 592ms
     ✓ scan-diff finds an added bare skip call 543ms
     ✓ scan-diff ignores a quoted skip in a documentation file 553ms
     ✓ scan-diff ignores a marker literal in a non-test source file 648ms
     ✓ scan-diff ignores an assertion whose expectation changed 592ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 577ms
     ✓ scan-diff reports a deleted test file 612ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 442ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 2638ms
     ✓ publishes local code with a CI running head before bookkeeping 3450ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4389ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3420ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2385ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1392ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1525ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1335ms
     ✓ --merge-docs skips an empty bkit:generate script 1087ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 860ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1760ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1806ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1514ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1650ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1507ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 892ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 701ms
     ✓ exits 10 when the fetch fails 491ms
     ✓ refuses --merge-docs with --head, and an unknown --head 672ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 946ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1196ms
     ✓ a failed install stops ship (16) 1042ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 824ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 737ms
     ✓ exits 10 when the fetch fails 643ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 496ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2756ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2019ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2012ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1169ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3509ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 645ms
     ✓ reports undeclared and runs nothing with an empty script 591ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 692ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 948ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 719ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 417ms
   ✓ bkit workflows fail (47)
     ✓ writes workflow-failed, releases its lock, and reports no handover 374ms
     ✓ aborts a rebase only when one is in progress 656ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 476ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 488ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 356ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 423ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 407ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 450ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 310ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 876ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 927ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 421ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 360ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 365ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 417ms
     ✓ skips an error file in the log folder that is a directory 453ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 429ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 427ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 400ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 523ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 395ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 331ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 318ms
   ✓ bkit workflows close (26)
     ✓ context peaks (3)
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 430ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 792ms
     ✓ an unwritable stats path is logged and never fails the close 546ms
     ✓ appends the completeness row before the workflow-done row 639ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 564ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 585ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 867ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 530ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 500ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 476ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 611ms
     ✓ --number without --outbox is a usage error 566ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 826ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 706ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 547ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1851ms
     ✓ --flush with nothing to record commits and pushes nothing 833ms
     ✓ --flush carries the named worktree's logs into the dev commit 1612ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2380ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2692ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2324ms
     ✓ closePr titles the PR by the record it carries 2854ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 15427ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 5685ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5465ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2870ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2629ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2389ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2981ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3133ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4450ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14729ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3295ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2529ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 4309ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2753ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2100ms
     ✓ a close that landed releases the lock 2197ms
     ✓ removes the worktree before it releases the lock 1886ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 571ms
     ✓ names the branch, not the remote-tracking ref, in each URL 368ms
   ✓ --post on fail / links (4)
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 366ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 336ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 743ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 429ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2038ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1986ms
       ✓ a run closed by workflow-failed keeps no parked copy 2057ms
       ✓ a run closed by workflow-done keeps no parked copy 2144ms
       ✓ a FAILED run gets no row 2118ms
       ✓ a DONE run gets no row 2388ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2196ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 435ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ refuses a PR from dev, main, or the base itself 391ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 567ms
     ✓ retries a failed create once, and exits 5 when it fails twice 774ms
     ✓ exits 5 when the open-PR probe errors 465ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 517ms
     ✓ prs open still opens against any other base 441ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ --number reads one PR, mergeable included 363ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 615ms
     ✓ exits 4 when gh errors and 80 when it needs auth 572ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 413ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ takes an explicit --subject 406ms
     ✓ runs no merge when the PR is already MERGED 587ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 762ms
     ✓ prs merge refuses a PR whose base is main 378ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 748ms
     ✓ prs merge refuses when the PR base is unknown 444ms
     ✓ prs merge reads the base from the one pr view it already makes 566ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ asks gh to refresh the PR head server-side 537ms
     ✓ exits 80 when gh needs auth, and logs the MCP tool for the fallback 342ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 512ms
     ✓ never reads dev's required checks without --only-if-required 363ms
   ✓ bkit prs update-branch --only-if-required (6)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 490ms
     ✓ counts a cancelled, action-required or stale check apart from failed, and not green 360ms
     ✓ is not green when a check failed, naming it (exit 1) 515ms
     ✓ counts an unfinished check run and a PENDING commit status as pending 344ms
     ✓ is not green on an empty rollup (total 0) 308ms
     ✓ treats NEUTRAL and SKIPPED conclusions as passing 448ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 682ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 628ms
> [bkit] TRUNCATED HERE — 54 lines omitted. Dropped content was NOT read.
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 739ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 306ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 373ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 369ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ runs local gates only after current-generation remediation or soak 1319ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 712ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 472ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 426ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 459ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 435ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 478ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 510ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 460ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 646ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 540ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 506ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 435ms
     ✓ PASS is 0 failures with or without reports 597ms
     ✓ clears a previous attempt's reports before the gate runs 577ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 433ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 402ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 977ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 606ms
     ✓ numbers runs within the workflow's active run and per step 958ms
     ✓ tests run --file records the tested snapshot on its test-run row 632ms
     ✓ a FAIL test-run row records each failing case as file and name 550ms
     ✓ a PASS test-run row records no failed tests 1194ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 548ms
     ✓ without --file no row is written and the output carries row null 431ms
   ✓ bkit tests run --changed-since (19)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ an empty selection whose raw log cannot be written records no PASS 444ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1328ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1416ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 952ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 768ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 882ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 765ms
     ✓ a deleted file that no file mentions passes and the log says so 400ms
     ✓ a failed importer search runs the whole check 743ms
     ✓ --changed-since=feature-base starts at the feature's start commit 894ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 933ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 800ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 985ms
     ✓ a failing required push gate leaves the failed marker 747ms
     ✓ uncommitted code blocks the receipt until it is committed 931ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 780ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 499ms
     ✓ a planned test absent from a loaded report is a missing gap 498ms
     ✓ a file that fails to load is a red of kind red-not-loaded 600ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 710ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1059ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 566ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 697ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 706ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 615ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 653ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 912ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ green with no gaps prints verdict PASS and an empty gaps 580ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 773ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 597ms
     ✓ green: lists each gap kind, with the runner output 619ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1065ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 351ms
       ✓ green clears an exception-only task from a human commit 308ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 50683ms
   ✓ pushToDev (31)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 2072ms
     ✓ runs an audit template's project-section change through bkit:gate:min 2277ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1191ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1148ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1131ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 705ms
     ✓ runs the full gate for replayed debug code 1203ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1285ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1500ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1419ms
     ✓ a push that fails without a server answer is returned once, never retried 1270ms
     ✓ a failed fetch is returned before anything is built 418ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 2074ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1712ms
     ✓ lands from a clone whose fetch refspec omits dev 1966ms
     ✓ build throwing stops the landing and removes the throwaway checkout 674ms
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 936ms
     ✓ counts files committed since --base 563ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 735ms
     ✓ runs nothing and exits 0 when no file changed 378ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 794ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (143 tests) 27480ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (18)
     ✓ reports all from a local run at the merge-base 901ms
     ✓ a failing file absent at the base commit is the branch's 464ms
     ✓ an undeclared bkit:test:file reads unknown 381ms
     ✓ a failed base install reads unknown and removes the worktree 407ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 684ms
     ✓ copies the worktreeCopy entries into the base checkout 730ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ a CI run that cannot settle the base falls back to the local run 3776ms
     ✓ a pull_request-event CI run at the base sha does not settle none 682ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 658ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 710ms
     ✓ the base test run does not inherit the hooks-off git config 855ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 4776ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1337ms
     ✓ runGit names ENOBUFS when output passes the limit 772ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 848ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 541ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1016ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 606ms
     ✓ challenge gate without --base sizes only the branch's own lines 629ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 3202ms
> [bkit] TRUNCATED HERE — 62 lines omitted. Dropped content was NOT read.
No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 736ms
     ✓ finishes validated CI evidence rounds without local clamp records 629ms
     ✓ finishes a CI round only with its own failed job count 570ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 437ms
     ✓ done --group writes group on the row 395ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 696ms
     ✓ carries extra fields, parsed as JSON when they are JSON 307ms
     ✓ reports a failed commit with exit 8 without writing the row 664ms
     ✓ a failed commit leaves no row staged in the index 1055ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 1005ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 821ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 1139ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 574ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 947ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a diagnose row missing its strategy, passes with it 321ms
     ✓ fails a run-tests row missing its scope, and an empty scope 408ms
   ✓ bkit steps finish (30)
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 400ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 430ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 740ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 435ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 605ms
     ✓ a step that is not a code step never runs bkit:generate 609ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1933ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1503ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1423ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1458ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1514ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1716ms
     ✓ --commit=none does not run bkit:generate 322ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1508ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 1229ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1712ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1181ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1143ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1252ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1808ms
stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > .gitignore — consumer secret-protection rules survive; bkit block is updated (the #129 case)
[bkit-upgrade] upgrade (merge): .gitignore
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
     ✓ runs local gates only after current-generation remediation or soak 1498ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 456ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 600ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 699ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 457ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 552ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 638ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 468ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 569ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 714ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 541ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 636ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 557ms
     ✓ PASS is 0 failures with or without reports 763ms
     ✓ clears a previous attempt's reports before the gate runs 589ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 494ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 609ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1318ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 704ms
     ✓ numbers runs within the workflow's active run and per step 1149ms
     ✓ tests run --file records the tested snapshot on its test-run row 641ms
     ✓ a FAIL test-run row records each failing case as file and name 895ms
     ✓ a PASS test-run row records no failed tests 1295ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 848ms
     ✓ without --file no row is written and the output carries row null 516ms
   ✓ bkit tests run --changed-since (19)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ an empty selection whose raw log cannot be written records no PASS 610ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1942ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1781ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1222ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 842ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 880ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1209ms
     ✓ a deleted file that no file mentions passes and the log says so 618ms
     ✓ a failed importer search runs the whole check 1442ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1179ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 1054ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 1494ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 966ms
     ✓ a failing required push gate leaves the failed marker 717ms
     ✓ uncommitted code blocks the receipt until it is committed 1510ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 745ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 599ms
     ✓ a planned test absent from a loaded report is a missing gap 569ms
     ✓ a file that fails to load is a red of kind red-not-loaded 775ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 778ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1133ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 543ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 527ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 1010ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 817ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 698ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 836ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ green with no gaps prints verdict PASS and an empty gaps 728ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1170ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 767ms
     ✓ green: lists each gap kind, with the runner output 734ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1386ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 537ms
       ✓ green clears an exception-only task from a human commit 421ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (86 tests) 243896ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 4439ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 4630ms
     ✓ malformed .mcp.json fails install instead of being overwritten 893ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 3733ms
> [bkit] TRUNCATED HERE — 82 lines omitted. Dropped content was NOT read.
     ✓ .husky/pre-push: empty stdin → gates still run 647ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 627ms
     ✓ .bkit/templates/.husky/pre-push: first and last lines name the log 421ms
     ✓ .bkit/templates/.husky/pre-push: the hook body runs once 402ms
     ✓ .husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 478ms
     ✓ .husky/pre-push: first and last lines name the log 444ms
     ✓ .husky/pre-push: the hook body runs once 439ms
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 677ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 696ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 703ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 848ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 703ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 730ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 807ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 588ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 663ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 605ms
     ✓ .husky/pre-push: a gate fails → no disk prune 622ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 630ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 578ms
     ✓ a stale register stops the push before any gate runs 583ms
     ✓ bkit check fails → the push stops before any gate runs 584ms
     ✓ the dependency audit runs before any gate, when its script is present 685ms
     ✓ no dependency-audit script → skipped, the gates still run 834ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 905ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 723ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 838ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 739ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 844ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 724ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 864ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 942ms
   ✓ graphify register pre-push gate (18)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ branch with no open PR → no check, push goes on 888ms
     ✓ branch push, gh not installed → loud NOT-checked warning, push goes on 337ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 892ms
     ✓ branch with an open PR, graphify not installed → loud NOT-checked warning naming the PR 723ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 988ms
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ trusted .envrc → the gate sees its variables 1340ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 552ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 540ms
     ✓ untrusted .envrc still prints the direnv allow line 550ms
     ✓ no .envrc → no direnv call 779ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 2115ms
     ✓ gh not on PATH → warns, gates run for both hook copies 2067ms
     ✓ base fetch fails → warns, gates run 2727ms
     ✓ dev push → no PR lookup 2073ms
     ✓ min push of a conflicting PR → blocked 3019ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (12 tests) 21183ms
   ✓ the planned-test lock across groups (1)
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 2447ms
     ✓ vitest — with no report path the test file is left as it was 1494ms
     ✓ a run naming files of two kinds is refused as a usage error 680ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 904ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1118ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 587ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 783ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30919ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (119 tests) 12987ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
> [bkit] TRUNCATED HERE — 521 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > keeps a provider block and a jira tracker entry the consumer edited, whole, and their own entries
[bkit-uninstall-test] strip-json-scope: .opencode/opencode.json
[bkit-uninstall-test] absent: .opencode/plugin/bkit-gateguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > preserves opencode.json when the consumer added their own key
[bkit-uninstall-test] strip-json-scope: .opencode/opencode.json
[bkit-uninstall-test] absent: .opencode/plugin/bkit-gateguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > deletes .bkit/version on a full/core uninstall (bkit install-state, zero-footprint)
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] delete: .bkit/version
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .bkit

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > keeps .bkit/version on a targeted (non-core) uninstall
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > prunes deleted paths from .bkit/version on a targeted (non-core) uninstall
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] delete mirror: .claude/agents/bkit-foo.md
[bkit-uninstall-test] prune empty dir: .claude/agents
[bkit-uninstall-test] update version pin: .bkit/version (pruned 1)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > leaves .bkit/version byte-identical on a targeted uninstall that prunes nothing
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > does not rewrite .bkit/version on a targeted dry-run (no writes)
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
CLAUDE.md                                        | skip-absent            | file not found — nothing to do
.claude/settings.json                            | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-preflight.sh                  | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-gateguard.cjs                 | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-readguard.cjs                 | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-guardrails.cjs                | skip-absent            | file not found — nothing to do
.mcp.json                                        | skip-absent            | file not found — nothing to do

[bkit-uninstall-test] [dry-run] update version pin: .bkit/version (pruned 1)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > strips package.json bkit install-state block on full/core uninstall (github)
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] package.json: removed bkit install-state block

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > strips package.json bkit install-state block on full/core uninstall (linear)
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] package.json: removed bkit install-state block

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > strips package.json bkit install-state block on full/core uninstall (jira)
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] package.json: removed bkit install-state block

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > keeps package.json bkit block on targeted (non-core) uninstall (github)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > keeps package.json bkit block on targeted (non-core) uninstall (linear)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > keeps package.json bkit block on targeted (non-core) uninstall (jira)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > strip-block is idempotent: running on already-stripped file no-ops
[bkit-uninstall-test] preserve: AGENTS.md (markered-text but no bkit markers found — 100% consumer content)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > strip-block is idempotent: running on already-stripped file no-ops
[bkit-uninstall-test] preserve: AGENTS.md (markered-text but no bkit markers found — 100% consumer content)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — nuke > --nuke --yes deletes all present files without interactive prompt
[bkit-uninstall-test] delete: AGENTS.md
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] delete: .bkit/.env.example
[bkit-uninstall-test] delete: .bkit/version
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete: .claude/settings.json
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/mcp.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .bkit
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/settings.json leaves no grants behind > strips allow/deny/ask together, including install's WebFetch enrichment
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/settings.json leaves no grants behind > preserves a permission the consumer added themselves
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] strip-json-scope: .claude/settings.json
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/bkit-cloud.md cleanup > deletes .claude/bkit-cloud.md when the claude host is uninstalled
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] delete: .claude/bkit-cloud.md (generated cloud setup doc)
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/bkit-cloud.md cleanup > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
CLAUDE.md                                        | skip-absent            | file not found — nothing to do
.claude/settings.json                            | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-preflight.sh                  | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-gateguard.cjs                 | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-readguard.cjs                 | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-guardrails.cjs                | skip-absent            | file not found — nothing to do
.mcp.json                                        | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/bkit-cloud.md cleanup > leaves .claude/bkit-cloud.md untouched when claude is NOT in the uninstall set
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .cursor/bkit-cloud.md cleanup > deletes .cursor/bkit-cloud.md when the cursor host is uninstalled
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/mcp.json (file not found — nothing to do)
[bkit-uninstall-test] delete: .cursor/bkit-cloud.md (generated cloud setup doc)
[bkit-uninstall-test] prune empty dir: .cursor

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .cursor/bkit-cloud.md cleanup > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
.cursor/hooks.json                               | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-preflight.sh                  | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-guardrails.cjs                | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-gateguard.cjs                 | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-readguard.cjs                 | skip-absent            | file not found — nothing to do
.cursor/cli.json                                 | skip-absent            | file not found — nothing to do
.cursor/rules/bkit-rules.mdc                     | skip-absent            | file not found — nothing to do
.cursor/mcp.json                                 | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .cursor/bkit-cloud.md cleanup > leaves .cursor/bkit-cloud.md untouched when cursor is NOT in the uninstall set
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .codex/bkit-cloud.md cleanup > deletes .codex/bkit-cloud.md when the codex host is uninstalled
[bkit-uninstall-test] absent: .codex/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] delete: .codex/bkit-cloud.md (generated cloud setup doc)
[bkit-uninstall-test] prune empty dir: .codex

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .codex/bkit-cloud.md cleanup > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
.codex/hooks.json                                | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-gateguard.cjs                  | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-readguard.cjs                  | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-guardrails.cjs                 | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-rules.cjs                      | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .codex/bkit-cloud.md cleanup > leaves .codex/bkit-cloud.md untouched when codex is NOT in the uninstall set
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — bkit's own repository > leaves .bkit/templates/ and the payload links in a linked worktree of the package root
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — bkit's own repository > still deletes .bkit/templates/ and the payload links in an ordinary consumer folder
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] delete: .bkit/templates/
[bkit-uninstall-test] delete: .bkit/core (payload view link)
[bkit-uninstall-test] delete: .bkit/shared (payload view link)
[bkit-uninstall-test] prune empty dir: .bkit

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — bkit's own repository > install and uninstall agree on a linked worktree: neither changes .bkit/templates/
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
AGENTS.md                                        | skip-absent            | file not found — nothing to do
.gitignore                                       | skip-absent            | file not found — nothing to do
.gitattributes                                   | skip-absent            | file not found — nothing to do
.bkit/.env.example                               | skip-absent            | file not found — nothing to do
.bkit/version                                    | skip-absent            | file not found — nothing to do
.bkit/allowlist.json                             | skip-absent            | file not found — nothing to do
.bkit/authoring.md                               | skip-absent            | file not found — nothing to do
.bkit/cloud.md                                   | skip-absent            | file not found — nothing to do
.bkit/cli.md                                     | skip-absent            | file not found — nothing to do
.bkit/comparison.md                              | skip-absent            | file not found — nothing to do
.bkit/install.md                                 | skip-absent            | file not found — nothing to do
.bkit/jsonl.md                                   | skip-absent            | file not found — nothing to do
.bkit/LICENSE.md                                 | skip-absent            | file not found — nothing to do
.bkit/pipeline.md                                | skip-absent            | file not found — nothing to do
.bkit/providers.md                               | skip-absent            | file not found — nothing to do
.bkit/prompts.md                                 | skip-absent            | file not found — nothing to do
.bkit/router.md                                  | skip-absent            | file not found — nothing to do
.bkit/templates.md                               | skip-absent            | file not found — nothing to do
.bkit/trackers.md                                | skip-absent            | file not found — nothing to do
.bkit/workflows.md                               | skip-absent            | file not found — nothing to do
.bkit/README.md                                  | skip-absent            | file not found — nothing to do
.agents/context.md                               | skip-absent            | file not found — nothing to do
.agents/docs.md                                  | skip-absent            | file not found — nothing to do
.agents/rules.md                                 | skip-absent            | file not found — nothing to do
.agents/skills.md                                | skip-absent            | file not found — nothing to do
.agents/shortcuts.md                             | skip-absent            | file not found — nothing to do
.bkit/lite.md                                    | skip-absent            | file not found — nothing to do


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (97 tests) 2340ms
   ✓ runUninstall — bkit's own repository (3)
     ✓ leaves .bkit/templates/ and the payload links in a linked worktree of the package root 348ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (51 tests) 1178ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (355 tests) 709ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (60 tests) 7117ms
   ✓ bkit tasks currency (6)
     ✓ currency matches a task on a moved symbol 435ms
     ✓ currency leaves run logs out: a symbol named only in another plan's log matches no task 378ms
     ✓ currency emits no hunk outside the matched set 494ms
     ✓ currency exits 0 with no hunks when no task matches 535ms
     ✓ currency judges base...against (origin/dev), not base...HEAD 704ms
   ✓ bkit tasks takeover (18)
     ✓ packs a refusal larger than the task cap and records every test exactly once 351ms
     ✓ packs a feasible mixed-file refusal after reconsidering an earlier task 367ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 764ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 641ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (49 tests | 3 skipped) 120ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (146 tests) 12981ms
   ✓ bkit decisions counts (38)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 311ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 466ms
     ✓ Try again is offered for every base verdict 609ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (59 tests) 176ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 201ms
(node:62500) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:62500) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (79 tests) 172ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (40 tests) 145ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (95 tests) 150ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 27ms
(node:62701) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 103ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (107 tests) 137ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 317892ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 562ms
     ✓ rejects missing explicit and ambiguous existing branch selections 618ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 841ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 727ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 585ms
     ✓ a refused --continue carries git's own reason 660ms
     ✓ --file records nothing for a refused rebase 514ms
     ✓ refuses a code conflict and aborts the rebase on the spot 517ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1044ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 585ms
     ✓ produces byte-identical output to merge=union 1519ms
     ✓ restores a trailing newline so the next append starts on its own line 834ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 798ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 1383ms
     ✓ refuses a union that leaves a line which is not JSON 682ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1108ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1439ms
     ✓ refuses a lockfile whose regenerate command fails 825ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 925ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 833ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 816ms
     ✓ refuses and aborts when both sides changed the hand-written region 589ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 685ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1061ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 983ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 512ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 612ms
     ✓ refuses and aborts when a side deleted the install record 463ms
     ✓ refuses a conflicted doc the repo's script does not list 441ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 421ms
     ✓ removes a stale sentinel when the rebase succeeds 773ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 1129ms
     ✓ resolves a conflict in each of two replayed commits across rounds 741ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 704ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1020ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 687ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 802ms
     ✓ refuses another feature's plan log and names the rule in the reason 491ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 426ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 707ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 724ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 494ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 699ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 450ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 711ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 604ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 787ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 785ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 898ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 898ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 406ms
       ✓ skips (12) with no anchor 404ms
       ✓ skips (12) when the base is unreachable in this clone 396ms
       ✓ skips (12) when nothing landed since the base 485ms
       ✓ runs (0) with the landed path count once dev moved 706ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 395ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 687ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 484ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 672ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1608ms
     ✓ runs exactly one git push 1270ms
     ✓ --set-upstream records the upstream 487ms
     ✓ refuses with no branch checked out 415ms
     ✓ --mode=dev refuses a feature checkout 465ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1208ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1604ms
     ✓ --require-ci pushes as-is when dev has not moved 611ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1623ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2807ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 698ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1192ms
     ✓ --mode=abort pushes when the branch has no open PR 1191ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 1037ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 645ms
     ✓ --open-pr carries the MCP answer and skips gh 827ms
     ✓ --mode=abort on dev pushes plainly without probing 953ms
     ✓ rejects an unknown mode 471ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1960ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 995ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1087ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3064ms
     ✓ skip-ci HEAD on the replay is refused 999ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2885ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 3645ms
     ✓ a level local dev is a plain push, recording nothing extra 1044ms
     ✓ a record with no commits pushes nothing 863ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 564ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1301ms
     ✓ a rewritten branch is refused, never forced 793ms
     ✓ refuses dev and main with exit 21 and pushes nothing 469ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1412ms
     ✓ refuses a detached HEAD (exit 5) 655ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 1601ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 1537ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 1824ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1959ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 1146ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1693ms
     ✓ an up-to-date branch is a no-op 1134ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 2047ms
     ✓ a fetch that fails exits 10 663ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 884ms
     ✓ scan-diff still reports a new skip when its test … 827ms
     ✓ scan-diff reports a skip moved onto a different t… 1213ms
     ✓ scan-diff does not cancel a skip moved between am… 688ms
     ✓ scan-diff does not spend an unchanged duplicate t… 659ms
     ✓ scan-diff recognizes a renamed test file 691ms
     ✓ scan-diff recognizes a suite moved into a differe… 855ms
     ✓ scan-diff does not let unrelated additions hide a… 943ms
     ✓ scan-diff attributes deletion to its old test ins… 716ms
     ✓ scan-diff consumes each moved assertion once and … 926ms
     ✓ scan-diff does not match identical assertions fro… 939ms
     ✓ scan-diff does not match the same leaf test name … 1208ms
     ✓ scan-diff does not match a same-named test with d… 881ms
     ✓ scan-diff does not match a same-named test with c… 961ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 814ms
     ✓ --paths with no match exits 1 748ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 489ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 869ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1137ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 852ms
     ✓ --marker reads a diff over 1 MiB 829ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 1269ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 877ms
     ✓ scan-diff finds an added skip 952ms
     ✓ scan-diff ignores a skip predating the base 947ms
     ✓ scan-diff reports a disabled test with its line 896ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 836ms
     ✓ scan-diff ignores a removed comment in a test file 955ms
     ✓ scan-diff ignores an assertion moved within the file 1390ms
     ✓ scan-diff still reports a removed assertion 959ms
     ✓ scan-diff reports an assertion re-added only outside the test file 784ms
     ✓ scan-diff finds an added pytest mark skip 917ms
     ✓ scan-diff finds an added unittest skip 876ms
     ✓ scan-diff finds an added bare skip call 774ms
     ✓ scan-diff ignores a quoted skip in a documentation file 838ms
     ✓ scan-diff ignores a marker literal in a non-test source file 724ms
     ✓ scan-diff ignores an assertion whose expectation changed 794ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 679ms
     ✓ scan-diff reports a deleted test file 1014ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 616ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1948ms
     ✓ a title that already carries the marker is left alone 1604ms
     ✓ with no open PR: pushes the marker commit and edits no title 1649ms
     ✓ a re-run is deduped: no second marker commit 2018ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 2411ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 583ms
     ✓ --title-set skips gh entirely 1103ms
     ✓ refuses dev and main (exit 21) 478ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1657ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 3489ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 2078ms
   ✓ branches sync feature reconciliation (10)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 4359ms
     ✓ continues only the explicitly recorded target through the public merge command 2831ms
     ✓ fetches the unseen feature head before classifying the base 2302ms
     ✓ fast forwards the feature before either base path is chosen 4355ms
     ✓ merges divergent feature tips without rebasing either side 2527ms
     ✓ continues the feature merge before starting a dev merge 4697ms
     ✓ publishes local code with a CI running head before bookkeeping 4423ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 5014ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 4445ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 3354ms
   ✓ branches sync (28)
     ✓ Path A when origin/dev is an ancestor of HEAD 960ms
     ✓ Path B once dev moved; --head checks a given commit 1628ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1307ms
     ✓ --merge-docs merges dev when docs/ is behind 1313ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1265ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1552ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1480ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1231ms
     ✓ --merge-docs skips an empty bkit:generate script 1039ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 948ms
     ✓ --merge-docs never merges on dev itself 965ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1498ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1208ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1280ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1349ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 700ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1820ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2353ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2629ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1883ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2273ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1945ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1502ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1848ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1210ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 827ms
     ✓ exits 10 when the fetch fails 563ms
     ✓ refuses --merge-docs with --head, and an unknown --head 534ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 1067ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1686ms
     ✓ a failed install stops ship (16) 1454ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1097ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1137ms
     ✓ exits 10 when the fetch fails 795ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 556ms
     ✓ preserves unlanded file type changes in the shared landed comparison 576ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1368ms
     ✓ names only the file whose branch version never reached dev 1295ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1110ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1184ms
     ✓ a path under a directory named : that dev never touched is not reported landed 493ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 386ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 560ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2678ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2973ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2524ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2789ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 5864ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 5819ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 1010ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1567ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1913ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 4026ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 3834ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1973ms
     ✓ uses tree entry equivalence for design and plan land cleanup 5862ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1787ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1547ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1396ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 769ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1829ms
     ✓ land removes the worktree when only the copied .env is untracked 1736ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1338ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 2247ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3249ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2193ms
     ✓ landPr refuses a main-based PR without retrying 814ms
     ✓ landPr refuses when the PR base is unknown 784ms
     ✓ PR not open (closed): stops (17) at once, no retry 1023ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 887ms
     ✓ --attempt names the merge round in a fix commit 945ms
     ✓ commits a rewritten and a deleted tracked file 810ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 759ms
     ✓ reports undeclared and runs nothing with no scripts 548ms
     ✓ reports undeclared and runs nothing with an empty script 610ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 817ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 594ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 412ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 574ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 520ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 616ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 688ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 337ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 548ms

 Test Files  23 passed (23)
      Tests  2629 passed | 3 skipped (2632)
   Start at  14:29:22
   Duration  318.45s (tests 99%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1002-build-one-planned/build-group-gate-1-2.log.reports/vitest-12806.xml

[bkit:gate:changed] named: bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register
ok 3 refresh drops a file deleted in the index from the build
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept
ok 7 an absent doc is built from the starter
ok 8 a doc with one marker stops the run and is not written
ok 9 a doc with the markers out of order stops the run and is not written
ok 10 a hand-written doc without markers stops the run and is not written
ok 11 a marker named inside a sentence is not taken for a marker line

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/tasks.test.ts .bkit/core/engine/commands/workflow/tasks.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/tasks.test.ts .bkit/core/engine/commands/workflow/tasks.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts DETAILS.md dist/commands/workflow/steps.js dist/commands/workflow/tasks.js dist/commands/workflow/tests.js docs/capabilities.md docs/plans/202611/1002-build-one-planned-plan.md docs/plans/202611/logs/1002-build-one-planned/build-brief-1-1.md docs/plans/202611/logs/1002-build-one-planned/build-brief-tests-1-1.md docs/plans/202611/logs/1002-build-one-planned/build-diff-1-1.md docs/plans/202611/logs/1002-build-one-planned/build-diff-1-2.md docs/plans/202611/logs/1002-build-one-planned/build-plan-gaps-remediate-1-1-log.md docs/plans/202611/logs/1002-build-one-planned/build-plan-tasks-1-log.md docs/plans/202611/logs/1002-build-one-planned/build-plan-tests-1-log.md docs/plans/202611/logs/1002-build-one-planned/build-plan-verify-1-1.md docs/plans/202611/logs/1002-build-one-planned/build-plan-verify-1-2.md docs/plans/202611/logs/1002-build-one-planned/build-tests-green-1-1.md docs/plans/202611/logs/1002-build-one-planned/build-tests-green-1-2.md docs/plans/202611/logs/1002-build-one-planned/build-tests-red-1-1.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 2018 of 3554 lines (168 KB of 292 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
