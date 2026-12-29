
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/before/index.test.ts .bkit/core/engine/checks/before/index.ts .bkit/core/engine/checks/before/repo.test.ts .bkit/core/engine/checks/before/repo.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.ts .bkit/core/engine/ledgers/status.test.ts .bkit/core/engine/ledgers/status.ts .bkit/core/engine/render/__snapshots__/bkit-build.none.txt .bkit/core/engine/render/__snapshots__/bkit-debug.none.txt .bkit/core/engine/render/__snapshots__/bkit-design.none.txt .bkit/core/engine/render/__snapshots__/bkit-plan.none.txt .bkit/core/engine/render/__snapshots__/bkit-ship.none.txt .bkit/core/engine/shared/settings.test.ts .bkit/core/engine/shared/settings.ts .bkit/core/prompts/bkit-debug-abort-handover.md .bkit/core/workflows/bkit-build.md .bkit/core/workflows/bkit-debug.md .bkit/core/workflows/bkit-design.md .bkit/core/workflows/bkit-plan.md .bkit/core/workflows/bkit-ship.md .bkit/instructions.md .bkit/ … [bkit] line shortened, 962 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (283 tests) 60505ms
   ✓ closed workflow runs do not supply a slop base to the full gate 573ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 595ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2727ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 943ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 886ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 338ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 308ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 668ms
     ✓ numbers runs within the workflow's active run and per step 706ms
     ✓ tests run --file records the tested snapshot on its test-run row 301ms
     ✓ a FAIL test-run row records each failing case as file and name 399ms
     ✓ a PASS test-run row records no failed tests 765ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 342ms
     ✓ preserves the formal result when local evidence capture is unavailable 1001ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 479ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1379ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 423ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 707ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 582ms
     ✓ --since-pass-of skips failing runs and steps it does not name 869ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 653ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 407ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 421ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 439ms
     ✓ a deleted file that no file mentions passes and the log says so 317ms
     ✓ a failed importer search runs the whole check 468ms
     ✓ --changed-since=feature-base starts at the feature's start commit 625ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 591ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 988ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 457ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 366ms
     ✓ a failing required push gate leaves the failed marker 316ms
     ✓ uncommitted code blocks the receipt until it is committed 574ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 377ms
     ✓ only the required push gate records a receipt 466ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 500ms
   ✓ bkit tests red / green (54)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 317ms
     ✓ a file that fails to load is a red of kind red-not-loaded 380ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 410ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 624ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 769ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 395ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 649ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 486ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 970ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 392ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 417ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 636ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 457ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 499ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 341ms
       ✓ a resumed tests red skips a taken-over entry 414ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 484ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 736ms
     ✓ green: a passed-accepted test is already landed, not a gap 358ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 339ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 350ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 402ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 508ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 506ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 506ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 390ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 339ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 548ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 363ms
     ✓ green: lists each gap kind, with the runner output 352ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 802ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 317ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 596ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 450ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 308ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 305ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 329ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 378ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 361ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 339ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 376ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1088ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 345ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (296 tests) 77360ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1825ms
     ✓ requires nonempty unfenced reviewer sections 306ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 428ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 309ms
     ✓ reports a failed commit with exit 8 without writing the row 387ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 324ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 310ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 536ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 499ms
   ✓ bkit steps finish (33)
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 337ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 362ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 386ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 320ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 517ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 319ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 333ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 457ms
     ✓ writeStepRow refuses when a recorded path changed 527ms
     ✓ writeStepRow appends its commit sha to the record 481ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 491ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 315ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 610ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 528ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 772ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 449ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 723ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 568ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 460ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 639ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 358ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 355ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 434ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 447ms
     ✓ the tests step's finish passes its own group's and taken-over tests 544ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 316ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 301ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 322ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 315ms
     ✓ the refusal names the recorded baseline to restore 300ms
     ✓ refuses a later code step that changes a BLOCKED change again 376ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 389ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 626ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 318ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 343ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 356ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 328ms
     ✓ the same contradicted finish run again adds no second task or row 409ms
     ✓ exit 11 adds a takeover while the owning task is open 354ms
     ✓ a mixed refusal names both tests and words the problem for each kind 423ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 534ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 429ms
     ✓ preserves the baseline blob in a legacy additive change record 404ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 611ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 479ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 660ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 562ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 362ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 344ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 421ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 587ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 756ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 467ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 710ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 307ms
     ✓ does not count an artifact the run found committed when it started 381ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 325ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 591ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 999ms
     ✓ the gaps-remediate and holistic steps build the output too 1478ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 477ms
     ✓ an empty bkit:generate script counts as undeclared 517ms
     ✓ a step that is not a code step never runs bkit:generate 388ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 982ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1043ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 978ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 519ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 941ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 985ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 718ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1085ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 876ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 832ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1154ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1907ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 819ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 842ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 601ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 805ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 702ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 790ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 759ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 945ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 503ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 840ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 336ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 338ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 300ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (198 tests) 32569ms
   ✓ bkit decisions skip (9)
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 416ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 310ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 369ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 350ms
     ✓ recommends Decide when the last round changed no source 369ms
     ✓ recommends Try again when the last round made progress 452ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 350ms
     ✓ Try again is offered for every base verdict 550ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 569ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 363ms
   ✓ bkit decisions route (8)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 3410ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1876ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 2256ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1798ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 2047ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1059ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 533ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 1832ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 581ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (2)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 302ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 27889ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 305ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 353ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 638ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 310ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 301ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 385ms
     ✓ commits a deleted literal file and a filename beginning with two dots 419ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 318ms
     ✓ --path records its commit on the run's record, like every other commit mode 431ms
     ✓ a recorded ledger commits only the rows the run appended 458ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 495ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 439ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 324ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 411ms
     ✓ under --mode=commit counts the squashed paths as something to commit 376ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 348ms
     ✓ another FID's plan file in the range: exit 7 375ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 2941ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 391ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 306ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 412ms
     ✓ real ledger append refuses supplied attribution without changing bytes 384ms
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 678ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (318 tests) 454ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-v5PBEx/architecture.md — skipping (expected exactly one start/end)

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

 ✓ .bkit/core/engine/install/write.test.ts (132 tests) 346ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (111 tests) 95ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 47755ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1094ms
   ✓ preserves the requested event for selected-workflow verification 496ms
   ✓ requires selected other-workflow success at the exact pushed head 1647ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 831ms
     ✓ a CI selection keeps the failed job names, capstone left out 427ms
     ✓ filters branch and PR discovery by configured workflow and exact head 480ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1086ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1257ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1282ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1062ms
     ✓ checks the named repository base and fails closed on missing evidence 377ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 300ms
     ✓ rejects MCP capstone jobs belonging to another run 359ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 364ms
     ✓ --fetch refreshes origin/<branch> before gating 383ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 433ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1089ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 305ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 499ms
     ✓ a failed re-trigger push names the cause in the log 315ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 670ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1040ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 410ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 367ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 378ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 455ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 493ms
     ✓ CLI: verdict JSON, body scan, exit codes 354ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 836ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 587ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 619ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 722ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 576ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1235ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 341ms
       ✓ without --repo no call gains a --repo flag 335ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1405ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 381ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 425ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 306ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1510ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 376ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 320ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 312ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 397ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 403ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 380ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 410ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 398ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 409ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (127 tests) 4540ms
   ✓ bkit status route (22)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 1013ms
   ✓ bkit status resume with an unticked takeover task (3)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 764ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 13222ms
   ✓ best effort comment friction (4)
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 1400ms
   ✓ bounded nonfatal publication (10)
     ✓ reserves new comment opportunity within total delivery budget 511ms
   ✓ postCommentOnce (13)
     ✓ progressBinding ignores non-sha256 run.progress values containing newlines or mentions and falls back to the deterministic hash 471ms
     ✓ invalidates missing corrupt and unsupported progress cache 528ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/commands/workflow/context.test.ts (125 tests) 9453ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 347ms
     ✓ keeps each context's own section banner and drops every other context's 839ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 303ms
   ✓ bkit context diff (10)
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 325ms
     ✓ --reset-log empties the step's clamp log before the record lands 444ms
   ✓ featureBase (#960) (7)
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 427ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 473ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (84 tests) 4613ms
   ✓ runLines (5)
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 356ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2474ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 421ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (53 tests | 3 skipped) 123ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 28ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (114 tests) 10324ms
   ✓ orthogonal workflow queues (4)
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 552ms
   ✓ bkit issues comment (34)
     ✓ renders header fields in the order the flags were given 330ms
   ✓ bkit issues comment --post (7)
     ✓ renders audit comments from the report and preserves tracker adapters 335ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1130ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 331ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (98 tests) 1970ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (391 tests) 869ms
(node:25861) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 245ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (80 tests) 1535ms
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
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 70 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 44794ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 557ms
     ✓ names each net-new and worsened finding in the log and the JSON 335ms
     ✓ fails on a net score rise with no net count change 322ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 304ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 331ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 303ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 309ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 530ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4742ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1144ms
     ✓ a genuinely new finding fails the gate 821ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 755ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 782ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 475ms
     ✓ fails (exit 1) when vale reports alerts 427ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 348ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 493ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 518ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 329ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 506ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 500ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1364ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 371ms
     ✓ aborts a rebase only when one is in progress 445ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 356ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 377ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 304ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 898ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 355ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 302ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 689ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 677ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 325ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 312ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 311ms
     ✓ skips an error file in the log folder that is a directory 329ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 347ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 336ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 326ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 322ms
     ✓ a debug run in SOAK mode always needs a handover 336ms
   ✓ bkit workflows close (31)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 794ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 597ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 608ms
     ✓ records ending held and publish false on the workflow-done row 642ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 436ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 514ms
     ✓ an unwritable stats path is logged and never fails the close 504ms
     ✓ appends the completeness row before the workflow-done row 544ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 537ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 719ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 987ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 632ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 612ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 442ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 498ms
     ✓ --number without --outbox is a usage error 475ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 593ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 611ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 482ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1609ms
     ✓ --flush with nothing to record commits and pushes nothing 1095ms
     ✓ --flush carries the named worktree's logs into the dev commit 1611ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2069ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2108ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2122ms
     ✓ closePr titles the PR by the record it carries 2069ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14359ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2915ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3323ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2335ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1965ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1840ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1945ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2126ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2822ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12878ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2104ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2031ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 4154ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2244ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1649ms
     ✓ a close that landed releases the lock 2003ms
     ✓ removes the worktree before it releases the lock 2015ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 2109ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1738ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 597ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 306ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 730ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 300ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2027ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1792ms
       ✓ a run closed by workflow-failed keeps no parked copy 1611ms
       ✓ a run closed by workflow-done keeps no parked copy 1699ms
       ✓ a FAILED run gets no row 1701ms
       ✓ a DONE run gets no row 1648ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1506ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 342ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 335ms
     ✓ a resumed start with another session keeps the run's first link 390ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (5)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 511ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 764ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 343ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 871ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 357ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (332 tests) 265106ms
   ✓ bkit branches parse (2)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 398ms
     ✓ refuses a code conflict and aborts the rebase on the spot 381ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 564ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 361ms
     ✓ produces byte-identical output to merge=union 725ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 565ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 752ms
     ✓ refuses a lockfile whose regenerate command fails 430ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 831ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 751ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 386ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 441ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 486ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 661ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 377ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 395ms
       ✓ runs (0) with the landed path count once dev moved 717ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 395ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 511ms
         ✓ compares with origin/dev when local dev is behind it 748ms
         ✓ names the ref it skipped on when local dev and origin/dev match 443ms
         ✓ errors (2) when --against is given as well 373ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 883ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1340ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1866ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 490ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 702ms
     ✓ --mode=abort pushes when the branch has no open PR 667ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 511ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 429ms
     ✓ --open-pr carries the MCP answer and skips gh 596ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 854ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 992ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2036ms
     ✓ skip-ci HEAD on the replay is refused 672ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1933ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 712ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1031ms
     ✓ a fetch that fails exits 10 423ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 539ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 517ms
     ✓ scan-diff attributes deletion to its old test ins… 483ms
     ✓ scan-diff consumes each moved assertion once and … 499ms
     ✓ scan-diff does not match identical assertions fro… 496ms
     ✓ scan-diff does not match the same leaf test name … 493ms
     ✓ scan-diff does not match a same-named test with d… 507ms
     ✓ scan-diff does not match a same-named test with c… 504ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 494ms
     ✓ --paths with no match exits 1 444ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 371ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 703ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 659ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 598ms
     ✓ scan-diff ignores a removed comment in a test file 595ms
     ✓ scan-diff ignores an assertion moved within the file 621ms
     ✓ scan-diff still reports a removed assertion 633ms
     ✓ scan-diff reports an assertion re-added only outside the test file 574ms
     ✓ scan-diff finds an added pytest mark skip 724ms
     ✓ scan-diff finds an added unittest skip 573ms
     ✓ scan-diff finds an added bare skip call 545ms
     ✓ scan-diff ignores a quoted skip in a documentation file 544ms
     ✓ scan-diff ignores a marker literal in a non-test source file 512ms
     ✓ scan-diff ignores an assertion whose expectation changed 511ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 477ms
     ✓ scan-diff reports a deleted test file 483ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 406ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 2792ms
     ✓ publishes local code with a CI running head before bookkeeping 2855ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3766ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2556ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2040ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2202ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1105ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1287ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2048ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1213ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1165ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 767ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 842ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 460ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1462ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1786ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1678ms
     ✓ --merge-docs skips an empty bkit:generate script 1015ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 874ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1019ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1417ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1206ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1402ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1674ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 911ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 534ms
     ✓ exits 10 when the fetch fails 445ms
     ✓ refuses --merge-docs with --head, and an unknown --head 622ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1510ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1539ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1375ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1320ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1405ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1387ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 929ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1342ms
     ✓ a failed install stops ship (16) 1097ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1123ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1118ms
     ✓ exits 10 when the fetch fails 716ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 518ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2179ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1774ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1536ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 939ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3252ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 548ms
     ✓ reports undeclared and runs nothing with an empty script 533ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 684ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 814ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 530ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 458ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 988ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 349ms
     ✓ challenge gate without --base sizes only the branch's own lines 439ms
stdout | .bkit/core/engine/commands/install/uninstall.test.ts > buildDecisionTable — markered-text format > strips only the managed blocks of .agents/context.md and .agents/skills.md, marker included
> [bkit] TRUNCATED HERE — 969 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 500 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (82 tests) 5671ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1347ms
     ✓ runGit names ENOBUFS when output passes the limit 809ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 762ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 987ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (60 tests) 287ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ returns an explicit terminal reason for other merge refusals 320ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 303ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (35 tests) 119ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (40 tests) 55ms
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 384ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1191ms
     ✓ a refused dev push is logged, never fails the close 1343ms
     ✓ an unreachable remote is logged, never fails the close 378ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (22 tests) 1464ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 318ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 397ms
stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > upgrades a file with no consumer drift (update action)
> [bkit] TRUNCATED HERE — 71 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3283ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2367ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 941ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1156ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 747ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2268ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1056ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1040ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 750ms
     ✓ counts files committed since --base 438ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 599ms
     ✓ runs nothing and exits 0 when no file changed 340ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 388ms
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 344ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 546ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 390ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 360ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 369ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 483ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1225ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ takes owner/repo from gh when it answers 388ms
     ✓ counts commits behind origin/dev and the divergence age 336ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 461ms
   ✓ bkit repo info — where the wired tracker's issues live (12)
     ✓ prints nulls under github without a board, and for keys left unset 477ms
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 403ms
 ✓ .bkit/core/engine/commands/land.test.ts (46 tests) 34295ms
   ✓ pushToDev (32)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 1105ms
     ✓ runs code.ts through its declared gate in the built checkout 1129ms
     ✓ runs code.ts through its declared gate in the built checkout 1103ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1291ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1246ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1078ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1103ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1055ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 657ms
     ✓ runs the full gate for replayed debug code 791ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1215ms
     ✓ installs local dependencies against the built target tree 1388ms
     ✓ runs the configured frozen install even without root dependencies 979ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 876ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 990ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 967ms
     ✓ never pushes local dev commits missing from origin/dev 982ms
     ✓ dev moved: rebuilds on the new dev and pushes again 1865ms
     ✓ dev moved before every push: exhausted, nothing landed 2507ms
     ✓ any other refusal is returned, not retried 1002ms
     ✓ pushToDev replays a commit range onto origin/dev 1286ms
     ✓ a replay retries on the new dev when dev moved 1834ms
     ✓ pushToDev log line names what it lands 933ms
     ✓ runs no git hooks in the throwaway checkout, and says so 834ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 951ms
     ✓ a push that fails without a server answer is returned once, never retried 801ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1109ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 888ms
     ✓ lands from a clone whose fetch refspec omits dev 883ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 959ms
 ✓ .bkit/core/engine/audits/templates/context-templates.test.ts (92 tests) 674ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (27 tests) 71ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 349ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 25ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 210ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (12 tests) 57ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 214ms
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 24511ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 1852ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1846ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1792ms
     ✓ does not fall back through a malformed later success receipt 953ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 609ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 822ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 741ms
     ✓ a gate that has not finished leaves no failed receipt 479ms
     ✓ the restore step leaves another worktree's .failed file alone 444ms
     ✓ a pending attempt whose process is gone is not treated as running 1852ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1856ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 1016ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 1058ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 1075ms
     ✓ requires proof even when the pushed increment changes no files 610ms
     ✓ ignores malformed receipts 637ms
     ✓ does not record a mutated tree 363ms
     ✓ does not record a committed tree 395ms
     ✓ records no proof for a failed gate or lighter gate 818ms
     ✓ requires integration proof when integration is declared 793ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1305ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 703ms
     ✓ invalidates proof when the gate definition changes 634ms
     ✓ keeps whole-branch docs-only classification and rejects mixed argument modes 316ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 23ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 100ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 64ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (14 tests) 40ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (28 tests) 583ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 1271ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 51ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 1673ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 614ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (12 tests) 28ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 17ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 82ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 156ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 43ms
 ✓ .bkit/core/engine/audits/templates/context-github-ci-block.test.ts (4 tests) 3091ms
   ✓ GitHub selected-evidence context blocks (4)
     ✓ fetches pinned attempts without branch discovery and filters unpinned discovery 1075ms
     ✓ emits complete receipts only after all selected job logs succeed 1270ms
     ✓ ends pinned diffs at selected commits with ancestral same-workflow baselines 743ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 30ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-n0PxrS/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aJSHm1/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aJSHm1/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aJSHm1/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aJSHm1/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aJSHm1/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aJSHm1/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aJSHm1/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aJSHm1/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aJSHm1/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-aJSHm1/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-b8DXru/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-b8DXru/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-b8DXru/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-b8DXru/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-b8DXru/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-b8DXru/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-b8DXru/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-b8DXru/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-b8DXru/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-b8DXru/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-b8DXru/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QndRPQ/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QndRPQ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QndRPQ/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QndRPQ/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QndRPQ/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QndRPQ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QndRPQ/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QndRPQ/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QndRPQ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QndRPQ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QndRPQ/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 785ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 485ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Yl54OE/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Yl54OE/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Yl54OE/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Yl54OE/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Yl54OE/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Yl54OE/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Yl54OE/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Yl54OE/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Yl54OE/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Yl54OE/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nxPs5M/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nxPs5M/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nxPs5M/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nxPs5M/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nxPs5M/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nxPs5M/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nxPs5M/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nxPs5M/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nxPs5M/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nxPs5M/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nxPs5M/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nxPs5M/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nxPs5M/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nxPs5M/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nxPs5M/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nxPs5M/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nxPs5M/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nxPs5M/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nxPs5M/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-nxPs5M/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 386ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (7 tests) 13ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 21ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 802ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 36ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 18ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (7 tests) 21ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 52ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 25ms
 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 428ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 41ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 165ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 118ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 146ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 12ms
(node:46318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:46318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:46318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:46318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:46318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:46318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:46318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:46318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:46318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:46318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:46318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:46318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:46318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:46318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:46318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:46318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:46318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/ci-scripts.test.ts (28 tests) 23878ms
   ✓ shipped copy-and-own test files (6)
     ✓ ci/bkit-check-capstone.test.mjs passes when run on its own 374ms
     ✓ ci/bkit-test-awake.test.mjs passes when run on its own 19004ms
     ✓ ci/lanes/bkit-resolve-push-base.test.mjs passes when run on its own 2573ms
   ✓ bkit-check-capstone (10)
     ✓ passes its own copy-and-own test file (bkit's own copy) 343ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 46ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 17ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 251ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 18ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 181ms
 ✓ .bkit/core/engine/render/parts.test.ts (11 tests) 1285ms
   ✓ shipped hook templates (7)
     ✓ every generated hook parses: node --check for JS, bash -n for shell 1011ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 87ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 94ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 4642ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 404ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ follows summary cursors even when the first page is shorter than the limit 309ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 1202ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 15ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 23ms
(node:15023) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:15023) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:15023) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:15023) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 45ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 92ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 137ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (19 tests) 15ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 2438ms
   ✓ stepBase (7)
     ✓ returns the commit that holds the last step-done row 353ms
     ✓ with a step name returns the commit of the row before that step's latest row 326ms
     ✓ falls back to the run start commit, and null with no run 360ms
     ✓ with no file on a feat/{FID} branch, picks that FID's run when another run is in progress 386ms
     ✓ skips a build-takeover row written inside the step it measures 335ms
     ✓ with no file on a branch that is not feat/{FID}, picks the run this branch started when another run is in progress 418ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 28ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 2515ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 2507ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 80ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 876ms
   ✓ bkit tests jump (4)
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 336ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 9ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 15ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 78ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 11ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 21ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 27ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 19ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (4 tests) 15ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 11ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 25ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 30ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 849ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 6ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 56ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 17ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 6ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 59ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1425ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 306ms
     ✓ limits execSync and execFileSync the same way 606ms
     ✓ stops a child that ignores SIGTERM at the remaining time 303ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 781ms
   ✓ featureBase and defaultRange (3)
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 332ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 7ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 23ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 9ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 5ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 6ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 10ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 13650ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 8873ms
     ✓ every fence parses under zsh -n 4715ms

 Test Files  197 passed (197)
      Tests  9942 passed | 3 skipped (9945)
   Start at  09:47:40
   Duration  365.82s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797378459217-53665-9d8c2ae4e8bd-BrxeHv/reports/vitest-54090.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797378459217-53665-9d8c2ae4e8bd-BrxeHv/reports/node-54085.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (92.279625ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (93.59125ms)
✔ format skips a changed symlink instead of failing on it (3449.262041ms)
✔ format still fails a changed regular file prettier would rewrite (1135.793292ms)
✔ passes the limit args to the node --test stage (1292.89925ms)
✔ a changed workflow or prompt file runs the text ceiling test (120137.0555ms)
✔ a deleted tracked prompt file runs the text ceiling test (56.324625ms)
✔ a missing ceiling test file fails the named stage when a text path changed (43.915458ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (54.144875ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (46.53575ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (17.5045ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1159.355541ms)
✔ prose stage passes on a clean changed covered .md file (907.787ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (665.259667ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (788.947459ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (4146.451834ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1867.552417ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1583.707917ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (9.291167ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (943.243083ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (133.0325ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (641.255584ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (327.286ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (332.276041ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (285.801833ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (455.856541ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (395.214959ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (352.470208ms)
ℹ tests 28
ℹ suites 0
ℹ pass 28
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 137541.9885

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797378459217-53665-9d8c2ae4e8bd-BrxeHv/reports/bats-N7LXji tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..24
ok 1 stub: a response script keeps argv and exit status through the stable executable # in 23 ms
ok 2 stub: a missing response script fails instead of using the normal fixtures # in 24 ms
ok 3 stub: the response selector is cleared before running its body # in 22 ms
ok 4 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 32 ms
ok 5 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 36 ms
ok 6 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 28 ms
ok 7 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 23 ms
ok 8 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 31 ms
ok 9 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 21 ms
ok 10 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 50 ms
ok 11 stub: --paginate emits one document per page; --slurp collapses them into an array # in 81 ms
ok 12 refresh builds the register from the staged files, not HEAD or unstaged edits # in 566 ms
ok 13 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 355 ms
ok 14 refresh drops a file deleted in the index from the build # in 270 ms
ok 15 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 358 ms
ok 16 a run replaces the text between the markers and leaves the text outside them unchanged # in 164 ms
ok 17 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 111 ms
ok 18 an absent doc is built from the starter # in 83 ms
ok 19 a doc with one marker stops the run and is not written # in 82 ms
ok 20 a doc with the markers out of order stops the run and is not written # in 106 ms
ok 21 a hand-written doc without markers stops the run and is not written # in 90 ms
ok 22 a marker named inside a sentence is not taken for a marker line # in 91 ms
ok 23 the sweep prints the summary line the lane greps for # in 481 ms
ok 24 the lane's grep pattern rejects output without the summary line # in 16 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/before/index.test.ts .bkit/core/engine/checks/before/index.ts .bkit/core/engine/checks/before/repo.test.ts .bkit/core/engine/checks/before/repo.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.ts .bkit/core/engine/ledgers/status.test.ts .bkit/core/engine/ledgers/status.ts .bkit/core/engine/shared/settings.test.ts .bkit/core/engine/shared/settings.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/before/index.test.ts .bkit/core/engine/checks/before/index.ts .bkit/core/engine/checks/before/repo.test.ts .bkit/core/engine/checks/before/repo.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.ts .bkit/core/engine/ledgers/status.test.ts .bkit/core/engine/ledgers/status.ts .bkit/core/engine/render/__snapshots__/bkit-build.none.txt .bkit/core/engine/render/__snapshots__/bkit-debug.none.txt .bkit/core/engine/render/__snapshots__/bkit-design.none.txt .bkit/core/engine/render/__snapshots__/bkit-plan.none.txt .bkit/core/engine/render/__snapshots__/bkit-ship.none.txt .bkit/core/engine/shared/settings.test.ts .bkit/core/engine/shared/settings.ts .bkit/core/prompts/bkit-debug-abort-handover.md .bkit/core/workflows/bkit-build.md .bkit/core/workflows/bkit-debug.md .bkit/core/workflows/bkit-design.md .bkit/core/workflows/bkit-plan.md .bkit/core/workflows/bkit-ship.md .bkit/instructions.md .bkit/version .claude/agents/bkit-debug-abo … [bkit] line shortened, 925 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/prompts/bkit-debug-abort-handover.md --glob=.bkit/core/workflows/bkit-build.md --glob=.bkit/core/workflows/bkit-debug.md --glob=.bkit/core/workflows/bkit-design.md --glob=.bkit/core/workflows/bkit-plan.md --glob=.bkit/core/workflows/bkit-ship.md --glob=DETAILS.md --glob=docs/capabilities.md
✔ 0 errors, 0 warnings and 0 suggestions in 9 files.
passed: true
skipped: null
files: 9

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] 2 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 1845 of 4058 lines (153 KB of 339 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
