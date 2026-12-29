
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/context.md .agents/docs.md .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md .agents/plugins/bkit/agents/bkit-utility-update-dec … [bkit] line shortened, 38957 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (293 tests) 85097ms
   ✓ closed workflow runs do not supply a slop base to the full gate 918ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 761ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3456ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1341ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 937ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 340ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 339ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 348ms
     ✓ a log under the outbox is named main-checkout relative in the record 372ms
     ✓ a log small enough is copied whole: not clamped, raw null 304ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 867ms
     ✓ numbers runs within the workflow's active run and per step 827ms
     ✓ tests run --file records the tested snapshot on its test-run row 357ms
     ✓ a FAIL test-run row records each failing case as file and name 401ms
     ✓ a PASS test-run row records no failed tests 1165ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 522ms
     ✓ without --file no row is written and the output carries row null 303ms
     ✓ preserves the formal result when local evidence capture is unavailable 1626ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 689ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1557ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 638ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 469ms
     ✓ the nothing-to-run row records the tested snapshot 563ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 460ms
     ✓ an empty selection whose raw log cannot be written records no PASS 382ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1272ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1031ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1707ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1021ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 739ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 630ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 746ms
     ✓ a deleted file that no file mentions passes and the log says so 529ms
     ✓ a failed importer search runs the whole check 763ms
     ✓ --changed-since=feature-base starts at the feature's start commit 877ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 537ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 1125ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 469ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 443ms
     ✓ a failing required push gate leaves the failed marker 386ms
     ✓ uncommitted code blocks the receipt until it is committed 675ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 441ms
     ✓ only the required push gate records a receipt 566ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 610ms
   ✓ bkit tests red / green (55)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 378ms
     ✓ a file that fails to load is a red of kind red-not-loaded 449ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 423ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 630ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 349ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 312ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1164ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 718ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1105ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 841ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1374ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 592ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 500ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 682ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 469ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 628ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 309ms
       ✓ a resumed tests red skips a taken-over entry 561ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 677ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 933ms
     ✓ green: a passed-accepted test is already landed, not a gap 452ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 460ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 475ms
     ✓ green: --group audits only that group's tasks 355ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 574ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 702ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 693ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 719ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 723ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 449ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 709ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 499ms
     ✓ green: lists each gap kind, with the runner output 517ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 929ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 394ms
       ✓ green clears an exception-only task from a human commit 303ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 512ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 449ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 454ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 395ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1372ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 385ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 418ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 367ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 442ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 437ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1281ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 445ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 510ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 451ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 449ms
     ✓ within one run, a change after the red is touched even when it is committed 326ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 428ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 362ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 379ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 612ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (307 tests) 132537ms
   ✓ reviewer repair paths (11)
     ✓ accepts section suffixes and ignores commented completion sections 347ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 2969ms
     ✓ requires nonempty unfenced reviewer sections 383ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 467ms
     ✓ requires local evidence for the Build producer named by its clamp log 933ms
     ✓ finishes a CI round only with its own failed job count 403ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 376ms
     ✓ reports a failed commit with exit 8 without writing the row 420ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 372ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 326ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 509ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 535ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 537ms
   ✓ bkit steps finish (33)
     ✓ preserves challenge findings in the event when a later round overwrites the report 319ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 493ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 649ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 494ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 592ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 422ms
       ✓ keeps derived text out of comment bodies and commit descriptions 549ms
       ✓ rejects filesystem aliases across authored and derived roles 302ms
     ✓ a true | false header field is true when any agent sets it true 312ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 326ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 451ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 368ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 623ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 731ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 579ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 717ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1002ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 665ms
     ✓ --post needs --number; without --post there is no tracker key 482ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 625ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 344ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 852ms
     ✓ writeStepRow refuses when a recorded path changed 900ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 388ms
     ✓ writeStepRow appends its commit sha to the record 692ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 721ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 350ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 729ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 648ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 963ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 515ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1660ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 1074ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 705ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 384ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1002ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 441ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 415ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 513ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 461ms
     ✓ the tests step's finish passes its own group's and taken-over tests 832ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 357ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 393ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 411ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 460ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 489ms
     ✓ the refusal names the recorded baseline to restore 418ms
     ✓ refuses a later code step that changes a BLOCKED change again 683ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 714ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1406ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 645ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 652ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 627ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 570ms
     ✓ the same contradicted finish run again adds no second task or row 707ms
     ✓ exit 11 adds a takeover while the owning task is open 481ms
     ✓ a mixed refusal names both tests and words the problem for each kind 537ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 512ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 433ms
     ✓ preserves the baseline blob in a legacy additive change record 430ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 892ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 669ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 872ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 889ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 406ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 395ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 580ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 716ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 892ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 541ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 902ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 450ms
     ✓ does not count an artifact the run found committed when it started 506ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 563ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 904ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1276ms
     ✓ the gaps-remediate and holistic steps build the output too 1909ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 576ms
     ✓ an empty bkit:generate script counts as undeclared 675ms
     ✓ a step that is not a code step never runs bkit:generate 623ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1266ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1349ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1276ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 870ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1333ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1422ms
     ✓ --commit=none does not run bkit:generate 485ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 791ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1326ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 982ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 926ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1369ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2330ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 920ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1002ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 828ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1006ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 893ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1035ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 944ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1290ms
     ✓ refuses steps done for build-plan-tests in the build workflow 618ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 1692ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 2851ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 1209ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 685ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 1211ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 1032ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 2404ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 2121ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 2701ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1641ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 1213ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 1616ms
     ✓ steps finish reads bkit.autoCompactWindow from repo root when invoked from a subdirectory 576ms
   ✓ steps finish build-challenge shared findings (3)
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 493ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (226 tests) 68942ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 311ms
     ✓ decisions skip exits 1 when an item is not Accept 365ms
     ✓ decisions skip exits 1 when the loop question is not Decide 344ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 577ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 311ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 457ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 623ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 476ms
     ✓ recommends Decide when the last round changed no source 482ms
     ✓ recommends Try again when the last round made progress 584ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 460ms
     ✓ Try again is offered for every base verdict 814ms
   ✓ decision provenance on new pauses (6)
     ✓ strict new recommendation checks preserve both historical pause layouts 364ms
     ✓ headless apply and record carry the step 332ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 385ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner 401ms
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 321ms
     ✓ an owner answer settles a pause whose automatic Stop stays listed 482ms
     ✓ a live-session apply --by=headless on a pause whose loop already took an automatic Stop asks instead of stopping again 385ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 1510ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 954ms
   ✓ bkit decisions route (8)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 9389ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 4731ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 4189ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1855ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 2332ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1347ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 834ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 4503ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 1456ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (4)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 753ms
     ✓ decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round 739ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (7)
     ✓ decisions route grants build.challenge allowance, raises challenge limit, and routes to Step 11 on owner Try again for UNSETTLED 348ms
     ✓ decisions route routes to stop on UNSETTLED Stop and grants nothing headless 642ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 894ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 subStep 5 691ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 1514ms
     ✓ decisions route stays idempotent and keeps route challenge when retried on an UNSETTLED pause after allowance-granted 471ms
     ✓ decisions route stops UNSETTLED when the routed pause lacks owner approval even if another pause matches continuedByOwner 366ms
   ✓ From: plan Decision Pause routing and deferral (9)
     ✓ routes a settled From: plan pause to build-plan-current 325ms
     ✓ decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision 491ms
     ✓ decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause 645ms
     ✓ decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl 573ms
     ✓ decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop 418ms
     ✓ refuses to route a From: plan pause answered Reject or marked rejected 720ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 73317ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 508ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 493ms
     ✓ brand-new untracked ledger is staged and committed 470ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 440ms
     ✓ path containing a space is staged and committed 472ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 364ms
     ✓ staging failure: exit 4 and no commit is created, no false success 300ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 368ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 425ms
     ✓ --mode=stage stages the sweep but creates no commit 319ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 926ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 478ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 465ms
     ✓ scope=pr refuses to commit on dev (exit 12) with nothing committed 352ms
     ✓ scope=pr refuses to commit on a detached HEAD (exit 12) with nothing committed 381ms
     ✓ --root defaults to the working directory 322ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 574ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 459ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 733ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 910ms
     ✓ commits a deleted literal file and a filename beginning with two dots 1235ms
     ✓ commits a new dangling symlink as one file 789ms
     ✓ refuses removed directories and staged directory replacements without changing the index 604ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 1006ms
     ✓ refuses --path with --mode=stage or --stage-tracked-updates 360ms
     ✓ a path outside the checkout exits 6 with nothing committed 485ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 674ms
   ✓ commitOwnSet (1)
     ✓ refuses a gitignored path in the set instead of letting git fail opaquely 425ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 1087ms
     ✓ --path records its commit on the run's record, like every other commit mode 2082ms
     ✓ a recorded ledger commits only the rows the run appended 1977ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 2336ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 1852ms
     ✓ commitBookkeeping refuses when a recorded path changed 779ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 1085ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 1273ms
     ✓ under --mode=commit counts the squashed paths as something to commit 1228ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 851ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 533ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 412ms
   ✓ bkit ledgers union (union-ledgers) (6)
     ✓ merges rows append-only without duplicating existing ones 312ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 467ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 565ms
     ✓ a source file in the range: exit 7, path listed 398ms
     ✓ another FID's plan file in the range: exit 7 420ms
   ✓ bkit ledgers append (25)
     ✓ append keeps a given status next to a defaulted one 317ms
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 7972ms
   ✓ bkit ledgers triage (15)
     ✓ triage keeps an out-of-goal deferral exempt 329ms
     ✓ triage keeps an out-of-goal row exempt after a same-key update by another step 329ms
     ✓ triage does not count a pulled in Out of Scope row as a declaration 528ms
     ✓ triage writes an unjustified row with a minted ts 358ms
     ✓ triage ignores another feature's deferral rows 379ms
     ✓ triage writes nothing when the FID has no deferral row 316ms
     ✓ triage refuses a plan with no task blocks 359ms
     ✓ triage refuses a plan whose task blocks do not parse 326ms
     ✓ triage marks a scope-declared row whose only declaration is itself lazy 320ms
     ✓ triage backfills summary when adjudicating an older summaryless deferral row 536ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 1296ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 753ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 867ms
     ✓ lands a standalone corrected candidate and reports the spend 549ms
     ✓ the correction-events file has mode 0600 510ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 475ms
     ✓ issues the same operation for rows whose keys are reordered 622ms
   ✓ bkit ledgers append --operation (6)
     ✓ returns durable append receipt and permits a deliberate same-key update 357ms
     ✓ a replayed operation whose rows are gone is not reported as recorded 477ms
     ✓ keeps ledger operation intents and receipts out of committed book paths 1066ms
     ✓ refuses --issue-operation without an invocation or beside --operation, writing nothing 338ms
   ✓ parked run commits (3)
     ✓ round-trips the record's start, commits and pushed list for its workflow 461ms
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 425ms
     ✓ is invisible to the record listing and removes by fid 620ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 570ms
     ✓ commitBookkeeping refuses a climbing fid from any caller 347ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 1453ms
     ✓ real ledger append refuses supplied attribution without changing bytes 1326ms
     ✓ an agent revision of an owner decision key is refused before any write 837ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 542ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 333ms
       ✓ real appended decision revisions reach only their run summary after resume 2462ms
 ❯ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests | 1 failed) 100917ms
   ✓ Markdown CI references (5)
     ✓ preserves the identity of actions/runs/123 5ms
     ✓ preserves the identity of actions/runs/123/attempts/2 2ms
     ✓ preserves the identity of pull/456 2ms
     ✓ still rejects distinct run references in Markdown 3ms
     ✓ still rejects malformed IDs and attempts inside links 2ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1167ms
   ✓ preserves the requested event for selected-workflow verification 519ms
   ✓ requires selected other-workflow success at the exact pushed head 2000ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 953ms
     ✓ saves the failed job count without the capstone job 283ms
     ✓ a CI selection keeps the failed job names, capstone left out 583ms
     ✓ counts the capstone job when it is the only failed job 249ms
     ✓ saves no failed job count when no job failed 294ms
     ✓ counts fallback evidence jobs without the capstone job 259ms
     ✓ rejects ambiguous cross-repository and malformed attempt references 120ms
     ✓ filters branch and PR discovery by configured workflow and exact head 1295ms
     ✓ freezes explicit workflow run attempt and all failed job pages 383ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 2531ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 2212ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 351ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 220ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 262ms
     ✓ rejects a workflow result count smaller than its returned records 335ms
     ✓ validates normalized fallback evidence against the requested identity 454ms
   ✓ fixture gh stub (10)
     ✓ runs?head_sha=green-capstone returns the captured workflow_runs list 41ms
     ✓ runs/<id>/jobs returns the captured jobs list, --paginate is accepted 54ms
     ✓ runs?head_sha=<unknown> returns total_count 0 (no-run shape) 43ms
     ✓ BKIT_FAKE_GH_API_ERROR=1: every api call exits 1 with stderr 39ms
     ✓ rate_limit returns the requested fixture state 85ms
     ✓ non-api argv exits non-zero (loud on an unmocked boundary) 33ms
     ✓ BKIT_FAKE_RATELIMITED=1: the run list fails rate-limit-shaped, rate_limit still answers 131ms
     ✓ --paginate emits one document per page; --slurp collapses them into an array 134ms
     ✓ rejects a '../'-laden SHA (no path traversal out of the runs dir) 39ms
     ✓ pr view is keyed by --repo; without it the checkout fixture is read 168ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 2503ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 2254ms
     ✓ checks the named repository base and fails closed on missing evidence 1094ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 604ms
     ✓ rejects MCP green runs from another workflow at the same head 317ms
     ✓ rejects MCP capstone jobs belonging to another run 796ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 739ms
     ✓ accepts a green capstone at the head (exit 0) and says so 100ms
     ✓ rejects a failed run (12) 96ms
     ✓ rejects no run at the head (10) 48ms
     ✓ rejects runs that have not completed (11) 60ms
     ✓ rejects a green run at a superseded head (14), given --branch 87ms
     ✓ --fetch refreshes origin/<branch> before gating 777ms
     ✓ --fetch needs --branch (2) 2ms
     ✓ without --branch a superseded head is 10, not 14 (no invented attribution) 82ms
     ✓ rejects a run without the capstone job (13) 136ms
     ✓ rejects a cancelled run (15) 56ms
     ✓ rejects a green run whose capstone concluded 'cancelled' (12) 123ms
     ✓ rejects a green run whose capstone concluded 'skipped' (12) 105ms
     ✓ rejects a green run whose capstone concluded 'timed_out' (12) 126ms
     ✓ rejects a green run whose capstone concluded 'neutral' (12) 107ms
     ✓ rejects a green run whose capstone concluded 'action_required' (12) 100ms
     ✓ rejects a green run whose capstone concluded 'stale' (12) 106ms
     ✓ rejects a green run whose capstone concluded 'startup_failure' (12) 92ms
     ✓ exit 12 failed steps (10)
       ✓ a stale register alone is regenerable; the capstone is left out 88ms
       ✓ both floor steps failing is regenerable 92ms
       ✓ any failed step off the list makes the whole result unregenerable 94ms
       ✓ a job that concluded 'failure' with no failed step is {job}/ and unregenerable 93ms
       ✓ a job that concluded 'timed_out' with no failed step is {job}/ and unregenerable 95ms
       ✓ a job that concluded 'cancelled' with no failed step is {job}/ and unregenerable 92ms
       ✓ a timed-out step counts as failed 138ms
       ✓ bkit.testing.ciGenerated adds steps to the floor 232ms
       ✓ a step name alone does not match a {job}/{step} entry in another job 98ms
       ✓ refusals other than a failed run carry no failed steps 49ms
     ✓ --repo scopes --pr resolution (2)
       ✓ reads the head from the named repo, not the checkout's own PR 140ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ sees a skipped lane on page 2 of a paginated jobs list, and the capstone on page 1 99ms
     ✓ a newer in-flight re-dispatch does not mask a completed green at the head 105ms
     ✓ tells an API error (20) from no run (10) 191ms
     ✓ shapes a rate-limit refusal from rate_limit (20) 78ms
     ✓ stderr noise on a successful gh call does not corrupt the JSON read 89ms
     ✓ an unparseable jobs response is an API error (20), not a missing capstone (13) 98ms
     ✓ gh missing from PATH exits 80 (use the MCP fallback), not an API error 5ms
     ✓ BKIT_SHIP_GATE_OVERRIDE (4)
       ✓ pinned to the refused head turns the refusal into 0 and appends the audit row 99ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
       ✓ a malformed ciRequired falls back to none, never crashes 98ms
       ✓ a configured capstone that is a job in the run passes; one that is not is absent (13) 174ms
     ✓ missing --head is a usage error (2) 2ms
     ✓ an empty --head= is a usage error (2), not a gate refusal 18ms
     ✓ --event (5)
       ✓ --event push ignores a pull_request run: no push run is 10, not 11 50ms
       ✓ without --event the in-flight pull_request run reads as in progress (11) 53ms
       ✓ --event push selects the green push run beside an in-flight pull_request run 101ms
       ✓ --event push reds on a failed push run even when a newer pull_request run is green 90ms
       ✓ without --event the newer green pull_request run masks the failed push run 100ms
     ✓ --capstone-only (ship post-merge) (6)
       ✓ a failed run whose capstone passed passes: other jobs do not count 195ms
       ✓ a run still in progress whose capstone already passed passes 159ms
       ✓ a capstone still running is in progress (11) 110ms
       ✓ a failed capstone fails (12) even when every other job passed 113ms
       ✓ a cancelled capstone is 15; a completed run without the capstone is 13 333ms
       ✓ a required lane that was skipped does not refuse: the capstone alone decides 289ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 822ms
       ✓ a source change past the validated head refuses (17) and names the path 192ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 259ms
       ✓ --validated equal to --head is the plain head check 97ms
       ✓ --validated without --month / --fid is a usage error (2) 53ms
       ✓ a validated sha that is not an ancestor refuses (17) 120ms
   ✓ bkit runs mirror (18)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ no push run yet inside the absent window keeps waiting 1ms
     ✓ still in progress at --max-minutes -> 4 1ms
     ✓ two API errors are retried; the third in a row -> 20 1ms
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 149ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 188ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ the dispatch probe matches the capstone's lane namespace, case-insensitive, by name or context 2ms
     ✓ is bounded: ceil(budget / interval) attempts, no sleep after the last 2ms
     ✓ found stops polling; every poll erroring is err with allErrored 2ms
     ✓ a sleep that overruns its window is blocked: hand the poll to the agent 2ms
     ✓ PR completed = no open checks; run targets are head-anchored 1ms
     ✓ CLI: found exits 0; --once not found exits 81 (end the turn, call again) 258ms
     ✓ CLI: the run probe reads the configured CI workflow, and --dispatch-if-absent triggers it 134ms
     ✓ CLI: a failed gh workflow run exits 5 212ms
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1184ms
     ✓ CLI: usage errors exit 2 26ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 838ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 1386ms
     ✓ a failed re-trigger push names the cause in the log 1345ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 2033ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 3915ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 1342ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 1269ms
     ✓ gh-error: every poll errored 321ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 1486ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 1137ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 638ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1906ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ CLI: --poll-result=found is not a dispatch flag: a turn loop records what it saw with runs handoff 107ms
     ✓ CLI: --attempts=3 is not a dispatch flag: a turn loop records what it saw with runs handoff 104ms
     ✓ CLI: --all-errored is not a dispatch flag: a turn loop records what it saw with runs handoff 97ms
     ✓ CLI: --retriggered is not a dispatch flag: a turn loop records what it saw with runs handoff 153ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 1058ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1004ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 1151ms
     ✓ re-trigger on dev only uses the record of its own FID 430ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 777ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ flags [SKIP CI] inherited into the landed commit body 257ms
     ✓ passes a clean body, and a deliberate token in the SUBJECT (docs-only close) 311ms
     ✓ an empty or unreadable sha is an error, not a clean result 242ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --pr gates the PR's current head 307ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --snapshot without --repo leaves its run list unscoped 259ms
     ✓ --squash-of gates the PR's squash commit; --capstone-only --record writes ship-merge-ci 322ms
     ✓ a refused capstone records FAIL with its reason 253ms
     ✓ --capstone-only --record writes no ship-merge-ci row while CI still running: exit in-progress is not a verdict 336ms
     ✓ --capstone-only --record writes no ship-merge-ci row while no run yet: exit no-run-at-this-head is not a verdict 183ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1534ms
       ✓ a wait that runs out exits 11 and writes no ship-merge-ci row 330ms
       ✓ an unreadable squash commit is an API error (20) before any wait 73ms
       ✓ needs --squash-of 1ms
     ✓ an unreadable PR is an API error (20) with no head 66ms
     ✓ takes exactly one of --head, --pr, --squash-of 27ms
   ✓ bkit runs revalidate (7)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 592ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 759ms
     ✓ ref uppercases a Linear or Jira key 1ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 370ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 510ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 501ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 415ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 667ms
     ✓ debug: a failure test run is a failed run 558ms
     ✓ debug: a timed_out test run is a failed run 524ms
     ✓ debug: a startup_failure test run is a failed run 783ms
     ✓ debug: a test run still in progress or cancelled is not returned 366ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 935ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 630ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 997ms
     ✓ an unknown phase exits 3; gh needing auth exits 80 353ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 771ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 1314ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 1042ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 899ms
     ✓ --file and --step go together 704ms
   ❯ bkit runs handoff (10)
     × derives handoff decisions from persisted poll observations and target identity 318ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 1192ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 1062ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 1292ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 1092ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 1191ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 639ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 735ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
   ✓ best effort comment friction (4)
     ✓ records redacted exhausted comment friction with authorized fields 589ms
     ✓ continues after friction and diagnostic writes fail without recursion 557ms
     ✓ distinguishes fallback attempts from known delivery and lost reports 315ms
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 1753ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ progressBinding ignores non-sha256 run.progress values containing newlines or mentions and falls back to the deterministic hash 638ms
     ✓ invalidates missing corrupt and unsupported progress cache 753ms
     ✓ uses legacy receipts and contains receipt failures 474ms
     ✓ skips issue-less runs and tracker none 313ms
     ✓ records an engine-action row and skips the same key + body on a re-run 502ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 887ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1571ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 668ms
     ✓ challenge gate without --base sizes only the branch's own lines 759ms
   ✓ bkit challenge merge — shared findings integration (17)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (125 tests) 14769ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 442ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1325ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 387ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (334 tests) 405879ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 421ms
     ✓ refuses a code conflict and aborts the rebase on the spot 496ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 674ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 671ms
     ✓ produces byte-identical output to merge=union 1065ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 598ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 779ms
     ✓ refuses a lockfile whose regenerate command fails 514ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 829ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 729ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 438ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 569ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 673ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 844ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 482ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 453ms
       ✓ runs (0) with the landed path count once dev moved 817ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 437ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 610ms
         ✓ compares with origin/dev when local dev is behind it 926ms
         ✓ names the ref it skipped on when local dev and origin/dev match 508ms
         ✓ errors (2) when --against is given as well 497ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1283ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1911ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2278ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 619ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 826ms
     ✓ --mode=abort pushes when the branch has no open PR 793ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 582ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 545ms
     ✓ --open-pr carries the MCP answer and skips gh 784ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1180ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1401ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2828ms
     ✓ skip-ci HEAD on the replay is refused 983ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2216ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 850ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1370ms
     ✓ a fetch that fails exits 10 620ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 717ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 996ms
     ✓ scan-diff attributes deletion to its old test ins… 691ms
     ✓ scan-diff consumes each moved assertion once and … 767ms
     ✓ scan-diff does not match identical assertions fro… 811ms
     ✓ scan-diff does not match the same leaf test name … 940ms
     ✓ scan-diff does not match a same-named test with d… 889ms
     ✓ scan-diff does not match a same-named test with c… 865ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 955ms
     ✓ --paths with no match exits 1 1090ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 939ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1416ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1699ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1260ms
     ✓ scan-diff ignores a removed comment in a test file 1143ms
     ✓ scan-diff ignores an assertion moved within the file 1280ms
     ✓ scan-diff still reports a removed assertion 1081ms
     ✓ scan-diff reports an assertion re-added only outside the test file 977ms
     ✓ scan-diff finds an added pytest mark skip 914ms
     ✓ scan-diff finds an added unittest skip 607ms
     ✓ scan-diff finds an added bare skip call 646ms
     ✓ scan-diff ignores a quoted skip in a documentation file 622ms
     ✓ scan-diff ignores a marker literal in a non-test source file 621ms
     ✓ scan-diff ignores an assertion whose expectation changed 609ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 566ms
     ✓ scan-diff reports a deleted test file 646ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 714ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 6679ms
     ✓ publishes local code with a CI running head before bookkeeping 4660ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 8343ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 5801ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 4444ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 6227ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 3327ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 4300ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3841ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1889ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1878ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1254ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1266ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 591ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1942ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2745ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 2107ms
     ✓ --merge-docs skips an empty bkit:generate script 2048ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1779ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1331ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2183ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1468ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1912ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2786ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1072ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 551ms
     ✓ exits 10 when the fetch fails 496ms
     ✓ refuses --merge-docs with --head, and an unknown --head 546ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1393ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1213ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1211ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1827ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1307ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1314ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1145ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1558ms
     ✓ a failed install stops ship (16) 1172ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1251ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1074ms
     ✓ exits 10 when the fetch fails 1013ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 736ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 3834ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2692ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2301ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1265ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3756ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 531ms
     ✓ reports undeclared and runs nothing with an empty script 655ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 782ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 863ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 583ms
