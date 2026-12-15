
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/skills/bkit-debug/SKILL.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/workflows.md .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/workflow/compaction-advice.test.ts .bkit/core/engine/commands/workflow/compaction-advice.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/status.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/ledgers/status.ts .bkit/core/engine/render/__snapshots__/bkit-debug.none.txt .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts .bkit/core/workflows/bkit-debug.md .bkit/instructions.md .bkit/jsonl.md .bkit/version .bkit/workflows.md .claude/commands/bkit-debug.md .cursor/commands/bkit-debug.md .opencode/commands/bkit-debug.md DETAILS.md dist/commands/workflow/compaction-advice.js dist/commands/workflow/run-facts.js dist/commands/workflow/status.js dist/commands/workflow/steps.js dist/ledgers/status.js dist/shared/chats.js docs/capabilities.md docs/data-schema.md docs/observability.md scripts/harvest/bkit-harvest.mjs vitest.setup.ts


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 70545ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1460ms
   ✓ preserves the requested event for selected-workflow verification 673ms
   ✓ requires selected other-workflow success at the exact pushed head 2113ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1070ms
     ✓ saves the failed job count without the capstone job 327ms
     ✓ a CI selection keeps the failed job names, capstone left out 572ms
     ✓ saves no failed job count when no job failed 354ms
     ✓ filters branch and PR discovery by configured workflow and exact head 649ms
     ✓ freezes explicit workflow run attempt and all failed job pages 301ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1479ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1589ms
     ✓ validates normalized fallback evidence against the requested identity 357ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1720ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1409ms
     ✓ checks the named repository base and fails closed on missing evidence 528ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 383ms
     ✓ rejects MCP green runs from another workflow at the same head 432ms
     ✓ rejects MCP capstone jobs belonging to another run 570ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 701ms
     ✓ --fetch refreshes origin/<branch> before gating 596ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 670ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1118ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 489ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 739ms
     ✓ a failed re-trigger push names the cause in the log 489ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1135ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1800ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 680ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 473ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 634ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 662ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 333ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 845ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 951ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 443ms
     ✓ CLI: verdict JSON, body scan, exit codes 618ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 506ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1257ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 948ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 942ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 897ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 602ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 367ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1403ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 382ms
       ✓ without --repo no call gains a --repo flag 361ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1630ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 324ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 301ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 349ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 470ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 372ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 632ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 729ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 570ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2528ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 745ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 635ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 546ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 974ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 784ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 666ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 701ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 728ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 744ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (147 tests) 185794ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 825ms
   ✓ the corpus matches the instructions store (9)
     ✓ has no findings 25087ms
     ✓ every prompt and workflow has the three header blocks 644ms
     ✓ sync has nothing left to rewrite 15092ms
     ✓ every clause reaches the cut-off of one surface it applies to 2035ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 20883ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 21924ms
   ✓ the plan-supersession-inventory clause (1)
     ✓ plan-supersession-inventory covers superseded whole test files via DELETE and in-file cases via UPDATE 19365ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 21061ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 22137ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 35993ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (302 tests) 124675ms
   ✓ reviewer repair paths (11)
     ✓ accepts section suffixes and ignores commented completion sections 388ms
   ✓ interrupted reviewer reports (7)
     ✓ re-asks for missing and empty reviewer reports without writing status 327ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 3068ms
     ✓ requires nonempty unfenced reviewer sections 386ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 381ms
     ✓ requires local evidence for the Build producer named by its clamp log 988ms
     ✓ finishes validated CI evidence rounds without local clamp records 381ms
     ✓ finishes a CI round only with its own failed job count 521ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 364ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 421ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 417ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 390ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 318ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 368ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 367ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 423ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 557ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 404ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 407ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 322ms
       ✓ keeps derived text out of comment bodies and commit descriptions 469ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 383ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 474ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 580ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 475ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 669ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 890ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 508ms
     ✓ --post needs --number; without --post there is no tracker key 331ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 476ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 340ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 790ms
     ✓ writeStepRow refuses when a recorded path changed 773ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 329ms
     ✓ writeStepRow appends its commit sha to the record 682ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 695ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 309ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 672ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 858ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 953ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 375ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1217ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 841ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 775ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 394ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1160ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 456ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 416ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 563ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 645ms
     ✓ the tests step's finish passes its own group's and taken-over tests 704ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 397ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 363ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 425ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 424ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 410ms
     ✓ the refusal names the recorded baseline to restore 388ms
     ✓ refuses a later code step that changes a BLOCKED change again 503ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 390ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 687ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 314ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 335ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 505ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 422ms
     ✓ the same contradicted finish run again adds no second task or row 489ms
     ✓ exit 11 adds a takeover while the owning task is open 400ms
     ✓ a mixed refusal names both tests and words the problem for each kind 474ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 475ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 531ms
     ✓ preserves the baseline blob in a legacy additive change record 500ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 897ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 580ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 761ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 743ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 388ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 434ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 513ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 649ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 695ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 441ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 687ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 385ms
     ✓ does not count an artifact the run found committed when it started 597ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 522ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 906ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1219ms
     ✓ the gaps-remediate and holistic steps build the output too 2910ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 587ms
     ✓ an empty bkit:generate script counts as undeclared 562ms
     ✓ a step that is not a code step never runs bkit:generate 582ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1431ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1648ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1129ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 819ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1425ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1718ms
     ✓ --commit=none does not run bkit:generate 352ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 948ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1492ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 981ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1399ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1818ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2810ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 3050ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1472ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 1309ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1832ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1849ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1862ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1267ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 2216ms
     ✓ refuses steps done for build-plan-tests in the build workflow 367ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 995ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1631ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 698ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 399ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 694ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 460ms
   ✓ bkit steps finish — compaction advice (6)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1215ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1059ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1545ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 950ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 698ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 1023ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (281 tests) 78937ms
   ✓ closed workflow runs do not supply a slop base to the full gate 758ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 754ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3744ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1546ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 307ms
     ✓ expires conservatively for unreadable Darwin identity null 416ms
     ✓ expires conservatively for unreadable Darwin identity "" 355ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 370ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1123ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 434ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 435ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 381ms
     ✓ a log under the outbox is named main-checkout relative in the record 364ms
     ✓ a log small enough is copied whole: not clamped, raw null 336ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 343ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1117ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 404ms
     ✓ numbers runs within the workflow's active run and per step 1061ms
     ✓ tests run --file records the tested snapshot on its test-run row 449ms
     ✓ a FAIL test-run row records each failing case as file and name 504ms
     ✓ a PASS test-run row records no failed tests 1227ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 433ms
     ✓ without --file no row is written and the output carries row null 365ms
     ✓ preserves the formal result when local evidence capture is unavailable 1270ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 637ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1598ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 587ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 393ms
     ✓ the nothing-to-run row records the tested snapshot 417ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 356ms
     ✓ an empty selection whose raw log cannot be written records no PASS 380ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1147ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 936ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1414ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1018ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 674ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 635ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 684ms
     ✓ a deleted file that no file mentions passes and the log says so 509ms
     ✓ a failed importer search runs the whole check 661ms
     ✓ --changed-since=feature-base starts at the feature's start commit 753ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 600ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 987ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 424ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 442ms
     ✓ a failing required push gate leaves the failed marker 383ms
     ✓ uncommitted code blocks the receipt until it is committed 753ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 452ms
     ✓ only the required push gate records a receipt 612ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 623ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a backtick table at its opening line, and locks its rows 326ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 326ms
   ✓ bkit tests red / green (52)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 586ms
     ✓ a planned test that passes is a vacuous gap, exit 1 366ms
     ✓ a planned test absent from a loaded report is a missing gap 438ms
     ✓ a file that fails to load is a red of kind red-not-loaded 623ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 682ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 325ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 685ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 355ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 357ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 998ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 510ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 735ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 511ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1102ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 474ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 496ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 611ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 489ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 612ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 310ms
       ✓ a resumed tests red skips a taken-over entry 498ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 542ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 785ms
     ✓ green: a passed-accepted test is already landed, not a gap 430ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 471ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 507ms
     ✓ green: --group audits only that group's tasks 507ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 508ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 596ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 588ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 619ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 441ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 382ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 635ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 420ms
     ✓ green: lists each gap kind, with the runner output 453ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 831ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 350ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 417ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 425ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 342ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 352ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 327ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 350ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 386ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1072ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 372ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (113 tests) 92092ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ adopts the main checkout even when called from a linked worktree 363ms
     ✓ design and plan in place on main are refused 359ms
     ✓ still adopts a cloud session branch whose upstream is main 382ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1483ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 446ms
     ✓ the adopted linked worktree holds the log directory 411ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 421ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 2080ms
     ✓ says so when the adopted worktree has no hooks directory 963ms
     ✓ does not report a ~ hooks directory that exists 679ms
     ✓ names no package install for a missing hooks directory outside the checkout 731ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 699ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 920ms
     ✓ may debug in place on dev 521ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 975ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1132ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 946ms
     ✓ a new run of the same FID rewrites startSha 1642ms
     ✓ a resume of the same FID reuses the record 1553ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1860ms
       ✓ drops a commit id that is not on the branch 1757ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1779ms
       ✓ writes an empty commit list when the run has no run-commits row 1793ms
       ✓ ignores a row from before the open run started 1999ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2341ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 2551ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 2065ms
       ✓ ignores the row on origin/dev when the run there is closed 2356ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1861ms
         ✓ wins over the row on origin/dev, which is then not needed 2237ms
         ✓ wins over the row in the checkout's own log while the run is open 1934ms
         ✓ still drops a commit id that is not on the branch 1974ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1880ms
         ✓ is ignored when it was parked for another workflow 2016ms
         ✓ is removed once the record is rebuilt 1851ms
         ✓ is removed when the live record already stands for the open run 1579ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 844ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 879ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1075ms
     ✓ a stale record without a lock is replaced 1154ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 889ms
     ✓ refuses inherited unpublished dev commits in every ship mode 3370ms
     ✓ names inherited commits and ship recovery in the refusal 1132ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 1336ms
     ✓ ship names a missing feat branch 447ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 1160ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 410ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 396ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 434ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 535ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 344ms
     ✓ tells a caller inside the removed worktree where to cd 309ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 824ms
       ✓ preserves staged-only mode during landed cleanup 850ms
       ✓ preserves staged-only type during landed cleanup 885ms
       ✓ preserves staged-only deletion during landed cleanup 909ms
       ✓ removes landed staged content when both index and working contents are on dev 898ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 916ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 1715ms
         ✓ still refuses appended friction rows as uncommitted 1057ms
         ✓ still refuses friction rows alone as uncommitted 751ms
         ✓ still refuses another dirty path as uncommitted 907ms
         ✓ still refuses an edited committed row as uncommitted 880ms
         ✓ still refuses a removed committed row as uncommitted 894ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 849ms
       ✓ deletes the proved local and remote branch at their landed tips 1025ms
       ✓ retains the remote branch when origin refuses its conditional deletion 977ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1504ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1423ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 1005ms
       ✓ still refuses as not-landed when a branch file differs from local dev 936ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 393ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 357ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 662ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 39885ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 1294ms
     ✓ runs code.ts through its declared gate in the built checkout 1268ms
     ✓ runs code.ts through its declared gate in the built checkout 1319ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1296ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1545ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1215ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1239ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1274ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 765ms
     ✓ runs the full gate for replayed debug code 958ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1477ms
     ✓ installs local dependencies against the built target tree 1594ms
     ✓ runs the configured frozen install even without root dependencies 1174ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 1092ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 1161ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 1203ms
     ✓ never pushes local dev commits missing from origin/dev 1152ms
     ✓ dev moved: rebuilds on the new dev and pushes again 2102ms
     ✓ dev moved before every push: exhausted, nothing landed 3021ms
     ✓ any other refusal is returned, not retried 1127ms
     ✓ pushToDev replays a commit range onto origin/dev 1304ms
     ✓ a replay retries on the new dev when dev moved 2168ms
     ✓ pushToDev log line names what it lands 1098ms
     ✓ runs no git hooks in the throwaway checkout, and says so 1114ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1189ms
     ✓ a push that fails without a server answer is returned once, never retried 1103ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1526ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 958ms
     ✓ lands from a clone whose fetch refspec omits dev 1393ms
     ✓ build throwing stops the landing and removes the throwaway checkout 343ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 47895ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 362ms
     ✓ names each net-new and worsened finding in the log and the JSON 369ms
     ✓ fails on a net score rise with no net count change 346ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 346ms
     ✓ treats a net score at or below 0.001 as float noise 323ms
     ✓ passes when the change only resolves findings 336ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 337ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 369ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 352ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 337ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 335ms
     ✓ exits 4 on a dropped net field instead of silently passing 319ms
     ✓ exits 4 on no summary instead of silently passing 355ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4542ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1139ms
     ✓ a genuinely new finding fails the gate 937ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 867ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 840ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 335ms
     ✓ exits 1 naming the files outside, whatever the commit message says 316ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 562ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 393ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 310ms
