
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/shared/chats.ts dist/commands/workflow/run-facts.js dist/shared/chats.js docs/observability.md package.json

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1046-measure-idle-time build-holistic-gate is waiting for tests (up to 1200s), 1st in line: in use by 1356-holistic-gate-3 — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1356-dev-email-domain (pid 9585, since 14:01:52), last run took 1m5s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat (pid 78749, since 14:09:46), last run took 0m2s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1046-measure-idle-time build-holistic-gate is waiting for tests (still, 1 min so far) (up to 1200s), 1st in line: in use by 1356-holistic-gate-3 — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1356-dev-email-domain (pid 9585, since 14:01:52), last run took 1m5s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat (pid 78749, since 14:09:46), last run took 0m2s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1046-measure-idle-time build-holistic-gate is waiting for tests (still, 2 min so far) (up to 1200s), 1st in line: in use by 1356-holistic-gate-3 — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1356-dev-email-domain (pid 9585, since 14:01:52), last run took 1m5s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat (pid 78749, since 14:09:46), last run took 0m2s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1046-measure-idle-time build-holistic-gate is waiting for tests (still, 3 min so far) (up to 1200s), 1st in line: in use by 1356-holistic-gate-3 — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1356-dev-email-domain (pid 9585, since 14:01:52), last run took 1m5s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat (pid 78749, since 14:09:46), last run took 0m2s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1046-measure-idle-time build-holistic-gate is waiting for tests (still, 4 min so far) (up to 1200s), 1st in line: in use by 1356-holistic-gate-3 — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1356-dev-email-domain (pid 9585, since 14:01:52), last run took 1m5s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat (pid 78749, since 14:09:46), last run took 0m2s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1046-measure-idle-time build-holistic-gate is waiting for tests (still, 5 min so far) (up to 1200s), 1st in line: in use by 1356-holistic-gate-3 — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1356-dev-email-domain (pid 9585, since 14:01:52), last run took 1m5s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat (pid 78749, since 14:09:46), last run took 0m2s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1046-measure-idle-time build-holistic-gate is waiting for tests (still, 6 min so far) (up to 1200s), 1st in line: in use by 1356-holistic-gate-3 — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1356-dev-email-domain (pid 9585, since 14:01:52), last run took 1m5s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat (pid 78749, since 14:09:46), last run took 0m2s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1046-measure-idle-time build-holistic-gate is waiting for tests (still, 7 min so far) (up to 1200s), 1st in line: in use by 1356-holistic-gate-3 — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1356-dev-email-domain (pid 9585, since 14:01:52), last run took 1m5s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat (pid 78749, since 14:09:46), last run took 0m2s