> [bkit] TRUNCATED HERE — 64 lines omitted. Dropped content was NOT read.
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 376ms
     ✓ fails with a fetch error when there is no origin to rebase onto 565ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 515ms
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 1823ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 365ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 305ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 546ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 794ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1066ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 467ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1775ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 555ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 425ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1880ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 390ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 578ms
     ✓ writes no row when status.jsonl does not exist 372ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 322ms
     ✓ aborts a rebase only when one is in progress 709ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 594ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 639ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 913ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 1096ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 829ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 929ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 668ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1746ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 600ms
     ✓ --max-exceeded says a handover is due without any sentinel 576ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 434ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 386ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 421ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 310ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 354ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 314ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 434ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 392ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 305ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 420ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 305ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1791ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1732ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 852ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 882ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 681ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 721ms
     ✓ skips an error file in the log folder that is a directory 819ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 764ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 698ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 703ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 319ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 304ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 309ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 315ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 756ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 309ms
     ✓ bkit workflows fail treats an empty --next-step as absent 498ms
     ✓ a debug run in SOAK mode always needs a handover 710ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1450ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1177ms
     ✓ workflows fail derives every closed-list cause and validates --cause 6037ms
   ✓ bkit workflows close (37)
     ✓ context peaks (9)
       ✓ records each agent type's peak from the closing Claude Code session 982ms
       ✓ counts subagents of an earlier chat the run's session rows name 1107ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 2307ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 854ms
       ✓ records no context block, and still closes, outside a Claude Code session 896ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1169ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 777ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 786ms
     ✓ records ending held and publish false on the workflow-done row 765ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 566ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 660ms
     ✓ an unwritable stats path is logged and never fails the close 687ms
     ✓ appends the completeness row before the workflow-done row 728ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 672ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 815ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1192ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 739ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 709ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1552ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 674ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 802ms
     ✓ --number without --outbox is a usage error 714ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 1088ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 362ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 303ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2142ms
     ✓ --flush with nothing to record commits and pushes nothing 1179ms
     ✓ --flush carries the named worktree's logs into the dev commit 2065ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2752ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3302ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3792ms
     ✓ closePr titles the PR by the record it carries 4368ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 19187ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 4562ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 7119ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 4681ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3625ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3052ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2647ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3414ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 6497ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 18030ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2978ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3019ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2145ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1205ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 5537ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2732ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 4897ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2585ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1938ms
     ✓ a close that landed releases the lock 2472ms
     ✓ removes the worktree before it releases the lock 2488ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 391ms
     ✓ names the branch, not the remote-tracking ref, in each URL 321ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 940ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 508ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 419ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 347ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1426ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 420ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2459ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2709ms
       ✓ a run closed by workflow-failed keeps no parked copy 2069ms
       ✓ a run closed by workflow-done keeps no parked copy 1856ms
       ✓ a FAILED run gets no row 2026ms
       ✓ a DONE run gets no row 2030ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1729ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 442ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1188ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 657ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1118ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 502ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1295ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 387ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 495ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 530ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 691ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 744ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (21 tests) 6686ms
   ✓ bkit review unit (21)