> [bkit] TRUNCATED HERE — 71 lines omitted. Dropped content was NOT read.
     ✓ openDecision gate ignores a Gate line below the header 345ms
     ✓ reads Test attempt from a tests pause 365ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2024ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 474ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 534ms
     ✓ writes no row when status.jsonl does not exist 359ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 360ms
     ✓ aborts a rebase only when one is in progress 785ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 657ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 710ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 413ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1468ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 385ms
     ✓ --max-exceeded says a handover is due without any sentinel 362ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 384ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 361ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 486ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 323ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 386ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 326ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 357ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 368ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 306ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1179ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1295ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 695ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 555ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 487ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 568ms
     ✓ skips an error file in the log folder that is a directory 534ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 527ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 534ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 515ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 349ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 309ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 312ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 305ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 304ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 457ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 327ms
     ✓ bkit workflows fail treats an empty --next-step as absent 349ms
     ✓ a debug run in SOAK mode always needs a handover 391ms
   ✓ bkit workflows close (31)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1016ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 667ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 706ms
     ✓ records ending held and publish false on the workflow-done row 657ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 494ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 600ms
     ✓ an unwritable stats path is logged and never fails the close 558ms
     ✓ appends the completeness row before the workflow-done row 709ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 652ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 1021ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1398ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 862ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 802ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 745ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 928ms
     ✓ --number without --outbox is a usage error 863ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 955ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 811ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 613ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1863ms
     ✓ --flush with nothing to record commits and pushes nothing 897ms
     ✓ --flush carries the named worktree's logs into the dev commit 1738ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2210ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2444ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2252ms
     ✓ closePr titles the PR by the record it carries 2161ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14884ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3587ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4221ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2733ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2659ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2717ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2902ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2414ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3954ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13930ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2838ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3550ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 4760ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2784ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1795ms
     ✓ a close that landed releases the lock 2395ms
     ✓ removes the worktree before it releases the lock 2302ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 2470ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2059ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 700ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 340ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 743ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 371ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2167ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2061ms
       ✓ a run closed by workflow-failed keeps no parked copy 2179ms
       ✓ a run closed by workflow-done keeps no parked copy 2145ms
       ✓ a FAILED run gets no row 2191ms
       ✓ a DONE run gets no row 2501ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2488ms
   ✓ bkit workflows input (10)
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 338ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 581ms
     ✓ refuses a code conflict and aborts the rebase on the spot 547ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 844ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 671ms
     ✓ produces byte-identical output to merge=union 1289ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1085ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1152ms
     ✓ refuses a lockfile whose regenerate command fails 764ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1204ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1102ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 673ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 811ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 963ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1185ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 665ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 450ms
       ✓ runs (0) with the landed path count once dev moved 911ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 468ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 621ms
         ✓ compares with origin/dev when local dev is behind it 945ms
         ✓ names the ref it skipped on when local dev and origin/dev match 478ms
         ✓ errors (2) when --against is given as well 443ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1055ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1437ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2542ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 625ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 807ms
     ✓ --mode=abort pushes when the branch has no open PR 975ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 780ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 666ms
     ✓ --open-pr carries the MCP answer and skips gh 1004ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1350ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1475ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2605ms
     ✓ skip-ci HEAD on the replay is refused 867ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1958ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 736ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1127ms
     ✓ a fetch that fails exits 10 542ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 611ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 601ms
     ✓ scan-diff attributes deletion to its old test ins… 711ms
     ✓ scan-diff consumes each moved assertion once and … 645ms
     ✓ scan-diff does not match identical assertions fro… 618ms
     ✓ scan-diff does not match the same leaf test name … 581ms
     ✓ scan-diff does not match a same-named test with d… 592ms
     ✓ scan-diff does not match a same-named test with c… 665ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 636ms
     ✓ --paths with no match exits 1 614ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 511ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 814ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 836ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 734ms
     ✓ scan-diff ignores a removed comment in a test file 709ms
     ✓ scan-diff ignores an assertion moved within the file 772ms
     ✓ scan-diff still reports a removed assertion 792ms
     ✓ scan-diff reports an assertion re-added only outside the test file 723ms
     ✓ scan-diff finds an added pytest mark skip 773ms
     ✓ scan-diff finds an added unittest skip 851ms
     ✓ scan-diff finds an added bare skip call 631ms
     ✓ scan-diff ignores a quoted skip in a documentation file 703ms
     ✓ scan-diff ignores a marker literal in a non-test source file 716ms
     ✓ scan-diff ignores an assertion whose expectation changed 657ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 740ms
     ✓ scan-diff reports a deleted test file 561ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 405ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 4000ms
     ✓ publishes local code with a CI running head before bookkeeping 5059ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 6165ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 6536ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 4635ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 4230ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2006ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2055ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3348ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2020ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1906ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1178ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1302ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 675ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1694ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1682ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1445ms
     ✓ --merge-docs skips an empty bkit:generate script 1246ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1227ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1521ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2144ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1477ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1853ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2255ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1247ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 600ms
     ✓ exits 10 when the fetch fails 582ms
     ✓ refuses --merge-docs with --head, and an unknown --head 607ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1553ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1510ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1324ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1359ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1483ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 2217ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1075ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1320ms
     ✓ a failed install stops ship (16) 1144ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1187ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1049ms
     ✓ exits 10 when the fetch fails 851ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 670ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2379ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1977ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1830ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1046ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 4047ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 659ms
     ✓ reports undeclared and runs nothing with an empty script 685ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 855ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 993ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 741ms