[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 82569ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ adopts the main checkout even when called from a linked worktree 306ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1454ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 344ms
     ✓ the adopted linked worktree holds the log directory 343ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 424ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1459ms
     ✓ says so when the adopted worktree has no hooks directory 786ms
     ✓ does not report a ~ hooks directory that exists 619ms
     ✓ names no package install for a missing hooks directory outside the checkout 659ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 657ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 882ms
     ✓ may debug in place on dev 370ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 751ms
     ✓ debug in place on dev from a linked worktree records its own checkout 857ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 772ms
     ✓ a new run of the same FID rewrites startSha 1463ms
     ✓ a resume of the same FID reuses the record 1290ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1333ms
       ✓ drops a commit id that is not on the branch 1396ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1301ms
       ✓ writes an empty commit list when the run has no run-commits row 1486ms
       ✓ ignores a row from before the open run started 1815ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2050ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1892ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1771ms
       ✓ ignores the row on origin/dev when the run there is closed 1976ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1573ms
         ✓ wins over the row on origin/dev, which is then not needed 1650ms
         ✓ wins over the row in the checkout's own log while the run is open 1435ms
         ✓ still drops a commit id that is not on the branch 1554ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1880ms
         ✓ is ignored when it was parked for another workflow 1439ms
         ✓ is removed once the record is rebuilt 1509ms
         ✓ is removed when the live record already stands for the open run 1391ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 720ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 702ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 781ms
     ✓ a stale record without a lock is replaced 842ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 644ms
     ✓ refuses inherited unpublished dev commits in every ship mode 2334ms
     ✓ names inherited commits and ship recovery in the refusal 513ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 725ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 724ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 356ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 384ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 378ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 385ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 327ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 812ms
       ✓ preserves staged-only mode during landed cleanup 761ms
       ✓ preserves staged-only type during landed cleanup 775ms
       ✓ preserves staged-only deletion during landed cleanup 703ms
       ✓ removes landed staged content when both index and working contents are on dev 734ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 815ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 1472ms
         ✓ still refuses appended friction rows as uncommitted 799ms
         ✓ still refuses friction rows alone as uncommitted 608ms
         ✓ still refuses another dirty path as uncommitted 771ms
         ✓ still refuses an edited committed row as uncommitted 784ms
         ✓ still refuses a removed committed row as uncommitted 868ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 865ms
       ✓ deletes the proved local and remote branch at their landed tips 852ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1028ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1131ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1129ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 809ms
       ✓ still refuses as not-landed when a branch file differs from local dev 780ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 387ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 372ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 584ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 1300ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 385ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 616ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 940ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 340ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1149ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 433ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 601ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (150 tests) 122648ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 444ms
   ✓ the corpus matches the instructions store (9)
     ✓ has no findings 14287ms
     ✓ every prompt and workflow has the three header blocks 454ms
     ✓ sync has nothing left to rewrite 9519ms
     ✓ every clause reaches the cut-off of one surface it applies to 1429ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 14122ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 13087ms
   ✓ the plan-supersession-inventory clause (1)
     ✓ plan-supersession-inventory covers superseded whole test files via DELETE and in-file cases via UPDATE 12869ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 11986ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 11744ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 15453ms
   ✓ retired strategy clauses stay recorded and synced carriers match instructions.md 16787ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (293 tests) 57463ms
   ✓ closed workflow runs do not supply a slop base to the full gate 702ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 505ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2658ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 849ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 853ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 576ms
     ✓ numbers runs within the workflow's active run and per step 666ms
     ✓ a FAIL test-run row records each failing case as file and name 313ms
     ✓ a PASS test-run row records no failed tests 789ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 355ms
     ✓ preserves the formal result when local evidence capture is unavailable 893ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 404ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 873ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 373ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 810ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 585ms
     ✓ --since-pass-of skips failing runs and steps it does not name 976ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 711ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 433ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 411ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 508ms
     ✓ a deleted file that no file mentions passes and the log says so 323ms
     ✓ a failed importer search runs the whole check 448ms
     ✓ --changed-since=feature-base starts at the feature's start commit 508ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 422ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 732ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 304ms
     ✓ uncommitted code blocks the receipt until it is committed 614ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 414ms
     ✓ only the required push gate records a receipt 513ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 533ms
   ✓ bkit tests red / green (55)
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 300ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 393ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 605ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 317ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 518ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 382ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 888ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 375ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 346ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 430ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 385ms
       ✓ a resumed tests red skips a taken-over entry 332ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 386ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 660ms
     ✓ green: a passed-accepted test is already landed, not a gap 317ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 322ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 309ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 354ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 444ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 459ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 485ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 591ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 365ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 595ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 387ms
     ✓ green: lists each gap kind, with the runner output 412ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 904ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 383ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 369ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 400ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1093ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 848ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 303ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 407ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 48577ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 936ms
   ✓ preserves the requested event for selected-workflow verification 460ms
   ✓ requires selected other-workflow success at the exact pushed head 1340ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 737ms
     ✓ a CI selection keeps the failed job names, capstone left out 393ms
     ✓ filters branch and PR discovery by configured workflow and exact head 456ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1021ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 992ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1035ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 940ms
     ✓ checks the named repository base and fails closed on missing evidence 343ms
     ✓ rejects MCP capstone jobs belonging to another run 389ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 410ms
     ✓ --fetch refreshes origin/<branch> before gating 379ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 359ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1083ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 337ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 504ms
     ✓ a failed re-trigger push names the cause in the log 313ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 672ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1201ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 715ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 397ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 511ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 486ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 745ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 713ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 400ms
     ✓ CLI: verdict JSON, body scan, exit codes 505ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 920ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 795ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 744ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 672ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 431ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 303ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1209ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 317ms
       ✓ without --repo no call gains a --repo flag 385ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1616ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 399ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 466ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 325ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 303ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1882ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 397ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 309ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 309ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 363ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 376ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 385ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 378ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 384ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 385ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (313 tests) 93639ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 2146ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 759ms
     ✓ finishes validated CI evidence rounds without local clamp records 328ms
     ✓ finishes a CI round only with its own failed job count 412ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 309ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 417ms
     ✓ reports a failed commit with exit 8 without writing the row 423ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 380ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 363ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 502ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 510ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 325ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 406ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 346ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 375ms
     ✓ --derived-artifact (13)
       ✓ keeps derived text out of comment bodies and commit descriptions 355ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 353ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 453ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 585ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 428ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 472ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 773ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 473ms
     ✓ --post needs --number; without --post there is no tracker key 311ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 406ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 305ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 554ms
     ✓ writeStepRow refuses when a recorded path changed 703ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 324ms
     ✓ writeStepRow appends its commit sha to the record 574ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 524ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 591ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 498ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 634ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 339ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 815ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 597ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 510ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 751ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 355ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 360ms
     ✓ the tests step's finish passes its own group's and taken-over tests 581ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 327ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 344ms
     ✓ refuses a later code step that changes a BLOCKED change again 378ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 461ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 849ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 356ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 333ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 396ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 419ms
     ✓ the same contradicted finish run again adds no second task or row 481ms
     ✓ exit 11 adds a takeover while the owning task is open 377ms
     ✓ a mixed refusal names both tests and words the problem for each kind 444ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 438ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 360ms
     ✓ preserves the baseline blob in a legacy additive change record 315ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 616ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 460ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 686ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 607ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 328ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 308ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 415ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 481ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 666ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 421ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 641ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ does not count an artifact the run found committed when it started 367ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 358ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 687ms
   ✓ bkit steps finish (28)
     ✓ counts plus items under ## CRITICAL 319ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 980ms
     ✓ the gaps-remediate and holistic steps build the output too 1504ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 458ms
     ✓ an empty bkit:generate script counts as undeclared 462ms
     ✓ a step that is not a code step never runs bkit:generate 406ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 810ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 829ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 841ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 565ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 851ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1003ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 661ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1072ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 792ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 769ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1114ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2019ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 800ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 725ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 691ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 809ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 626ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 781ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 670ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 946ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 666ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1233ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 488ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 337ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 478ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 399ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1183ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1182ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1187ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 828ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 563ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 761ms
     ✓ steps finish reads bkit.autoCompactWindow from repo root when invoked from a subdirectory 490ms
   ✓ steps finish build-challenge shared findings (9)
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 385ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 349ms
 ✓ .bkit/core/engine/commands/land.test.ts (51 tests) 48792ms
   ✓ pushToDev (37)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 1109ms
     ✓ runs code.ts through its declared gate in the built checkout 1138ms
     ✓ runs code.ts through its declared gate in the built checkout 1254ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1265ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1390ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1130ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1145ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1225ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 679ms
     ✓ runs the full gate for replayed debug code 941ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1266ms
     ✓ installs local dependencies against the built target tree 1507ms
     ✓ runs the configured frozen install even without root dependencies 929ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 882ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 949ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 1065ms
     ✓ never pushes local dev commits missing from origin/dev 1019ms
     ✓ dev moved: rebuilds on the new dev and pushes again 2220ms
     ✓ dev moved before every push: exhausted, nothing landed 2702ms
     ✓ any other refusal is returned, not retried 854ms
     ✓ pushToDev replays a commit range onto origin/dev 951ms
     ✓ a replay retries on the new dev when dev moved 1611ms
     ✓ pushToDev log line names what it lands 823ms
     ✓ runs no git hooks in the throwaway checkout, and says so 1022ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1030ms
     ✓ a push that fails without a server answer is returned once, never retried 831ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1141ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 823ms
     ✓ lands from a clone whose fetch refspec omits dev 906ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 1062ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 0 other active run(s) 2406ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 1 other active run(s) 1749ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 2 other active run(s) 3250ms
     ✓ still blocks the push when a landing gate exits 0 after modifying a tracked file 1673ms
     ✓ keeps engine journaling enabled for normal bkit calls outside the landing gate 3894ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 52746ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 495ms
     ✓ names each net-new and worsened finding in the log and the JSON 338ms
     ✓ fails on a net score rise with no net count change 331ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 367ms
     ✓ treats a net score at or below 0.001 as float noise 346ms
     ✓ passes when the change only resolves findings 342ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 318ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 378ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 370ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 384ms
     ✓ exits 4 on a dropped net field instead of silently passing 306ms
     ✓ exits 4 on no summary instead of silently passing 300ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 509ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 4212ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4575ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1964ms
     ✓ a genuinely new finding fails the gate 1122ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1454ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 1611ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 1902ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 2230ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 415ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 1 when the remote head is not an ancestor (a rewritten PR head) 327ms
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 609ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 480ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 322ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 605ms
     ✓ a top-level glob in the setting does not reach into folders 466ms
     ✓ a push that changes no files is not proven a min push 518ms
     ✓ exits 7 when a commit or its base cannot be read 474ms
     ✓ exits 0 when every changed file is an audit report under docs/audits 470ms
     ✓ exits 0 when an audit template changes only below its bkit:end, and says why 504ms
     ✓ refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end 566ms
     ✓ refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end 579ms
     ✓ refuses an audit template whose bkit:end line itself changes, beside one changed only below its bkit:end 627ms
     ✓ refuses an audit template that is new at the pushed commit, beside one changed only below its bkit:end 601ms
     ✓ refuses an audit template that is deleted at the pushed commit, beside one changed only below its bkit:end 567ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 537ms
     ✓ refuses an audit template that gains a second bkit:end line, beside one changed only below its bkit:end 530ms
     ✓ refuses docs/templates/bkit-plan.md changed only below its bkit:end, beside an audit template changed only below 590ms
     ✓ refuses docs/templates/sub/bkit-audit-x.md changed only below its bkit:end, beside an audit template changed only below 448ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 641ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 677ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 726ms
     ✓ --target=main refuses a change to an audit template's project section only 800ms
     ✓ --target=main accepts a plans-only range 359ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 424ms
     ✓ refuses a code conflict and aborts the rebase on the spot 447ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 450ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 419ms
     ✓ produces byte-identical output to merge=union 912ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 632ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 650ms
     ✓ refuses a lockfile whose regenerate command fails 525ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 790ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 724ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 426ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 585ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 796ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 996ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 513ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 353ms
       ✓ runs (0) with the landed path count once dev moved 644ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 338ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 452ms
         ✓ compares with origin/dev when local dev is behind it 691ms
         ✓ names the ref it skipped on when local dev and origin/dev match 378ms
         ✓ errors (2) when --against is given as well 324ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 719ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1046ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1645ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 422ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 431ms
     ✓ --mode=abort pushes when the branch has no open PR 526ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 411ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 368ms
     ✓ --open-pr carries the MCP answer and skips gh 576ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 944ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1171ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2081ms
     ✓ skip-ci HEAD on the replay is refused 675ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1497ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 482ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 788ms
     ✓ a fetch that fails exits 10 337ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 434ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 444ms
     ✓ scan-diff attributes deletion to its old test ins… 438ms
     ✓ scan-diff consumes each moved assertion once and … 498ms
     ✓ scan-diff does not match identical assertions fro… 502ms
     ✓ scan-diff does not match the same leaf test name … 518ms
     ✓ scan-diff does not match a same-named test with d… 548ms
     ✓ scan-diff does not match a same-named test with c… 519ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 465ms
     ✓ --paths with no match exits 1 401ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 300ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 578ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 597ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 498ms
     ✓ scan-diff ignores a removed comment in a test file 475ms
     ✓ scan-diff ignores an assertion moved within the file 453ms
     ✓ scan-diff still reports a removed assertion 437ms
     ✓ scan-diff reports an assertion re-added only outside the test file 503ms
     ✓ scan-diff finds an added pytest mark skip 448ms
     ✓ scan-diff finds an added unittest skip 387ms
     ✓ scan-diff finds an added bare skip call 388ms
     ✓ scan-diff ignores a quoted skip in a documentation file 429ms
     ✓ scan-diff ignores a marker literal in a non-test source file 421ms
     ✓ scan-diff ignores an assertion whose expectation changed 449ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 450ms
     ✓ scan-diff reports a deleted test file 552ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 369ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 3092ms
     ✓ publishes local code with a CI running head before bookkeeping 2967ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3384ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2295ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1924ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2181ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1106ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1508ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2584ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1693ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1548ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 845ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 840ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 439ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1208ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1261ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1012ms
     ✓ --merge-docs skips an empty bkit:generate script 975ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 857ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1310ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1640ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1092ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1277ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1638ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 984ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 550ms
     ✓ exits 10 when the fetch fails 587ms
     ✓ refuses --merge-docs with --head, and an unknown --head 519ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1266ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1207ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1109ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 998ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1093ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1091ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1033ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1278ms
     ✓ a failed install stops ship (16) 959ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 950ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 883ms
     ✓ exits 10 when the fetch fails 641ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 528ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 1925ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2333ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2438ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1380ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 5098ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 483ms
     ✓ reports undeclared and runs nothing with an empty script 869ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1204ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1256ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 741ms
> [bkit] TRUNCATED HERE — 81 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 442ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1859ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 425ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 686ms
     ✓ writes no row when status.jsonl does not exist 383ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 394ms
     ✓ aborts a rebase only when one is in progress 772ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 581ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 491ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 636ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 636ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 454ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 582ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 437ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1126ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 397ms
     ✓ --max-exceeded says a handover is due without any sentinel 396ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 332ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 374ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 305ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1339ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1339ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 697ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 683ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 653ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 660ms
     ✓ skips an error file in the log folder that is a directory 650ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 546ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 543ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 562ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 498ms
     ✓ a debug run in SOAK mode always needs a handover 434ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1015ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1133ms
     ✓ workflows fail derives every closed-list cause and validates --cause 4462ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 558ms
       ✓ counts subagents of an earlier chat the run's session rows name 541ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1027ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 528ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1202ms
       ✓ records no context block, and still closes, outside a Claude Code session 543ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 542ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 833ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 624ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 552ms
     ✓ records ending held and publish false on the workflow-done row 518ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 457ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 528ms
     ✓ an unwritable stats path is logged and never fails the close 489ms
     ✓ appends the completeness row before the workflow-done row 562ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 517ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 579ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 791ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 486ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 437ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 912ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 361ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 417ms
     ✓ --number without --outbox is a usage error 400ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 525ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 524ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 385ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1355ms
     ✓ --flush with nothing to record commits and pushes nothing 754ms
     ✓ --flush carries the named worktree's logs into the dev commit 1271ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1813ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1882ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1675ms
     ✓ closePr titles the PR by the record it carries 1671ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13499ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2726ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2851ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1757ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1667ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1688ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1693ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2175ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3019ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12743ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1807ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2156ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1728ms
     ✓ --push commits in the named worktree, not the checkout it runs from 940ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 4744ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2470ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 4071ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2031ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1772ms
     ✓ a close that landed releases the lock 2182ms
     ✓ removes the worktree before it releases the lock 1829ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 377ms
     ✓ names the branch, not the remote-tracking ref, in each URL 444ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1207ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 568ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 451ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 425ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1880ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 652ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1736ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 3273ms
       ✓ a run closed by workflow-failed keeps no parked copy 2860ms
       ✓ a run closed by workflow-done keeps no parked copy 3742ms
       ✓ a FAILED run gets no row 3385ms
       ✓ a DONE run gets no row 3239ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2831ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 414ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 739ms
     ✓ a missing summary file exits 13 before anything is written 311ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 389ms
     ✓ a folder outside the outbox sessions folder is kept 464ms
     ✓ without --session-dir prints no sessionRemoved 320ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 2686ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 997ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 2166ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 1076ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 2595ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 771ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 550ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 981ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 786ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 936ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 1171ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 359ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 4840ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 5059ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 2257ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 2521ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1665ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 3715ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1943ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 2096ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1706ms
     ✓ counts files committed since --base 924ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1658ms
     ✓ runs nothing and exits 0 when no file changed 866ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 798ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ refuses a PR from dev, main, or the base itself 757ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 465ms
     ✓ retries a failed create once, and exits 5 when it fails twice 1366ms
     ✓ exits 5 when the open-PR probe errors 433ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 515ms
     ✓ exits 6 when the created PR's base is not --base 339ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 514ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 600ms
     ✓ exits 4 when gh errors and 80 when it needs auth 474ms
   ✓ bkit prs scan-body (10)
     ✓ flags [no ci] in the landed commit body (exit 1) 355ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 428ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 413ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 314ms
   ✓ bkit prs update-branch --only-if-required (6)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ exits 80 without updating when gh cannot read dev's required checks 330ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 378ms
   ✓ bkit prs verbose-ci (4)
     ✓ strips the marker, with or without its bkit prefix 327ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (226 tests) 80439ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 501ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 443ms
     ✓ decisions skip exits 1 when the Source changed header is missing 313ms
     ✓ decisions skip exits 1 when an item is not Accept 463ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ writes a settled row with its evidence for plan.questions and design.questions 326ms
     ✓ refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing 388ms
     ✓ refuses http(s):// --evidence URLs with embedded credentials or whitespace and redacts credentials from the error 400ms
     ✓ refuses settled-questions files with subheadings or an empty section instead of silently exiting 0 380ms
     ✓ refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding 347ms
> [bkit] TRUNCATED HERE — 77 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (31 tests) 67532ms
   ✓ verified incremental push gates (31)
     ✓ keeps the later failure when two full gates overlap on the same commit 4188ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 3765ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 477ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 576ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 626ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 6424ms
     ✓ does not fall back through a malformed later success receipt 2604ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1361ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1737ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1633ms
     ✓ a gate that has not finished leaves no failed receipt 1096ms
     ✓ the restore step leaves another worktree's .failed file alone 942ms
     ✓ a pending attempt whose process is gone is not treated as running 3552ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 2876ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 1353ms
     ✓ does not record a committed tree 1573ms
     ✓ records no proof for a failed gate or lighter gate 3021ms
     ✓ requires integration proof when integration is declared 3031ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 5740ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 1191ms
   ✓ bkit issues labels (25)
     ✓ merged drops every phase label and bkit:failed; refuses --failed=on with it 453ms
     ✓ autoRouteSuffix follows an exact bkit:auto label, with or without a transition 458ms
     ✓ builds the two board payloads from bkit.tracker.github.project 368ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ posts the printed body; an identical recent comment is not posted twice 464ms
     ✓ renders audit comments from the report and preserves tracker adapters 1855ms
     ✓ a failed post exits 0 with done false and the reason 499ms
     ✓ --file: an engine-action row per run dedups a re-run without reading the issue 457ms
   ✓ bkit issues comment workflow-run proof (7)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ needs --session-dir or --outbox; skips tracker none and an issue-less run 406ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 2860ms
     ✓ retains an authoritative replacement after a successful read and failed write 333ms
     ✓ a failed read prints done false and the transition of the given --label set 367ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 727ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 48356ms
   ✓ best effort comment friction (4)
     ✓ continues after friction and diagnostic writes fail without recursion 338ms
     ✓ distinguishes fallback attempts from known delivery and lost reports 557ms
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 2918ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ rolls over after intervening comments external edits and deletion 693ms
     ✓ starts only new source after overflow or missing source 493ms
     ✓ uses exact new comment after a failed eligibility read 589ms
   ✓ bounded nonfatal publication (10)
     ✓ falls back to a new comment after failed or uncertain append 487ms
     ✓ recognizes append success within budget without unnecessary resend 386ms
     ✓ preserves a human correction after lost append recognition and a later report 621ms
     ✓ contains exhausted append and create failures without fabricated success 933ms
     ✓ keeps multipart loss and duplicate handling bounded and nonfatal 636ms
     ✓ keeps positive acknowledgment after receipt cache or postflight failure 493ms
     ✓ reserves new comment opportunity within total delivery budget 1429ms
     ✓ contains preparation state lock and reconciliation exceptions 605ms
     ✓ attempts independent attention after routine uncertainty 666ms
     ✓ seals an acknowledged segment after a postflight intervening comment 526ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ gh exit 1 (gh: Not Found (HTTP 404)) -> not-found 935ms
     ✓ gh exit 1 (gh: Bad credentials (HTTP 401)) -> auth 470ms
     ✓ gh exit 1 (error connecting to api.github.com) -> network 349ms
     ✓ gh exit 4 (To get started with GitHub CLI, please run:  gh auth login) -> auth 408ms
     ✓ fetches the issue and its comments as GitHub returns them 407ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 850ms
     ✓ invalidates missing corrupt and unsupported progress cache 1936ms
     ✓ contains cache read and write failures as standalone degradation 686ms
     ✓ uses legacy receipts and contains receipt failures 567ms
     ✓ skips issue-less runs and tracker none 415ms
     ✓ records an engine-action row and skips the same key + body on a re-run 692ms
     ✓ a recent identical comment counts as done (the final close comment) 547ms
     ✓ a failed post reports done false with the reason and never leaks a token 465ms
   ✓ label writes (5)
     ✓ writeLabels creates missing next:* label on linear before updating issue labels and state 751ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ linear: markdown round-tripped by Linear still dedups on the marker 547ms
     ✓ a different marker hash posts 455ms
     ✓ a status.jsonl write that fails after the post is done with a warning, never done false 315ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 20099ms
   ✓ bkit review unit (27)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ review open retains round-1 unsettled HIGH finding in unsettledHigh when round 2 finishes PASS with no findings 314ms
     ✓ review open keeps confirmed finding settled and preserves unsettled check history after fix commits modify evidence files 499ms
     ✓ review open fails non-zero when round-2 base commit and fallback whole-run diff both fail to resolve 402ms
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 2033ms
     ✓ review check refuses empty dot and out-of-repo evidence-file paths 676ms
     ✓ review check refuses a round that has no step-done snapshot instead of falling back to an earlier round 481ms
     ✓ review open exits EXIT_NO_STATUS with structured error on malformed or null status.jsonl lines 471ms
     ✓ review check refuses a round that has no step-done snapshot instead of falling back to round 1 446ms
     ✓ review open rejects traversal fid and step and invalid or regex-meta workflow values 357ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ review open settles a stale same-round rejected check when superseded by a fresh HEAD check 873ms
     ✓ review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact 1317ms
     ✓ review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails 487ms
     ✓ review check flattens multiline why and run with oneLine and validates step and workflow identifiers 478ms
     ✓ review open for plan-review round 2 omits git diff and renders open, unsettled, and rejected findings with reasons 752ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ review check records finding-check row against plan-review attempt-2 row lacking round and design-review snapshots 692ms
     ✓ review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup 755ms
     ✓ review check scrubs env secrets and credentials from EXIT_KEY_MISMATCH error messages 342ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (95 tests) 20722ms
   ✓ bkit challenge merge (55)
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 1731ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1923ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 702ms
     ✓ challenge gate without --base sizes only the branch's own lines 914ms
   ✓ bkit challenge merge — shared findings integration (17)
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 842ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1356ms
     ✓ runGit names ENOBUFS when output passes the limit 1313ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1296ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 552ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1079ms
   ✓ isManagedRun (1)
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs 339ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (81 tests) 2557ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 14726ms
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (33 tests) 2943ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error 428ms
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 607ms
     ✓ checkStaleEvidence rejects leading-dash and empty sha without writing files and marks checks stale 324ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 808ms
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
     ✓ releases only its delivery token on every exit 316ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ reclaims a finished (DONE or FAILED) run's old lock 376ms
     ✓ with no status log, a lock of any age is reclaimed as orphaned 356ms
   ✓ bkit locks release (7)
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 773ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1910ms
     ✓ a refused dev push is logged, never fails the close 2293ms
     ✓ an unreachable remote is logged, never fails the close 781ms
stdout | .bkit/core/engine/commands/install/uninstall.test.ts > buildDecisionTable — markered-text format > strips only the managed blocks of .agents/context.md and .agents/skills.md, marker included
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 968 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 474 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 120 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 470ms
     ✓ counts commits behind origin/dev and the divergence age 533ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 883ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ from a worktree, still names the main checkout and its outbox 526ms
> [bkit] TRUNCATED HERE — 69 lines omitted. Dropped content was NOT read.
     ✓ preserves records and reports an unread remainder when no continuation is available 487ms
     ✓ follows summary cursors even when the first page is shorter than the limit 351ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 367ms
     ✓ reports an unread remainder at the page cap 402ms
     ✓ rejects missing summaries instead of treating them as empty results 308ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ follows summary cursors even when the first page is shorter than the limit 341ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 348ms
     ✓ reports an unread remainder at the page cap 310ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 418ms
     ✓ rejects missing summaries instead of treating them as empty results 512ms
     ✓ reports a failed first page as unavailable 454ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (309 tests) 689ms
   ✓ starter section citations (1)
> [bkit] TRUNCATED HERE — 119 lines omitted. Dropped content was NOT read.
No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/commands/stats.test.ts (21 tests) 50ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (27 tests) 33ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 87ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 26ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (19 tests) 245ms
 ✓ .bkit/core/engine/ledgers/journal.test.ts (22 tests) 798ms
 ✓ .bkit/core/engine/tools/instructions-coverage.test.ts (38 tests) 1009ms
   ✓ the repo (8)
     ✓ has no coverage findings 834ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 311ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 90ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower applies the merge rule to a rebase that carries a raise above ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/checks/before/files.test.ts (34 tests) 93ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 67ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 65ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 136ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 20ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/checks/tips/index.test.ts (30 tests) 1496ms
   ✓ tipsText pending plan reviews (2)
     ✓ tipsText merges worktree and main-checkout pending plan reviews and tolerates malformed status.jsonl and null tipsBase 578ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower carries an owner raise on one side through a merge with a lowered other side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/commands/workflow/runtime.test.ts (52 tests) 4649ms
   ✓ bkit runtime detect — the table (19)
     ✓ local (no primitives) -> LOCAL, worktrees and dev pushes 306ms
     ✓ runtime detect reports the registered linked worktree holding feat/{fid} when outside .worktrees 322ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 3081ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 1295ms
     ✓ validates adapted legacy and fallback context through the same receipt path 411ms
(node:70646) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:70646) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:70646) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:70646) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:70646) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:70646) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:70646) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:70646) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:70646) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:70646) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:70646) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:70646) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:70646) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:70646) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:70646) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:70646) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:70646) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/ci-scripts.test.ts (30 tests) 25841ms
   ✓ unit slots and workers stay within the supplied budget 411ms
   ✓ CI without a lock uses the documented fallback and honours an override 488ms
   ✓ shipped copy-and-own test files (6)
     ✓ ci/bkit-check-capstone.test.mjs passes when run on its own 483ms
     ✓ ci/bkit-test-awake.test.mjs passes when run on its own 19569ms
     ✓ ci/lanes/bkit-resolve-push-base.test.mjs passes when run on its own 2724ms
   ✓ bkit-check-capstone (10)
     ✓ passes its own copy-and-own test file (bkit's own copy) 370ms
   ✓ template verbose marker step (manual run) (4)
     ✓ verbose marker step writes VERBOSE_CI, TURBO_LOG_LEVEL and DEBUG to GITHUB_ENV for a [verbose ci] head commit 350ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 858ms
   ✓ bkit tests jump (4)
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 323ms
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

 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 615ms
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 429ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 74ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 23ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (19 tests) 213ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (27 tests) 76ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 65ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 69ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 62ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 47ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 8989ms
   ✓ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 422ms
     ✓ commits only a literal filename containing pathspec characters 1735ms
     ✓ all-months bookkeeping requires an explicit caller allowance 423ms
     ✓ subdirectory root checks HEAD ancestors relative to root 2127ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 373ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 3906ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 32ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 26ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (13 tests) 27ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 65ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 14ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 177ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 45ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 26ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 1671ms
   ✓ bkit setup protect-main — apply (5)
     ✓ PUTs the policy requiring the default capstone check 362ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 59ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 38ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 29ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 34ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower settles a revert of a raise at ours' ceiling less the lowering theirs carries
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 31ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 28ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797827171390.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797827171393.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797827171394.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1797827171405.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 32ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (3 tests) 12ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-d90SeV/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vbRsqM/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vbRsqM/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vbRsqM/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vbRsqM/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vbRsqM/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vbRsqM/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vbRsqM/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vbRsqM/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vbRsqM/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vbRsqM/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oTeyFO/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oTeyFO/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oTeyFO/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oTeyFO/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oTeyFO/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oTeyFO/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oTeyFO/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oTeyFO/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oTeyFO/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oTeyFO/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oTeyFO/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-iY8kBK/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-iY8kBK/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-iY8kBK/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-iY8kBK/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-iY8kBK/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-iY8kBK/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-iY8kBK/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-iY8kBK/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-iY8kBK/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-iY8kBK/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-iY8kBK/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PG64Mf/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PG64Mf/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PG64Mf/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PG64Mf/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PG64Mf/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PG64Mf/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PG64Mf/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PG64Mf/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PG64Mf/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PG64Mf/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nvlcnq/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nvlcnq/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nvlcnq/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nvlcnq/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nvlcnq/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nvlcnq/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nvlcnq/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nvlcnq/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nvlcnq/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nvlcnq/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nvlcnq/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nvlcnq/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nvlcnq/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nvlcnq/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nvlcnq/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nvlcnq/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nvlcnq/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nvlcnq/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nvlcnq/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nvlcnq/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 743ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 21ms
 ✓ .bkit/core/engine/audits/templates/context-github-ci-block.test.ts (4 tests) 4000ms
   ✓ GitHub selected-evidence context blocks (4)
     ✓ fetches pinned attempts without branch discovery and filters unpinned discovery 1224ms
     ✓ emits complete receipts only after all selected job logs succeed 1679ms
     ✓ ends pinned diffs at selected commits with ancestral same-workflow baselines 1094ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 11ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 229ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 194ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 1362ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 144ms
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

 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 394ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 49ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 19ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick of a raise that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 13ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 240ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 14ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 12ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 26ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 816ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers reads the script's slots output and returns four workers on 10 local cores 307ms
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 478ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 1913ms
   ✓ repoConfigFile (3)
     ✓ answers for the cwd, not an inherited GIT_DIR 316ms
   ✓ guardRepoConfig (6)
     ✓ fails a fixture identity written through a leaked GIT_DIR, and removes it 315ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 26ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick -n run while a rebase is paused
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

(node:30921) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:30921) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:30921) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:30921) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 68ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses git am -3 of a raise patch that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 4118ms
   ✓ stepBase (7)
     ✓ returns the commit that holds the last step-done row 545ms
     ✓ with a step name returns the commit of the row before that step's latest row 555ms
     ✓ falls back to the run start commit, and null with no run 571ms
     ✓ returns the parentSha of an uncommitted row even after a later commit sweeps it in 453ms
     ✓ with no file on a feat/{FID} branch, picks that FID's run when another run is in progress 670ms
     ✓ skips a build-takeover row written inside the step it measures 535ms
     ✓ with no file on a branch that is not feat/{FID}, picks the run this branch started when another run is in progress 786ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 133ms
 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (58 tests) 41604ms
   ✓ bkit-text-ceiling check (5)
     ✓ names only the files that grew since the record's last commit 554ms
     ✓ check in a shallow clone names the largest files when the record commit is the shallow boundary 561ms
   ✓ bkit-text-ceiling lower and update (19)
     ✓ update with nothing to raise names the other worktree whose total is above its ceiling, with a cd command 501ms
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 417ms
     ✓ check run with --preserve-symlinks-main through a symlinked script path exits 1 above the ceiling 348ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 784ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 477ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 454ms
     ✓ lower refuses a folder whose every prompt file is unstaged and names the folder 540ms
     ✓ lower names every counted file whose staged change is not yet committed 1422ms
     ✓ lower prints no not-yet-committed note when the index equals HEAD for the counted files 1173ms
     ✓ lower prints no not-counted note when a line-ending rule makes disk differ from the index byte for byte 719ms
     ✓ lower counts this root's index when the caller's GIT_DIR names another repo 852ms
     ✓ update leaves out an unstaged edit and names it as not counted 598ms
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 602ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 703ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1926ms
     ✓ lower settles a rebase conflict between two lowering branches to a record check passes 1648ms
     ✓ lower applies the merge rule to a rebase that carries a raise above ours' ceiling 1487ms
     ✓ lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total 1194ms
     ✓ lower keeps the reason of ours when both sides hold the same ceiling 1176ms
     ✓ a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages 1460ms
     ✓ lower carries an owner raise on one side through a merge with a lowered other side 1611ms
     ✓ lower refuses a merged total above what both sides allow and leaves the conflicted record unchanged 1842ms
     ✓ lower refuses when both sides raised and the merged total is above the higher side 1552ms
     ✓ lower refuses while a text file is still unmerged 1035ms
     ✓ check and update on a record in a merge conflict name the lower command 1058ms
   ✓ bkit-text-ceiling on a record conflict that is not a merge or a rebase (8)
     ✓ lower refuses a revert conflict whose merge-rule allowance is above ours' ceiling 1240ms
     ✓ lower refuses a replay that leaves no state file above the ours-only allowance 1462ms
     ✓ lower settles a revert of a raise at ours' ceiling less the lowering theirs carries 1544ms
     ✓ lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling 1482ms
     ✓ lower refuses a cherry-pick of a raise that already landed 1496ms
     ✓ lower refuses a revert run while a rebase is paused 1516ms
     ✓ lower refuses a cherry-pick -n run while a rebase is paused 1827ms
     ✓ lower refuses git am -3 of a raise patch that already landed 1991ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 10ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 285ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 3342ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 3332ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 38ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 22ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 19ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 72ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 7ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 14ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 99ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 12ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 23ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 29ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 22ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (4 tests) 18ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 11ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 49ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 8ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 70ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 22ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 7ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 92ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1426ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 306ms
     ✓ limits execSync and execFileSync the same way 608ms
     ✓ stops a child that ignores SIGTERM at the remaining time 302ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 11ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 8ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 31ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 1356ms
   ✓ featureBase and defaultRange (3)
     ✓ name the origin/dev meeting point when local dev has not moved 360ms
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 560ms
     ✓ featureBase falls back to the origin/dev meeting point when local dev already contains HEAD 433ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 10ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 7ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (5 tests) 116ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 9ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 14ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 23106ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 15294ms
     ✓ every fence parses under zsh -n 7698ms

 Test Files  204 passed (204)
      Tests  10449 passed | 3 skipped (10452)
   Start at  14:18:17
   Duration  499.93s (tests 98%, import 1%, transform 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797826220860-8896-a3c46c462aa4-U9QDPV/reports/vitest-69801.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/shared/chats.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/shared/chats.ts dist/commands/workflow/run-facts.js dist/shared/chats.js docs/observability.md package.json
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=docs/observability.md
✔ 0 errors, 0 warnings and 0 suggestions in 1 file.
passed: true
skipped: null
files: 1

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 1986 of 4492 lines (165 KB of 374 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