> [bkit] TRUNCATED HERE — 977 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 452 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (22 tests) 1801ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 420ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 577ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower applies the merge rule to a rebase that carries a raise above ours' ceiling
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 50670ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 695ms
     ✓ names each net-new and worsened finding in the log and the JSON 453ms
     ✓ fails on a net score rise with no net count change 435ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 460ms
     ✓ treats a net score at or below 0.001 as float noise 414ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 355ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 370ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 318ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 333ms
     ✓ exits 4 on a dropped net field instead of silently passing 340ms
     ✓ exits 4 on no summary instead of silently passing 352ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4309ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1144ms
     ✓ a genuinely new finding fails the gate 802ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 813ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 898ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 315ms
     ✓ exits 1 naming the files outside, whatever the commit message says 338ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 672ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 552ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 566ms
> [bkit] TRUNCATED HERE — 51 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 474ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1345ms
     ✓ runGit names ENOBUFS when output passes the limit 852ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 923ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 467ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1024ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (19 tests) 28739ms
   ✓ diagnostic case matching (1)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 5806ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 3119ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1127ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1522ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 955ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2448ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1322ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1615ms
> [bkit] TRUNCATED HERE — 158 lines omitted. Dropped content was NOT read.

 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 132ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 119 lines omitted. Dropped content was NOT read.
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 393ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 601ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 434ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 581ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 415ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 618ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 2034ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 518ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1386ms
     ✓ a refused dev push is logged, never fails the close 1732ms
     ✓ an unreachable remote is logged, never fails the close 635ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (28 tests) 4797ms
   ✓ publication ownership lock (4)
     ✓ reclaims only a proven dead matching process identity 315ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ reclaims a finished (DONE or FAILED) run's old lock 304ms
   ✓ bkit locks release (7)
     ✓ locks release from a linked worktree removes the FID record under that worktree's git dir 442ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1566ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1602ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1228ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1540ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1684ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1431ms
     ✓ runs the full gate for replayed debug code 1497ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1723ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1184ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1206ms
     ✓ a push that fails without a server answer is returned once, never retried 1048ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1453ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1030ms
     ✓ lands from a clone whose fetch refspec omits dev 1360ms
     ✓ build throwing stops the landing and removes the throwaway checkout 361ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 979ms
     ✓ counts files committed since --base 671ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1025ms
     ✓ runs nothing and exits 0 when no file changed 434ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 477ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ counts commits behind origin/dev and the divergence age 391ms
     ✓ origin/dev unknown -> behindDev null, never a false '0 behind' (fix) 447ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 844ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ from a worktree, still names the main checkout and its outbox 396ms
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (12 tests) 23ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 15ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 230ms
[feat/test 52bdc6b] gate
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 1095ms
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
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 564ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 467ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (18 tests) 305ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (60 tests) 294ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 220ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-w8RBk4/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 158ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 6637ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 511ms
     ✓ follows summary cursors even when the first page is shorter than the limit 479ms
     ✓ reports excluded intervals as unread even when pagination finishes 311ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 329ms
     ✓ reports an unread remainder at the page cap 316ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 355ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 346ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 347ms
     ✓ follows summary cursors even when the first page is shorter than the limit 401ms
     ✓ reports excluded intervals as unread even when pagination finishes 351ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 403ms
     ✓ reports an unread remainder at the page cap 333ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 28ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 93ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 92ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 317ms