> [bkit] TRUNCATED HERE — 62 lines omitted. Dropped content was NOT read.
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 440ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 640ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 479ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 525ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 512ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 664ms
     ✓ check, lower and update each fail with one line naming the record when it is not valid JSON 312ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1853ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 411ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 352ms
     ✓ staging failure: exit 4 and no commit is created, no false success 326ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 429ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 377ms
> [bkit] TRUNCATED HERE — 54 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 364ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 329ms
       ✓ real appended decision revisions reach only their run summary after resume 1100ms
[feat/test 5b3815c] gate
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 34881ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 2447ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2464ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 356ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 341ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 311ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2516ms
     ✓ does not fall back through a malformed later success receipt 1411ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 992ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 968ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1083ms
     ✓ a gate that has not finished leaves no failed receipt 747ms
     ✓ the restore step leaves another worktree's .failed file alone 784ms
     ✓ a pending attempt whose process is gone is not treated as running 2663ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 2050ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 510ms
     ✓ does not record a committed tree 576ms
     ✓ records no proof for a failed gate or lighter gate 990ms
     ✓ requires integration proof when integration is declared 1256ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2125ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 901ms
     ✓ counts files committed since --base 624ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 884ms
     ✓ runs nothing and exits 0 when no file changed 587ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 606ms
> [bkit] TRUNCATED HERE — 49 lines omitted. Dropped content was NOT read.
     ✓ returns an explicit terminal reason for other merge refusals 359ms
   ✓ bkit prs merge (11)
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 320ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (13 tests) 13647ms
   ✓ diagnostic case matching (1)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3147ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2195ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 862ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 383ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1190ms
     ✓ a refused dev push is logged, never fails the close 1182ms
     ✓ an unreachable remote is logged, never fails the close 445ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (114 tests) 8621ms
   ✓ orthogonal workflow queues (4)
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 523ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1003ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 350ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (123 tests) 10488ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 324ms
     ✓ subdirectory root checks HEAD ancestors relative to root 1413ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 311ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 2849ms
 ✓ .bkit/core/engine/commands/workflow/repo.test.ts (46 tests) 7983ms
   ✓ bkit repo info (11)
     ✓ counts commits behind origin/dev and the divergence age 304ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 430ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ from a worktree, still names the main checkout and its outbox 341ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (81 tests) 4858ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1334ms
     ✓ runGit names ENOBUFS when output passes the limit 690ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 696ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 638ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 4541ms
   ✓ Vercel runtime context block (bash) (11)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ follows summary cursors even when the first page is shorter than the limit 319ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 316ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (128 tests) 4417ms
   ✓ bkit status route (22)
> [bkit] TRUNCATED HERE — 320 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1422ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 305ms
     ✓ limits execSync and execFileSync the same way 604ms
     ✓ stops a child that ignores SIGTERM at the remaining time 304ms
> [bkit] TRUNCATED HERE — 694 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 484 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 105 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-lqIc5e/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-lqIc5e/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-lqIc5e/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-lqIc5e/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-lqIc5e/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-lqIc5e/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-lqIc5e/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-lqIc5e/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-lqIc5e/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-lqIc5e/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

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

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f1RDBu/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f1RDBu/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f1RDBu/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f1RDBu/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f1RDBu/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f1RDBu/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f1RDBu/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f1RDBu/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f1RDBu/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f1RDBu/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-f1RDBu/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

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

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gfXXJc/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gfXXJc/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gfXXJc/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gfXXJc/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gfXXJc/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gfXXJc/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gfXXJc/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gfXXJc/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gfXXJc/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gfXXJc/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gfXXJc/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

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

 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 342ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rWjW7z/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rWjW7z/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rWjW7z/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rWjW7z/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rWjW7z/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rWjW7z/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rWjW7z/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rWjW7z/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rWjW7z/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rWjW7z/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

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

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyI5Rf/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyI5Rf/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyI5Rf/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyI5Rf/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyI5Rf/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyI5Rf/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyI5Rf/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyI5Rf/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyI5Rf/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyI5Rf/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyI5Rf/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyI5Rf/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyI5Rf/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyI5Rf/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyI5Rf/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyI5Rf/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyI5Rf/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyI5Rf/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyI5Rf/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uyI5Rf/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 405ms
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 406ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-kFlP5c/architecture.md — skipping (expected exactly one start/end)

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (318 tests) 418ms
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

 ✓ .bkit/core/engine/install/write.test.ts (132 tests) 280ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 360ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 302ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 781ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 465ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 278ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 208ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 212ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 208ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 202ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (18 tests) 193ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 190ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (57 tests) 197ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 163ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 150ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (60 tests) 168ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (106 tests) 162ms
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

 ✓ .bkit/core/engine/render/hosts.test.ts (148 tests) 113ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 127ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 136ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 133ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 114ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 128ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (11 tests) 57ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 96ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 109ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (79 tests) 110ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 93ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 86ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 109ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-An0PQm/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 102ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (33 tests) 101ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 108ms
 ✓ .bkit/core/engine/shared/settings.test.ts (43 tests) 93ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 82ms