(node:641) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:641) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:641) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:641) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:641) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:641) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:641) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:641) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:641) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:641) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:641) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:641) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:641) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:641) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:641) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:641) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:641) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/ci-scripts.test.ts (30 tests) 26384ms
   ✓ unit slots and workers stay within the supplied budget 362ms
   ✓ CI without a lock uses the documented fallback and honours an override 439ms
   ✓ shipped copy-and-own test files (6)
     ✓ ci/bkit-check-capstone.test.mjs passes when run on its own 323ms
     ✓ ci/bkit-test-awake.test.mjs passes when run on its own 19357ms
     ✓ ci/lanes/bkit-resolve-push-base.test.mjs passes when run on its own 3043ms
   ✓ bkit-check-capstone (10)
     ✓ passes its own copy-and-own test file (bkit's own copy) 449ms
   ✓ template verbose marker step (manual run) (4)
     ✓ verbose marker step writes VERBOSE_CI, TURBO_LOG_LEVEL and DEBUG to GITHUB_ENV for a [verbose ci] head commit 412ms
     ✓ verbose marker step writes nothing to GITHUB_ENV for a head commit without the marker 382ms
     ✓ verbose marker step writes the TURBO_LOG_LEVEL value the job-level env sets on a marked push 369ms
     ✓ verbose marker step fixture commits under a global git config that signs commits 446ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 80ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 91ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 38ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 95ms
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (31 tests) 34786ms
   ✓ verified incremental push gates (31)
     ✓ keeps the later failure when two full gates overlap on the same commit 2057ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2362ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 319ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 370ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 344ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 343ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2345ms
     ✓ does not fall back through a malformed later success receipt 1274ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 689ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 745ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 921ms
     ✓ a gate that has not finished leaves no failed receipt 860ms
     ✓ the restore step leaves another worktree's .failed file alone 744ms
     ✓ a pending attempt whose process is gone is not treated as running 2178ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1509ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 1059ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 1372ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 1942ms
     ✓ requires proof even when the pushed increment changes no files 746ms
     ✓ ignores malformed receipts 731ms
     ✓ does not record a tracked tree 349ms
     ✓ does not record a untracked tree 336ms
     ✓ does not record a mutated tree 566ms
     ✓ does not record a committed tree 599ms
     ✓ records no proof for a failed gate or lighter gate 835ms
     ✓ requires integration proof when integration is declared 1560ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2920ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 1540ms
     ✓ invalidates proof when the gate definition changes 1275ms
     ✓ keeps whole-branch docs-only classification and rejects mixed argument modes 719ms
     ✓ passes opts.env only to the gate child process without mutating process.env 1171ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 28ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (16 tests) 50ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 74ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 44ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (30 tests) 2548ms
   ✓ tipsBase (4)
     ✓ returns the worktree's top level when the main repo is bare, never the bare repo's parent 357ms
   ✓ tipsText pending plan reviews (2)
     ✓ tipsText prints pending plan review count outside setup-tip cap alongside disk-prune notes and omits it at zero 388ms
     ✓ tipsText merges worktree and main-checkout pending plan reviews and tolerates malformed status.jsonl and null tipsBase 1046ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (3 tests) 12ms
 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 832ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (19 tests) 330ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 92ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 49ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 61ms
 ✓ .bkit/core/engine/commands/workflow/runtime.test.ts (52 tests) 6061ms
   ✓ bkit runtime detect — the table (19)
     ✓ local (no primitives) -> LOCAL, worktrees and dev pushes 361ms
     ✓ the marker is read from the main checkout even when run inside a linked worktree 377ms
     ✓ runtime detect reports the registered linked worktree holding feat/{fid} when outside .worktrees 453ms
     ✓ resolveFeatureWorktree ignores a prunable or replaced linked worktree belonging to another repository 391ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 3213ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 1253ms
     ✓ validates adapted legacy and fallback context through the same receipt path 496ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 71ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 71ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 39ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 67ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797589424413.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797589424416.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797589424417.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1797589424425.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 25ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 35ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 27ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 29ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Z159JS/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-i5FxS6/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-i5FxS6/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-i5FxS6/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-i5FxS6/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-i5FxS6/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-i5FxS6/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-i5FxS6/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-i5FxS6/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-i5FxS6/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-i5FxS6/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fHxKRy/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fHxKRy/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fHxKRy/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fHxKRy/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fHxKRy/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fHxKRy/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fHxKRy/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fHxKRy/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fHxKRy/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fHxKRy/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-fHxKRy/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cxA000/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cxA000/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cxA000/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cxA000/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cxA000/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cxA000/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cxA000/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cxA000/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cxA000/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cxA000/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cxA000/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZdVSLI/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZdVSLI/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZdVSLI/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZdVSLI/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZdVSLI/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZdVSLI/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZdVSLI/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZdVSLI/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZdVSLI/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZdVSLI/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-WgZng1/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-WgZng1/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-WgZng1/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-WgZng1/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-WgZng1/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-WgZng1/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-WgZng1/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-WgZng1/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-WgZng1/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-WgZng1/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-WgZng1/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-WgZng1/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-WgZng1/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-WgZng1/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-WgZng1/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-WgZng1/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-WgZng1/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-WgZng1/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-WgZng1/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-WgZng1/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 646ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 36ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 24ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 1239ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 1655ms
   ✓ bkit setup protect-main — apply (5)
     ✓ PUTs the policy requiring the default capstone check 330ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 32ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 18ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 71ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 22ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 174ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 26ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 21ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 15ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 10ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 11ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 237ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 34ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 438ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 358ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 11021ms
   ✓ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 639ms
     ✓ commits only a literal filename containing pathspec characters 2492ms
     ✓ all-months bookkeeping requires an explicit caller allowance 524ms
     ✓ subdirectory root checks HEAD ancestors relative to root 2240ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 411ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 4712ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 164ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 12ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 26ms
(node:65780) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:65780) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:65780) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:65780) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 68ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 2478ms
   ✓ repoConfigFile (3)
     ✓ answers for the cwd, not an inherited GIT_DIR 412ms
   ✓ guardRepoConfig (6)
     ✓ fails the test whose temp-repo `git init` re-initialised the checkout, and puts core.bare back 324ms
     ✓ fails a fixture identity written through a leaked GIT_DIR, and removes it 377ms
     ✓ fails a write from a test whose cwd is the checkout itself, and restores the old identity 355ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 141ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 368ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 10ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 3273ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 3263ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 32ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 1263ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 431ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 498ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 4569ms
   ✓ stepBase (7)
     ✓ returns the commit that holds the last step-done row 725ms
     ✓ with a step name returns the commit of the row before that step's latest row 689ms
     ✓ falls back to the run start commit, and null with no run 739ms
     ✓ returns the parentSha of an uncommitted row even after a later commit sweeps it in 440ms
     ✓ with no file on a feat/{FID} branch, picks that FID's run when another run is in progress 734ms
     ✓ skips a build-takeover row written inside the step it measures 594ms
     ✓ with no file on a branch that is not feat/{FID}, picks the run this branch started when another run is in progress 644ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 7ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 15ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 90ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 12ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 25ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 20ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 18ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (4 tests) 15ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 47ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 918ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 32ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 6ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 78ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 16ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1426ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 305ms
     ✓ limits execSync and execFileSync the same way 608ms
     ✓ stops a child that ignores SIGTERM at the remaining time 302ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 99ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 7ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 27ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 1414ms
   ✓ featureBase and defaultRange (3)
     ✓ name the origin/dev meeting point when local dev has not moved 335ms
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 650ms
     ✓ featureBase falls back to the origin/dev meeting point when local dev already contains HEAD 426ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 11ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 6ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 7ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 10ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 22483ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 15718ms
     ✓ every fence parses under zsh -n 6696ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/runs.test.ts > bkit runs handoff > derives handoff decisions from persisted poll observations and target identity
Error: ENOENT, No such file or directory '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-handoff-uHNlin/.git/objects'
 ❯ .bkit/core/engine/commands/workflow/runs.test.ts:151:8
    149|     }
    150|     const copy = tmp(prefix);
    151|     fs.cpSync(template.root, copy, { recursive: true });
       |        ^
    152|     const checkouts = [copy, ...fs.readdirSync(copy).map((name) => pat…
    153|     const from = template.root;
 ❯ handoffRepo .bkit/core/engine/commands/workflow/runs.test.ts:4095:27
 ❯ .bkit/core/engine/commands/workflow/runs.test.ts:4136:25

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 202 passed (203)
      Tests  1 failed | 10330 passed | 3 skipped (10334)
   Start at  20:14:55
   Duration  554.00s (tests 98%, import 1%, transform 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797588894294-64449-00ccd477386e-RTeIqY/reports/vitest-64800.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797588894294-64449-00ccd477386e-RTeIqY/reports/node-64797.xml .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-test-awake.test.mjs scripts/gate/bkit-gate-changed.test.mjs scripts/harvest/bkit-harvest.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
  ok   collects every event-keyed site with its job and step
  ok   collects the workflow-level concurrency block and steps whose first key is not name/uses
  ok   an unregistered site is reported missing
  ok   a registry row that no longer exists is stale
  ok   a row with an unknown decision or no reason is flagged
  ok   a registered, live, reasoned site is clean

6 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs (225.998ms)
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (322.201083ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (676.651ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (554.716125ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (450.582ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (1099.137458ms)
    ✔ direct cancellation waits for SIGTERM cleanup (479.405375ms)
    ✔ shell cancellation waits for SIGTERM cleanup (528.175791ms)
    ✔ direct cancellation waits for SIGINT cleanup (502.854667ms)
    ✔ shell cancellation waits for SIGINT cleanup (467.315083ms)
    ✔ direct cancellation waits for SIGHUP cleanup (501.458667ms)
    ✔ shell cancellation waits for SIGHUP cleanup (470.082416ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (581.683458ms)
    ✔ direct cancellation preserves a nested machine-lock owner (1370.005875ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1236.093708ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1127.172708ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (168.1805ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (901.154292ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (157.354208ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (276.681833ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (150.652417ms)
  ✔ live-process (11701.687875ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (4405.300042ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (10057.487375ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (952.594084ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (1110.589708ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3794.027292ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (763.844917ms)
    ✔ preserves arguments, output and nonzero exit status (183.829958ms)
    ✔ runs an entire shell chain and retains its failure (88.508958ms)
    ✔ reports a missing command as 127 (92.566708ms)
    ✔ requires a command (100.182292ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1337.816375ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (435.232792ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (206.992959ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1549.155958ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1303.8195ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (79.541375ms)
    ✔ --hold-s and --grace-s need whole numbers (268.274ms)
    ✔ holds a real macOS assertion only while the command runs (235.917875ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3130.554541ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4619.636208ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3931.515833ms)
  ✔ worker-pool (20433.779542ms)
  ✔ ships a command-scoped sleep prevention wrapper (115.669541ms)
✔ bkit-test-awake (20439.39325ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (346.739417ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (646.143791ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (543.435ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (434.864084ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (1172.322583ms)
    ✔ direct cancellation waits for SIGTERM cleanup (364.302791ms)
    ✔ shell cancellation waits for SIGTERM cleanup (465.444583ms)
    ✔ direct cancellation waits for SIGINT cleanup (553.683208ms)
    ✔ shell cancellation waits for SIGINT cleanup (503.149208ms)
    ✔ direct cancellation waits for SIGHUP cleanup (414.097541ms)
    ✔ shell cancellation waits for SIGHUP cleanup (506.824416ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (625.587834ms)
    ✔ direct cancellation preserves a nested machine-lock owner (1392.976042ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1213.034916ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1142.530083ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (170.692583ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (936.121375ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (148.807667ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (302.649916ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (136.425917ms)
  ✔ live-process (11722.28025ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (4458.121ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (10035.057583ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (720.711375ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (1239.490083ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3808.024333ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (752.226709ms)
    ✔ preserves arguments, output and nonzero exit status (141.264291ms)
    ✔ runs an entire shell chain and retains its failure (96.632ms)
    ✔ reports a missing command as 127 (101.252208ms)
    ✔ requires a command (124.313083ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1306.710459ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (451.5505ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (229.227875ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1503.935584ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1312.210416ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (66.7905ms)
    ✔ --hold-s and --grace-s need whole numbers (278.803333ms)
    ✔ holds a real macOS assertion only while the command runs (276.24175ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3194.3685ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4625.344833ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3995.489042ms)
  ✔ worker-pool (20569.905458ms)
  ✔ ships a command-scoped sleep prevention wrapper (196.08625ms)
✔ bkit-test-awake (20591.965166ms)
✔ format skips a changed symlink instead of failing on it (3338.581917ms)
✔ format still fails a changed regular file prettier would rewrite (3505.167458ms)
✔ passes the limit args to the node --test stage (1929.987584ms)
✔ a changed workflow or prompt file runs the text ceiling test (177928.788292ms)
✔ a deleted tracked prompt file runs the text ceiling test (52.116041ms)
✔ a missing ceiling test file fails the named stage when a text path changed (39.542417ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (52.459042ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (42.7245ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (17.446208ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1001.592041ms)
✔ prose stage passes on a clean changed covered .md file (728.742959ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (578.4485ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (929.930416ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (3151.569667ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1288.015958ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1128.032041ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (5.821209ms)
bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (0.847584ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (1.470333ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (0.894833ms)
  ✔ modelFamily gives one name per model across hosts (0.364333ms)
  ✔ versionAt is null before the first recorded version (0.175791ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (81.333083ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (337.448708ms)
  ✔ a second scan appends nothing when the chats are unchanged (1.281125ms)
  ✔ a stored chat row without the split across runs is read again (8.494667ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (7.221375ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (8.541375ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (16.832666ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (12.898875ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (5.084417ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (5.479167ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.305375ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (39.608125ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (39.339917ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (23.080083ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (7.977958ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.467917ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.550084ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.87825ms)
  ✔ splitRuns keeps a close step written after the end row in its run (6.6695ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.349875ms)
  ✔ derives held from a workflow-done row ending held (0.10175ms)
  ✔ keeps a normal done run as done (0.094583ms)
  ✔ counts held runs in the workflow report (4.772291ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (35.195625ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (220.033084ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (3.602708ms)
  ✔ the plan shape report reads a group plan (2.10775ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.445083ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (150.619167ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (1.131958ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (1945.146083ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.166459ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (1.967083ms)
  ✔ plan marker and fence regexes are the TS parser's (0.56375ms)
  ✔ buildFacts keys verify rounds by group (0.67525ms)
  ✔ buildFacts still reads an old subPlan run (0.611708ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (3.158666ms)
  ✔ planShape reads groups (1.655875ms)
  ✔ planShape still reads an old sub-plan run (9.660833ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (3.29625ms)
  ✔ validateTotals accepts every row the scans wrote (1.147291ms)
  ✔ validateTotals refuses each kind of mismatched total (22.898792ms)
  ✔ the writer skips a row that fails validateTotals and says why (6.832334ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (0.806334ms)
  ✔ a schema-2 chat row reads with context names (0.164833ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.720625ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.198625ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.171791ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.145875ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.363167ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (3.506208ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.639333ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (1.036541ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.371ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.873708ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.31575ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.220459ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.63825ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.085208ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.30775ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.350042ms)
  ✔ run usage splits one chat by turn time (2.438542ms)
  ✔ agent instance records context at turn 10 (0.492ms)
  ✔ plan reads count full and partial (15.706667ms)
  ✔ run row records owner waits and stops (10.623959ms)
  ✔ MARK_ROWS is the engine's (1.434083ms)
  ✔ report shows per-run tokens and owner waits (7.722833ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (83.638791ms)
  ✔ writableRows skips a chat or run row missing a summary (2.501333ms)
  ✔ counts post-compaction .agents/rules.md re-reads beside compactions (1.90525ms)
  ✔ ignores non-read shell commands mentioning .agents/rules.md after compaction (3.673375ms)
  ✔ tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave (86.236833ms)
  ✔ the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them (313.23725ms)
  ✔ harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes (372.517625ms)
  ✔ the five-host fixture's Cursor and Antigravity reports change from the snapshot only by the subagent fold (529.613958ms)
  ✔ the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent (111.715917ms)
  ✔ shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module (2.8145ms)
  ✔ latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs (0.587ms)
  ✔ renderReport outcomeBySha keys failed outcomes by normalized repo, workflow and time.start (2.011125ms)
  ✔ runRows isolates Object.prototype from __proto__ and constructor step names (1.680333ms)
  ✔ runCheck and renderReport keep failed outcome rows with time null separate from done runs sharing parentSha (1.838459ms)
✔ bkit-harvest (5171.628792ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (2991.996333ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (355.27925ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (1441.644542ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (805.292917ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (592.525833ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (435.747ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (692.029458ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (468.761584ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (504.609917ms)
ℹ tests 198
ℹ suites 6
ℹ pass 198
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 196365.750083

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797588894294-64449-00ccd477386e-RTeIqY/reports/bats-Yo8OfU tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..48
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 398 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 236 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 172 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 145 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 145 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 149 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 107 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 160 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 168 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 143 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 150 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 147 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 164 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 163 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 813 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 417 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 206 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 173 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 163 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 266 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 332 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 313 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 422 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 616 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 45 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 43 ms
ok 27 stub: the response selector is cleared before running its body # in 44 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 58 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 61 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 49 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 42 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 65 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 34 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 89 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 131 ms
ok 36 refresh builds the register from the staged files, not HEAD or unstaged edits # in 800 ms
ok 37 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 579 ms
ok 38 refresh drops a file deleted in the index from the build # in 500 ms
ok 39 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 819 ms
ok 40 a run replaces the text between the markers and leaves the text outside them unchanged # in 309 ms
ok 41 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 184 ms
ok 42 an absent doc is built from the starter # in 139 ms
ok 43 a doc with one marker stops the run and is not written # in 137 ms
ok 44 a doc with the markers out of order stops the run and is not written # in 149 ms
ok 45 a hand-written doc without markers stops the run and is not written # in 168 ms
ok 46 a marker named inside a sentence is not taken for a marker line # in 155 ms
ok 47 the sweep prints the summary line the lane greps for # in 667 ms
ok 48 the lane's grep pattern rejects output without the summary line # in 24 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/hooks/claude-hook-commands.integration.test.ts .bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/agent-wording.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts .bkit/core/engine/audits/repo/rules-sync.test.ts .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts .bkit/core/engine/audits/repo/vitest-corepack-cache.integration.test.ts .bkit/core/engine/audits/repo/vitest-test-lock.integration.test.ts .bkit/core/engine/audits/repo/vitest-test-lock.test.ts .bkit/core/engine/audits/templates/ci-scripts.test.ts .bkit/core/engine/audits/templates/compaction-parity.test.ts .bkit/core/engine/audits/templates/context-templates.test.ts .bkit/core/engine/audits/templates/disk-prune-worktrees.integration.test.ts .bkit/core/engine/audits/templates/disk-prune.test.ts .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts .bkit/core/engine/audits/templat … [bkit] line shortened, 11101 bytes dropped

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/context.md .agents/docs.md .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md .agents/plugins/bkit/agents/bkit-utility-update-decisions.md .agents/plugins/bkit/agents … [bkit] line shortened, 38918 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.agents/context.md --glob=.agents/docs.md --glob=.agents/rules.md --glob=.agents/skills.md --glob=.bkit/core/.agents/context.md --glob=.bkit/core/.agents/docs.md --glob=.bkit/core/.agents/rules.md --glob=.bkit/core/.bkit/README.md --glob=.bkit/core/.bkit/authoring.md --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/cloud.md --glob=.bkit/core/.bkit/comparison.md --glob=.bkit/core/.bkit/install.md --glob=.bkit/core/.bkit/jsonl.md --glob=.bkit/core/.bkit/pipeline.md --glob=.bkit/core/.bkit/prompts.md --glob=.bkit/core/.bkit/providers.md --glob=.bkit/core/.bkit/templates.md --glob=.bkit/core/.bkit/trackers.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/docs/templates/bkit-audit-accessibility.md --glob=.bkit/core/docs/templates/bkit-audit-adoption.md --glob=.bkit/core/docs/templates/bkit-audit-agents.md --glob=.bkit/core/docs/templates/bkit-audit-aio-seo.md --glob=.bkit/core/docs/templates/bkit-audit-analytics.md --glob=.bkit/core/docs/templates/bkit-audit-annotations.md --glob=.bkit/core/docs/templates/bkit-audit-app-performance.md --glob=.bkit/core/docs/templates/bkit-audit-app-store.md --glob=.bkit/core/docs/templates/bkit-audit-architecture.md --glob=.bkit/core/docs/templates/bkit-audit-ci-performance.md --glob=.bkit/core/docs/templates/bkit-audit-config.md --glob=.bkit/core/docs/templates/bkit-audit-cost.md --glob=.bkit/core/docs/templates/bkit-audit-coverage.md --glob=.bkit/core/docs/templates/bkit-audit-database.md --glob=.bkit/core/docs/templates/bkit-audit-dead-code.md --glob=.bkit/core/docs/templates/bkit-audit-deferrals.md --glob=.bkit/core/docs/templates/bkit-audit-dependencies.md --glob=.bkit/core/docs/templates/bkit-audit-documentation.md --glob=.bkit/core/docs/templates/bkit-audit-duplication.md --glob=.bkit/core/docs/templates/bkit-audit-failures.md --glob=.bkit/core/docs/templates/bkit-audit-flakes.md --glob=.bkit/core/docs/templates/bkit-audit-gates.md --glob=.bkit/core/docs/templates/bkit … [bkit] line shortened, 3945 bytes dropped

 .agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/prompts/bkit-design-generate.md
 42:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 3 warnings and 0 suggestions in 129 files.
passed: true
skipped: null
files: 129

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> tsc -p tsconfig.test.json


[bkit:gate:changed] failed: unit
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] 4 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 2149 of 4927 lines (186 KB of 501 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