(node:52709) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:52709) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (85 tests) 86ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (52 tests | 3 skipped) 75ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (111 tests) 84ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 63ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 67ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (31 tests) 84ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 78ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (7 tests) 47ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests) 65ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (27 tests) 67ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 66ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 59ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 57ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 66ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 65ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 54ms
 ✓ .bkit/core/engine/render/models.test.ts (39 tests) 54ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 51ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 65ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 55ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 54ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 47ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (40 tests) 46ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 40ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 47ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 46ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 31ms
(node:53757) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:53757) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:53757) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:53757) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 45ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 40ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 34ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 44ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 19ms
stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > writes the file when absent and records the write
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > is idempotent — a second run changes nothing
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > dry-run writes nothing but records the same write set (the `bkit check` drift signal)
[test] [dry-run] core: .bkit/allowlist.json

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

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > regenerates a hand-edited file whole
[test] core: .bkit/allowlist.json

 ✓ .bkit/core/engine/commands/stats.test.ts (14 tests) 36ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 34ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 25ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 25ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 24ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (12 tests) 23ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 23ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 25ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 22ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (7 tests) 22ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797337718579.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797337718581.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797337718581.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1797337718588.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 20ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (21 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 21ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 22ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 29ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 25ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 15ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 20ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 14ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 17ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 19ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 19ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 12ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 15ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 15ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (19 tests) 14ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 15ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (4 tests) 24ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 12ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (7 tests) 12ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 8ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 7ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 7ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 6ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 6ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 9ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 7ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 4ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 5ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 4ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 4ms

 Test Files  197 passed (197)
      Tests  9886 passed | 3 skipped (9889)
   Start at  22:21:07
   Duration  452.80s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797337266321-34697-3b3fa51bdb69-sLqIAz/reports/vitest-38339.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797337266321-34697-3b3fa51bdb69-sLqIAz/reports/node-38020.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (72.010417ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (68.933541ms)
✔ format skips a changed symlink instead of failing on it (904.618291ms)
✔ format still fails a changed regular file prettier would rewrite (996.923458ms)
✔ passes the limit args to the node --test stage (1168.36375ms)
✔ a changed workflow or prompt file runs the text ceiling test (104477.084958ms)
✔ a deleted tracked prompt file runs the text ceiling test (77.583667ms)
✔ a missing ceiling test file fails the named stage when a text path changed (59.180791ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (67.969709ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (62.711292ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (22.385125ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1734.260334ms)
✔ prose stage passes on a clean changed covered .md file (1534.171959ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1233.822542ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1363.686958ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (4533.8485ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2494.151958ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2606.7775ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (11.850666ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (745.273625ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (106.388792ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (460.949375ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (232.135209ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (234.78225ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (195.57025ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (274.766792ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (250.624458ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (242.109583ms)
ℹ tests 28
ℹ suites 0
ℹ pass 28
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 123485.775542

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797337266321-34697-3b3fa51bdb69-sLqIAz/reports/bats-pmKcGx tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..24
ok 1 stub: a response script keeps argv and exit status through the stable executable # in 33 ms
ok 2 stub: a missing response script fails instead of using the normal fixtures # in 33 ms
ok 3 stub: the response selector is cleared before running its body # in 40 ms
ok 4 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 53 ms
ok 5 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 50 ms
ok 6 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 45 ms
ok 7 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 29 ms
ok 8 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 46 ms
ok 9 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 30 ms
ok 10 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 69 ms
ok 11 stub: --paginate emits one document per page; --slurp collapses them into an array # in 109 ms
ok 12 refresh builds the register from the staged files, not HEAD or unstaged edits # in 640 ms
ok 13 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 438 ms
ok 14 refresh drops a file deleted in the index from the build # in 287 ms
ok 15 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 365 ms
ok 16 a run replaces the text between the markers and leaves the text outside them unchanged # in 154 ms
ok 17 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 108 ms
ok 18 an absent doc is built from the starter # in 77 ms
ok 19 a doc with one marker stops the run and is not written # in 78 ms
ok 20 a doc with the markers out of order stops the run and is not written # in 86 ms
ok 21 a hand-written doc without markers stops the run and is not written # in 76 ms
ok 22 a marker named inside a sentence is not taken for a marker line # in 74 ms
ok 23 the sweep prints the summary line the lane greps for # in 420 ms
ok 24 the lane's grep pattern rejects output without the summary line # in 16 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/workflow/compaction-advice.test.ts .bkit/core/engine/commands/workflow/compaction-advice.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/status.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/ledgers/status.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/skills/bkit-debug/SKILL.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/workflows.md .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/workflow/compaction-advice.test.ts .bkit/core/engine/commands/workflow/compaction-advice.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/status.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/ledgers/status.ts .bkit/core/engine/render/__snapshots__/bkit-debug.none.txt .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts .bkit/core/workflows/bkit-debug.md .bkit/instructions.md .bkit/jsonl.md .bkit/version .bkit/workflows.md .claude/commands/bkit-debug.md .cursor/commands/bkit-debug.md .opencode/commands/bkit-debug.md DETAILS.md dist/commands/workflow/compaction-advice.js dist/commands/workflow/run-facts.js dist/commands/workflow/status.js dist/commands/workflow/steps.js dist/ledgers/status.js dist/shared/chats.js docs/capabilities.md docs/data-schema.md docs/observability.md scripts/harvest/bkit-harvest.mjs vitest.setup.ts
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.bkit/core/.bkit/jsonl.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/workflows/bkit-debug.md --glob=DETAILS.md --glob=docs/capabilities.md --glob=docs/data-schema.md --glob=docs/observability.md
✔ 0 errors, 0 warnings and 0 suggestions in 7 files.
passed: true
skipped: null
files: 7

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 1888 of 4242 lines (150 KB of 350 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
