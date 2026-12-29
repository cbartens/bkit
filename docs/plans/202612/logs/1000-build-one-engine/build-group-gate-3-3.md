
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit-serena/mcp_config.json .agents/plugins/bkit-serena/plugin.json .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/hooks/bkit-gateguard.cjs .agents/plugins/bkit/hooks/bkit-guardrails.cjs .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/rules.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/hook-development/SKILL.md .agents/skills/hook-development/examples/load-context.sh .agents/skills/hook-development/examples/validate-bash.sh .agents/skills/hook-development/examples/validate-write.sh .agents/skills/hook-development/references/advanced.md .agents/skills/hook-development/references/migration.md .agents/skills/hook-development/references/patterns.md .agents/skills/hook-development/scripts/README.md .agents/skills/hook-development/scripts/hook-linter.sh .agents/skills/hook-development/scripts/test-hook.sh .agents/skills/hook-development/scripts/validate-hook-schema.sh .bkit/README.md .bkit/authoring.md .bkit/cli.md .bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs .bkit/core/.agents/rules.md .bkit/core/.bkit/README.md .bkit/core/.bkit/authoring.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/install.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/trackers.md .bkit/co … [bkit] line shortened, 12368 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (316 tests) 94113ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 553ms
     ✓ preserves comment examples, completed comments and explicitly allowed None 417ms
     ✓ accepts section suffixes and ignores commented completion sections 461ms
   ✓ interrupted reviewer reports (7)
     ✓ repairs two unfinished siblings individually before recording the review 398ms
     ✓ re-asks for missing and empty reviewer reports without writing status 475ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 3872ms
     ✓ requires nonempty unfenced reviewer sections 475ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 585ms
     ✓ requires local evidence for the Build producer named by its clamp log 1030ms
     ✓ finishes validated CI evidence rounds without local clamp records 428ms
     ✓ finishes a CI round only with its own failed job count 519ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 388ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 434ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 485ms
   ✓ bkit steps finish (33)
     ✓ preserves challenge findings in the event when a later round overwrites the report 343ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 549ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 597ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 673ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 444ms
     ✓ --derived-artifact (13)
       ✓ keeps derived text out of comment bodies and commit descriptions 349ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 367ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 387ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 492ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 455ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 516ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 721ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 477ms
     ✓ --post needs --number; without --post there is no tracker key 324ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 352ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 303ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 489ms
     ✓ writeStepRow refuses when a recorded path changed 632ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 303ms
     ✓ writeStepRow appends its commit sha to the record 536ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 516ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 480ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 426ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 580ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 805ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 549ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 508ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 604ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 907ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 462ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 460ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 444ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 379ms
     ✓ the tests step's finish passes its own group's and taken-over tests 571ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 307ms
     ✓ refuses a later code step that changes a BLOCKED change again 385ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 344ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 549ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 326ms
     ✓ the same contradicted finish run again adds no second task or row 350ms
     ✓ a mixed refusal names both tests and words the problem for each kind 480ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 380ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 456ms
     ✓ preserves the baseline blob in a legacy additive change record 362ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 660ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 447ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 569ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 496ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 352ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 403ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 516ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 313ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 503ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ does not count an artifact the run found committed when it started 318ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 323ms
     ✓ commits a bkit.workflows change that only rewords comments 341ms
     ✓ commits a package.json change outside bkit.workflows 365ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 531ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 940ms
     ✓ the gaps-remediate and holistic steps build the output too 1334ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 422ms
     ✓ an empty bkit:generate script counts as undeclared 381ms
     ✓ a step that is not a code step never runs bkit:generate 388ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 883ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 944ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1046ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 580ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1094ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1148ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 684ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1033ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 868ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 742ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1178ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1683ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 567ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 573ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 553ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 724ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 598ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 733ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 798ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 956ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 642ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 962ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 420ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 377ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 348ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 953ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 708ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 964ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 599ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 597ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 656ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 381ms
   ✓ steps finish build-challenge shared findings (9)
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 357ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (150 tests) 157754ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 845ms
   ✓ the corpus matches the instructions store (9)
     ✓ has no findings 18225ms
     ✓ every prompt and workflow has the three header blocks 428ms
     ✓ sync has nothing left to rewrite 11840ms
     ✓ every clause reaches the cut-off of one surface it applies to 1693ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 16114ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 14725ms
   ✓ the plan-supersession-inventory clause (1)
     ✓ plan-supersession-inventory covers superseded whole test files via DELETE and in-file cases via UPDATE 15801ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 14892ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 14349ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 21339ms
   ✓ retired strategy clauses stay recorded and synced carriers match instructions.md 26953ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (303 tests) 69088ms
   ✓ closed workflow runs do not supply a slop base to the full gate 658ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 411ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2445ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 934ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 781ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 357ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 312ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 318ms
     ✓ a log under the outbox is named main-checkout relative in the record 319ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 717ms
     ✓ numbers runs within the workflow's active run and per step 750ms
     ✓ tests run --file records the tested snapshot on its test-run row 306ms
     ✓ a FAIL test-run row records each failing case as file and name 341ms
     ✓ a PASS test-run row records no failed tests 760ms
     ✓ preserves the formal result when local evidence capture is unavailable 975ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 451ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1076ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 464ms
     ✓ the nothing-to-run row records the tested snapshot 336ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 340ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1073ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 765ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1145ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 741ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 493ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 443ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 489ms
     ✓ a deleted file that no file mentions passes and the log says so 344ms
     ✓ a failed importer search runs the whole check 504ms
     ✓ --changed-since=feature-base starts at the feature's start commit 607ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 592ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 743ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 326ms
     ✓ uncommitted code blocks the receipt until it is committed 405ms
     ✓ only the required push gate records a receipt 344ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 390ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 513ms
     ✓ a planned test that passes is a vacuous gap, exit 1 437ms
     ✓ a file that fails to load is a red of kind red-not-loaded 429ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 407ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 561ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 389ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1178ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 784ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1313ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 811ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1118ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 570ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 435ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 658ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 420ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 536ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 350ms
       ✓ a resumed tests red skips a taken-over entry 424ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 536ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 863ms
     ✓ green: a passed-accepted test is already landed, not a gap 344ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 341ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 457ms
     ✓ green: --group audits only that group's tasks 308ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 398ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 554ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 612ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 579ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 874ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 444ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 724ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 442ms
     ✓ green: lists each gap kind, with the runner output 390ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 785ms
       ✓ green keeps an excepted existing test that fails as not-green 317ms
       ✓ green clears an exception-only task from a human commit 350ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 718ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 413ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 349ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1166ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 317ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 352ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 319ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 306ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 369ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 983ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 336ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 310ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 325ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 318ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 335ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 383ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 67591ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1219ms
   ✓ preserves the requested event for selected-workflow verification 628ms
   ✓ requires selected other-workflow success at the exact pushed head 1766ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1031ms
     ✓ a CI selection keeps the failed job names, capstone left out 465ms
     ✓ filters branch and PR discovery by configured workflow and exact head 467ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1170ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1073ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1090ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 953ms
     ✓ checks the named repository base and fails closed on missing evidence 368ms
     ✓ rejects MCP capstone jobs belonging to another run 371ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 400ms
     ✓ --fetch refreshes origin/<branch> before gating 452ms
     ✓ config (5)
       ✓ capstone and CI workflow resolve from package.json when not passed 305ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 631ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 302ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1099ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 411ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 721ms
     ✓ a failed re-trigger push names the cause in the log 667ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 997ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1346ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 794ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 360ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 437ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 444ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 594ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 727ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 377ms
     ✓ CLI: verdict JSON, body scan, exit codes 461ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 969ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 644ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 679ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 668ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 473ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --pr gates the PR's current head 319ms
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 590ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 447ms
     ✓ --snapshot without --repo leaves its run list unscoped 317ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1394ms
       ✓ a wait that runs out exits 11 and writes no ship-merge-ci row 452ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 786ms
       ✓ without --repo no call gains a --repo flag 704ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 2459ms
     ✓ an unmoved head needs no CI wait: validated at the code head, nothing dispatched 313ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 418ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 505ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 333ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 486ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 421ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 464ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 319ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 495ms
     ✓ debug: a failure test run is a failed run 424ms
     ✓ debug: a timed_out test run is a failed run 432ms
     ✓ debug: a startup_failure test run is a failed run 431ms
     ✓ debug: a test run still in progress or cancelled is not returned 334ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 389ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 375ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 675ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 527ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 827ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 684ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 698ms
     ✓ --file and --step go together 449ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 3564ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 933ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 587ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 565ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 682ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 687ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 872ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 686ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 631ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 794ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 116849ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1249ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 387ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1510ms
     ✓ says so when the adopted worktree has no hooks directory 694ms
     ✓ does not report a ~ hooks directory that exists 589ms
     ✓ names no package install for a missing hooks directory outside the checkout 632ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 699ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 845ms
     ✓ may debug in place on dev 354ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 896ms
     ✓ debug in place on dev from a linked worktree records its own checkout 873ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 808ms
     ✓ a new run of the same FID rewrites startSha 1138ms
     ✓ a resume of the same FID reuses the record 1087ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1287ms
       ✓ drops a commit id that is not on the branch 1429ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1273ms
       ✓ writes an empty commit list when the run has no run-commits row 1399ms
       ✓ ignores a row from before the open run started 1495ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2110ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 2204ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 2421ms
       ✓ ignores the row on origin/dev when the run there is closed 1896ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 2269ms
         ✓ wins over the row on origin/dev, which is then not needed 2120ms
         ✓ wins over the row in the checkout's own log while the run is open 1441ms
         ✓ still drops a commit id that is not on the branch 1567ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1446ms
         ✓ is ignored when it was parked for another workflow 1432ms
         ✓ is removed once the record is rebuilt 1429ms
         ✓ is removed when the live record already stands for the open run 1185ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 1193ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 1342ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1184ms
     ✓ a stale record without a lock is replaced 1700ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 1438ms
     ✓ refuses inherited unpublished dev commits in every ship mode 3935ms
     ✓ names inherited commits and ship recovery in the refusal 945ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 1211ms
     ✓ ship names a missing feat branch 425ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 1171ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 422ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 389ms
     ✓ fails with a fetch error when there is no origin to rebase onto 651ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.worktrees.minFreeGb after the max steps 328ms
       ✓ checks no disk when there are no cleanup step files 600ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 636ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 576ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 367ms
     ✓ never commits an entry only the main checkout's copy list names 410ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 526ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 342ms
     ✓ tells a caller inside the removed worktree where to cd 431ms
     ✓ fails with its own exit code when git cannot remove a marked path 318ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 1268ms
       ✓ preserves staged-only mode during landed cleanup 1343ms
       ✓ preserves staged-only type during landed cleanup 1310ms
       ✓ preserves staged-only deletion during landed cleanup 1242ms
       ✓ removes landed staged content when both index and working contents are on dev 1464ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 1481ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 2697ms
         ✓ still refuses appended friction rows as uncommitted 1796ms
         ✓ still refuses friction rows alone as uncommitted 1086ms
         ✓ still refuses another dirty path as uncommitted 1453ms
         ✓ still refuses an edited committed row as uncommitted 1196ms
         ✓ still refuses a removed committed row as uncommitted 1429ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 1303ms
       ✓ deletes the proved local and remote branch at their landed tips 1350ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1736ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 2369ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 2132ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 1676ms
       ✓ still refuses as not-landed when a branch file differs from local dev 1533ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 836ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 806ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 382ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 810ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 1410ms
   ✓ resolveFeatureWorktree (3)
     ✓ resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees 438ms
     ✓ resolveFeatureWorktree falls back to .worktrees/{fid} when no linked worktree holds the branch 490ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 3016ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 863ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 377ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 1048ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 886ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1399ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 361ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 767ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 2331ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 906ms
     ✓ addWorktree Codex guidance keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in 382ms
     ✓ worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid} 766ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 1582ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in 386ms
     ✓ addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it 329ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in 368ms
 ✓ .bkit/core/engine/commands/land.test.ts (51 tests) 77819ms
   ✓ pushToDev (37)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 2086ms
     ✓ runs code.ts through its declared gate in the built checkout 2017ms
     ✓ runs code.ts through its declared gate in the built checkout 1765ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1503ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1944ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1469ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1547ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1905ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 986ms
     ✓ runs the full gate for replayed debug code 1283ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1831ms
     ✓ installs local dependencies against the built target tree 2162ms
     ✓ runs the configured frozen install even without root dependencies 1834ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 1702ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 2194ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 1735ms
     ✓ never pushes local dev commits missing from origin/dev 2185ms
     ✓ dev moved: rebuilds on the new dev and pushes again 3094ms
     ✓ dev moved before every push: exhausted, nothing landed 4166ms
     ✓ any other refusal is returned, not retried 1610ms
     ✓ pushToDev replays a commit range onto origin/dev 2383ms
     ✓ a replay retries on the new dev when dev moved 2767ms
     ✓ pushToDev log line names what it lands 1456ms
     ✓ runs no git hooks in the throwaway checkout, and says so 1510ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1498ms
     ✓ a push that fails without a server answer is returned once, never retried 1400ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1992ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1129ms
     ✓ lands from a clone whose fetch refspec omits dev 1780ms
     ✓ build throwing stops the landing and removes the throwaway checkout 442ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 1797ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 609ms
     ✓ refuses a code conflict and aborts the rebase on the spot 678ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 864ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 614ms
     ✓ produces byte-identical output to merge=union 1357ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 571ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 731ms
     ✓ refuses a lockfile whose regenerate command fails 401ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 656ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 620ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 343ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 455ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 503ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 724ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 443ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 417ms
       ✓ runs (0) with the landed path count once dev moved 693ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 349ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 473ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 996ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1911ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 476ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 625ms
     ✓ --mode=abort pushes when the branch has no open PR 518ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 406ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 337ms
     ✓ --open-pr carries the MCP answer and skips gh 455ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 685ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 803ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2074ms
     ✓ skip-ci HEAD on the replay is refused 609ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1378ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 581ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 954ms
     ✓ a fetch that fails exits 10 454ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 518ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 416ms
     ✓ scan-diff attributes deletion to its old test ins… 392ms
     ✓ scan-diff consumes each moved assertion once and … 404ms
     ✓ scan-diff does not match identical assertions fro… 444ms
     ✓ scan-diff does not match the same leaf test name … 419ms
     ✓ scan-diff does not match a same-named test with d… 494ms
     ✓ scan-diff does not match a same-named test with c… 523ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 458ms
     ✓ --paths with no match exits 1 450ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 342ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 834ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 778ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 466ms
     ✓ scan-diff ignores a removed comment in a test file 476ms
     ✓ scan-diff ignores an assertion moved within the file 524ms
     ✓ scan-diff still reports a removed assertion 427ms
     ✓ scan-diff reports an assertion re-added only outside the test file 429ms
     ✓ scan-diff finds an added pytest mark skip 543ms
     ✓ scan-diff finds an added unittest skip 449ms
     ✓ scan-diff finds an added bare skip call 433ms
     ✓ scan-diff ignores a quoted skip in a documentation file 591ms
     ✓ scan-diff ignores a marker literal in a non-test source file 442ms
     ✓ scan-diff ignores an assertion whose expectation changed 391ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 435ms
     ✓ scan-diff reports a deleted test file 438ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 324ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 3040ms
     ✓ publishes local code with a CI running head before bookkeeping 3104ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3955ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1913ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1630ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2498ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1814ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1816ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3647ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2648ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1920ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1014ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1118ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 552ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1418ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1757ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1177ms
     ✓ --merge-docs skips an empty bkit:generate script 1011ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 863ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1190ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1629ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1327ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1444ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2018ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 927ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 482ms
     ✓ exits 10 when the fetch fails 483ms
     ✓ refuses --merge-docs with --head, and an unknown --head 516ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1241ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1050ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1078ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1137ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1170ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1463ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1507ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1215ms
     ✓ a failed install stops ship (16) 1160ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1003ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 914ms
     ✓ exits 10 when the fetch fails 703ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 548ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 3546ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2699ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2653ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1967ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 4958ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 744ms
     ✓ reports undeclared and runs nothing with an empty script 771ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1245ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1364ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 855ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 345ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1384ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 451ms
     ✓ aborts a rebase only when one is in progress 567ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 570ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 435ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 492ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 584ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 402ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 534ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 666ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1567ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 509ms
     ✓ --max-exceeded says a handover is due without any sentinel 349ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 326ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 301ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 317ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1140ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1195ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 558ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 533ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 564ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 628ms
     ✓ skips an error file in the log folder that is a directory 501ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 651ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 540ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 519ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 484ms
     ✓ a debug run in SOAK mode always needs a handover 315ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 668ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 754ms
     ✓ workflows fail derives every closed-list cause and validates --cause 5047ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 533ms
       ✓ counts subagents of an earlier chat the run's session rows name 494ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 946ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 489ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1080ms
       ✓ records no context block, and still closes, outside a Claude Code session 445ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 457ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 869ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 535ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 494ms
     ✓ records ending held and publish false on the workflow-done row 460ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 330ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 409ms
     ✓ an unwritable stats path is logged and never fails the close 367ms
     ✓ appends the completeness row before the workflow-done row 434ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 410ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 524ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 702ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 433ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 430ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 885ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 378ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 420ms
     ✓ --number without --outbox is a usage error 455ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 562ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 641ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 533ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1601ms
     ✓ --flush with nothing to record commits and pushes nothing 740ms
     ✓ --flush carries the named worktree's logs into the dev commit 1562ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1618ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1952ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1683ms
     ✓ closePr titles the PR by the record it carries 1831ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13947ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2580ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2628ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1742ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1838ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1743ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1840ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1895ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2987ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13399ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1956ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2587ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ --push commits in the named worktree, not the checkout it runs from 1258ms
     ✓ rejects --push with --flush, and --flush outside ship 407ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 7642ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 3650ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 6527ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3113ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2314ms
     ✓ a close that landed releases the lock 3576ms
     ✓ removes the worktree before it releases the lock 3441ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 530ms
     ✓ names the branch, not the remote-tracking ref, in each URL 374ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1206ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 462ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 430ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 399ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1851ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 571ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 3166ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2892ms
       ✓ a run closed by workflow-failed keeps no parked copy 3010ms
       ✓ a run closed by workflow-done keeps no parked copy 3285ms
       ✓ a FAILED run gets no row 2954ms
       ✓ a DONE run gets no row 3275ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2930ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 327ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ --summary prints the file and keeps a copy in --outbox 1110ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 1132ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 438ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 492ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 2002ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 766ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1616ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 795ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 2144ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 702ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 512ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 800ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 582ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 841ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 933ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 370ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 76134ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 687ms
     ✓ names each net-new and worsened finding in the log and the JSON 447ms
     ✓ fails on a net score rise with no net count change 519ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 435ms
     ✓ treats a net score at or below 0.001 as float noise 504ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 514ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 305ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 553ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 491ms
     ✓ exits 4 on a dropped net field instead of silently passing 526ms
     ✓ exits 4 on no summary instead of silently passing 530ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 8486ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 2731ms
     ✓ a genuinely new finding fails the gate 1709ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1988ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 2038ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ explicit globs can select ignored prose and nested checkout files 328ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 338ms
     ✓ fails (exit 1) when vale reports alerts 791ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 363ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 531ms
     ✓ exits 1 naming the files outside, whatever the commit message says 451ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 984ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 564ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 457ms
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 431ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 527ms
     ✓ staging failure: exit 4 and no commit is created, no false success 477ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 422ms
     ✓ a --month that is not six digits is refused and commits nothing 353ms
> [bkit] TRUNCATED HERE — 67 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 458ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 367ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 309ms
       ✓ real appended decision revisions reach only their run summary after resume 1316ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower carries an owner raise on one side through a merge with a lowered other side
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 339ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 318ms
     ✓ decisions skip exits 1 when an item is not Accept 337ms
     ✓ decisions skip exits 1 when the loop question is not Decide 393ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 766ms
     ✓ Try again is offered for every base verdict 1047ms
     ✓ base check prints how many failing tests are also red on base 347ms
   ✓ bkit decisions record (16)
     ✓ writes a settled row with its evidence for plan.questions and design.questions 339ms
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (31 tests) 44866ms
   ✓ verified incremental push gates (31)
     ✓ keeps the later failure when two full gates overlap on the same commit 3350ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 3025ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 352ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 527ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 365ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 3076ms
     ✓ does not fall back through a malformed later success receipt 1744ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1074ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1163ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1499ms
     ✓ a gate that has not finished leaves no failed receipt 1137ms
     ✓ the restore step leaves another worktree's .failed file alone 843ms
     ✓ a pending attempt whose process is gone is not treated as running 2852ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 2295ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 634ms
     ✓ does not record a committed tree 834ms
     ✓ records no proof for a failed gate or lighter gate 1545ms
     ✓ requires integration proof when integration is declared 1346ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2962ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 467ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 991ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 688ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 719ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 696ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 1122ms
     ✓ check, lower and update each fail with one line naming the record when it is not valid JSON 493ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 2909ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ lower refuses git am -3 of a raise patch that already landed 2748ms
   ✓ bkit-text-ceiling on the rules file (7)
     ✓ check fails and lower refuses when the rules file is missing, naming it 344ms
     ✓ check fails on a record without a rules ceiling, and update adds one at the current total 374ms
     ✓ lower counts a staged edit to the rules file 872ms
     ✓ lower settles a merge between a record without a rules ceiling and one with it 1527ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1611ms
     ✓ counts files committed since --base 831ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 999ms
     ✓ runs nothing and exits 0 when no file changed 836ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 660ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 7043ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 4829ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1690ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 2159ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1663ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 3098ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1888ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1616ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 436ms
     ✓ refuses a PR from dev, main, or the base itself 317ms
     ✓ retries a failed create once, and exits 5 when it fails twice 419ms
     ✓ prs open still opens against any other base 345ms
   ✓ bkit prs probe ship entry (3)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit prs probe (7)
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 358ms
     ✓ exits 4 when gh errors and 80 when it needs auth 384ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 327ms
     ✓ returns an explicit terminal reason for other merge refusals 594ms
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 475ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 461ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 373ms
   ✓ bkit prs verbose-ci (4)
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 442ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 520ms
     ✓ invalidates missing corrupt and unsupported progress cache 1209ms
     ✓ contains cache read and write failures as standalone degradation 443ms
     ✓ uses legacy receipts and contains receipt failures 330ms
     ✓ records an engine-action row and skips the same key + body on a re-run 404ms
   ✓ label writes (5)
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 37421ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 18094ms
     ✓ every fence parses under zsh -n 19210ms
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (115 tests) 15631ms
   ✓ orthogonal workflow queues (4)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ checks the run proof before skipping an issue-less call 314ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 2002ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 490ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (125 tests) 18861ms
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 431ms
     ✓ counts commits behind origin/dev and the divergence age 572ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 761ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 395ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ prints the upgrade advisory when the pin is older than the newest release 326ms
     ✓ stays quiet when the pin is current or ahead (the bkit repo's own dev) 317ms
     ✓ an unknown newest release (remembered registry failure) is null, never an error 353ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (139 tests) 13368ms
   ✓ status resume suppresses gate rerun during verification recovery 1665ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 590ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1953ms
     ✓ a refused dev push is logged, never fails the close 2306ms
     ✓ an unreachable remote is logged, never fails the close 783ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 12457ms
   ✓ ledger selection boundaries (6)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 572ms
     ✓ subdirectory root checks HEAD ancestors relative to root 2446ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 589ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 5920ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 13050ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ review open excludes owner-accepted findings and ignores superseded stale round-1 checks when round 2 has a fresh check 455ms
     ✓ review open keeps confirmed finding settled and preserves unsettled check history after fix commits modify evidence files 375ms
     ✓ review open fails non-zero when round-2 base commit and fallback whole-run diff both fail to resolve 397ms
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 1064ms
     ✓ review check refuses empty dot and out-of-repo evidence-file paths 328ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ review open settles a stale same-round rejected check when superseded by a fresh HEAD check 611ms
     ✓ review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact 840ms
     ✓ review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails 350ms
     ✓ review check flattens multiline why and run with oneLine and validates step and workflow identifiers 322ms
     ✓ review open for plan-review round 2 omits git diff and renders open, unsettled, and rejected findings with reasons 357ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (28 tests) 51910ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 579ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 772ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 605ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 2960ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 912ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 1544ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 3924ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 2973ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 2991ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 9420ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 7109ms
   ✓ post-fix progress includes intermediate commits since the preceding step 7437ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 4478ms
   ✓ only tests pause early on stuck or worse progress 3783ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 1318ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 737ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1278ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 606ms
     ✓ challenge gate without --base sizes only the branch's own lines 587ms
   ✓ bkit challenge merge — shared findings integration (17)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 633ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 440ms
     ✓ follows summary cursors even when the first page is shorter than the limit 485ms
     ✓ reports excluded intervals as unread even when pagination finishes 358ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 660ms
     ✓ reports an unread remainder at the page cap 420ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 373ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 428ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 353ms
     ✓ follows summary cursors even when the first page is shorter than the limit 460ms
     ✓ reports excluded intervals as unread even when pagination finishes 313ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 410ms
     ✓ reports an unread remainder at the page cap 347ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 368ms
     ✓ reports a failed first page as unavailable 338ms
 ✓ .bkit/core/engine/commands/lib.test.ts (85 tests) 13107ms
   ✓ repo facts on a real repository (6)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 533ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1392ms
     ✓ runGit names ENOBUFS when output passes the limit 3816ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 2258ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 419ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1071ms
 ✓ .bkit/core/engine/commands/workflow/runtime.test.ts (52 tests) 6603ms
   ✓ bkit runtime detect — the table (19)
> [bkit] TRUNCATED HERE — 64 lines omitted. Dropped content was NOT read.
     ✓ releases only its delivery token on every exit 354ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ reclaims a finished (DONE or FAILED) run's old lock 361ms
     ✓ with no status log, a lock of any age is reclaimed as orphaned 390ms
   ✓ bkit locks release (7)
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (37 tests) 5643ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 629ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 830ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 853ms
> [bkit] TRUNCATED HERE — 222 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 697ms
     ✓ passes every rule on a clean head 359ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 351ms
stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — the seeded area map and its index row > keeps an edited area map byte-identical, and its row with it
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 754 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 390 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 2492ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error 343ms
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 498ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 684ms
     ✓ normalizeEvidenceFile returns repo-relative paths from a repo subdirectory so checkStaleEvidence detects edits 356ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1434ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 305ms
     ✓ limits execSync and execFileSync the same way 607ms
     ✓ stops a child that ignores SIGTERM at the remaining time 304ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ answers for the cwd, not an inherited GIT_DIR 363ms
   ✓ guardRepoConfig (6)
     ✓ fails the test whose temp-repo `git init` re-initialised the checkout, and puts core.bare back 320ms
     ✓ fails a write from a test whose cwd is the checkout itself, and restores the old identity 335ms
stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > registers documents in the adoption table's order, including within each wave
[bkit-install] register: docs/technology.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 92 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 73 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 2543ms
   ✓ #1079 — syncAreaMap migration, reconciliation and recovery (21)
     ✓ retains recoverable originals after a partial write failure 331ms
     ✓ keeps non-semver tag citations when run from a linked worktree 343ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (55 tests | 3 skipped) 2020ms
> [bkit] TRUNCATED HERE — 197 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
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

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-vbu9Hc/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-vbu9Hc/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-vbu9Hc/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-vbu9Hc/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-vbu9Hc/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-vbu9Hc/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-vbu9Hc/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-vbu9Hc/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-vbu9Hc/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-vbu9Hc/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-vbu9Hc/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-vbu9Hc/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-vbu9Hc/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-vbu9Hc/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-vbu9Hc/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-vbu9Hc/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-vbu9Hc/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-vbu9Hc/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-vbu9Hc/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-vbu9Hc/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 1084ms
   ✓ Harvest dedup by per-kind composite identity (WS4-T2) (3)
     ✓ repeat harvest of same rows does not duplicate (idempotent) 339ms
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 1732ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 1307ms
   ✓ agent wording (9)
     ✓ installed copies in this checkout carry none of the swept phrases 333ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (77 tests) 1153ms
   ✓ question option format: one layout across the corpus (12)
     ✓ counts the option lines found per directory 678ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 544ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (17 tests) 1385ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 1023ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 936ms
   ✓ readChangelogVersionDelta (5)
     ✓ resolves CHANGELOG.md from the built dist/ layout 425ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 935ms
   ✓ formatTemplateChanges — guide and renamed issue forms (#1079) (2)
     ✓ a changed tracker guide template is reported as an ordinary changed template 467ms
     ✓ renamed forms report added and removed starters without applying copies 313ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (315 tests) 1335ms
   ✓ starter section citations (1)
     ✓ every shipped docs/{topic}.md § citation resolves to a starter heading 719ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 1329ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (19 tests) 1078ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 1085ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 816ms
   ✓ no test file sets a bare limit (2)
     ✓ no test file sets a bare numeric test or hook limit 481ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/github.test.ts (78 tests) 656ms
 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 811ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (71 tests) 561ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (19 tests) 726ms
 ✓ .bkit/core/engine/render/trackers.test.ts (110 tests) 670ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (106 tests) 577ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 500ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 639ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 482ms
   ✓ journal identifier boundaries (2)
     ✓ invalid run identifiers avoid IO while valid identifiers retain engine-call journaling 423ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 354ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 520ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (24 tests) 562ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (39 tests) 329ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 713ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 377ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 388ms
   ✓ whole node_modules symlinks are confined to the read-only allowlist (4)
     ✓ tracked test files and scripts linking a whole node_modules folder equal the exact allowlist 373ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-upgrade-test-H5OJnW/nonexistent.md — skipping .claude/agents/bkit-foo.md

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — skippedSeedable (#459) > block-merge skip is seedable even though disk carries consumer prose outside the block
[bkit-upgrade] upgrade (merge): docs/foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — skippedSeedable (#459) > a consumer edit survives a no-op upgrade and is a conflict on the next template change
[bkit-upgrade] conflict: .bkit/scripts/bkit-foo.sh — consumer drift detected, NOT overwriting

 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 373ms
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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 559ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (34 tests) 564ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 528ms
 ✓ .bkit/core/engine/shared/settings.test.ts (49 tests) 281ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 306ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 339ms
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

 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 167ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 421ms
 ✓ .bkit/core/engine/render/hosts.test.ts (148 tests) 489ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (49 tests) 335ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 395ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 188ms
(node:9892) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:9892) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (89 tests) 373ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 296ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (28 tests) 524ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (54 tests) 286ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 301ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests) 587ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 367ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 196ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 103ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 139ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (24 tests) 115ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 139ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 139ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 82ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 85ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 81ms
 ✓ .bkit/core/engine/render/models.test.ts (40 tests) 87ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 95ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 108ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 102ms
(node:14335) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:14335) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:14335) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:14335) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 77ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 99ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (21 tests) 84ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 68ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 57ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 136ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (27 tests) 47ms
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

 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 53ms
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
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 36ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 35ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 36ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 35ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-managed-1798200642772.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-managed-1798200642775.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-managed-1798200642776.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-slash-1798200642784.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 32ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 36ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 62ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (13 tests) 81ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 37ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 39ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 34ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 35ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 30ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 35ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (63 tests) 30ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 31ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 27ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 36ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 28ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 34ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 27ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 20ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 21ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 28ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 30ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 44ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 19ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 22ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 27ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 24ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 26ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 19ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 20ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 14ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 14ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 39ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 23ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (3 tests) 20ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 8ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 29ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 37ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 8ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 12ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 10ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 10ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 9ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 12ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 6ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 9ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 6ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 7ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 7ms

 Test Files  205 passed (205)
      Tests  10591 passed | 3 skipped (10594)
   Start at  22:01:12
   Duration  575.52s (tests 97%, import 1%, setup 1%)

    Isolate  205 workers spawned · ~220ms startup each (spawn + environment, per file)
             at least ~11.06s faster with isolate: false — reuses workers across files instead of one per file

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-gate-exec-gen-1798200070013-82926-38f521eb330f-T9ndIX/reports/vitest-83943.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-gate-exec-gen-1798200070013-82926-38f521eb330f-T9ndIX/reports/node-83869.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (183.504375ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (173.221375ms)
✔ format skips a changed symlink instead of failing on it (1963.068208ms)
✔ format still fails a changed regular file prettier would rewrite (2048.537042ms)
✔ passes the limit args to the node --test stage (2120.117417ms)
✔ a changed workflow or prompt file runs the text ceiling test (230203.681583ms)
✔ a changed or deleted rules master runs the text ceiling test (135.515792ms)
✔ a deleted tracked prompt file runs the text ceiling test (112.948ms)
✔ a missing ceiling test file fails the named stage when a text path changed (83.397166ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (97.679667ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (108.450709ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (36.630209ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (2412.725ms)
✔ prose stage passes on a clean changed covered .md file (2037.608792ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1695.127375ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1847.199417ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (6219.545833ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (3360.851542ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (3326.922833ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (13.939792ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (1572.072041ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (195.552292ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (856.801084ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (482.044208ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (418.5115ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (375.831958ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (511.334125ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (431.257375ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (404.167083ms)
ℹ tests 29
ℹ suites 0
ℹ pass 29
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 258173.035208

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-gate-exec-gen-1798200070013-82926-38f521eb330f-T9ndIX/reports/bats-hcyrUq tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..46
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 569 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 310 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 336 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 314 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 401 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 320 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 289 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 432 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 400 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 413 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 400 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 380 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 422 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 422 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 1134 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 951 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 352 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 386 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 383 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 439 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 392 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 372 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 404 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 622 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 39 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 38 ms
ok 27 stub: the response selector is cleared before running its body # in 39 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 67 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 58 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 48 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 37 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 60 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 35 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 81 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 144 ms
ok 36 refresh builds the register from the staged files, not HEAD or unstaged edits # in 809 ms
ok 37 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 586 ms
ok 38 refresh drops a file deleted in the index from the build # in 432 ms
ok 39 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 564 ms
ok 40 a run replaces the text between the markers and leaves the text outside them unchanged # in 272 ms
ok 41 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 197 ms
ok 42 an absent doc is built from the starter # in 141 ms
ok 43 a doc with one marker stops the run and is not written # in 163 ms
ok 44 a doc with the markers out of order stops the run and is not written # in 195 ms
ok 45 a hand-written doc without markers stops the run and is not written # in 164 ms
ok 46 a marker named inside a sentence is not taken for a marker line # in 154 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts .bkit/core/engine/audits/repo/bats-setup-suite.integration.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/vitest-temp-folder-git-ceiling.integration.test.ts .bkit/core/engine/audits/templates/mcp-toolsets.test.ts .bkit/core/engine/audits/templates/settings-ask-rules.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/audits/workflows/local-gate-audit.test.ts .bkit/core/engine/audits/workflows/sensitive-files.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts .bkit/core/engine/checks/after/host-permissions.test.ts .bkit/core/engine/checks/after/host-permissions.ts .bkit/core/engine/checks/before/files.integration.test.ts .bkit/core/engine/checks/before/index.test.ts .bkit/core/engine/checks/before/repo.test.ts .bkit/core/engine/checks/before/repo.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/checks/tips/catalogue.test.ts .bkit/core/engine/checks/tips/catalogue.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/analysis.ts .bkit/core/engine/commands/install/check.integration.test.ts .bkit/core/engine/commands/install/check.test.ts .bkit/core/engine/commands/install/check.ts .bkit/core/engine/commands/install/doctor.test.ts .bkit/core/engi … [bkit] line shortened, 2971 bytes dropped

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit-serena/mcp_config.json .agents/plugins/bkit-serena/plugin.json .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/hooks/bkit-gateguard.cjs .agents/plugins/bkit/hooks/bkit-guardrails.cjs .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/rules.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/hook-development/SKILL.md .agents/skills/hook-development/examples/load-context.sh .agents/skills/hook-development/examples/validate-bash.sh .agents/skills/hook-development/examples/validate-write.sh .agents/skills/hook-development/references/advanced.md .agents/skills/hook-development/references/migration.md .agents/skills/hook-development/references/patterns.md .agents/skills/hook-development/scripts/README.md .agents/skills/hook-development/scripts/hook-linter.sh .agents/skills/hook-development/scripts/test-hook.sh .agents/skills/hook-development/scripts/validate-hook-schema.sh .bkit/README.md .bkit/authoring.md .bkit/cli.md .bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs .bkit/core/.agents/rules.md .bkit/core/.bkit/README.md .bkit/core/.bkit/authoring.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/install.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/trackers.md .bkit/core/.bkit/workflows.md .bkit/core/.cod … [bkit] line shortened, 12299 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.agents/rules.md --glob=.bkit/core/.agents/rules.md --glob=.bkit/core/.bkit/README.md --glob=.bkit/core/.bkit/authoring.md --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/install.md --glob=.bkit/core/.bkit/jsonl.md --glob=.bkit/core/.bkit/pipeline.md --glob=.bkit/core/.bkit/prompts.md --glob=.bkit/core/.bkit/providers.md --glob=.bkit/core/.bkit/templates.md --glob=.bkit/core/.bkit/trackers.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/prompts/bkit-audit-generate.md --glob=.bkit/core/prompts/bkit-build-plan-convert.md --glob=.bkit/core/prompts/bkit-build-plan-tasks.md --glob=.bkit/core/prompts/bkit-build-plan-tests.md --glob=.bkit/core/prompts/bkit-build-plan-verify.md --glob=.bkit/core/prompts/bkit-plan-generate.md --glob=.bkit/core/prompts/bkit-plan-review-1.md --glob=.bkit/core/prompts/bkit-plan-review-2.md --glob=.bkit/core/prompts/bkit-plan-scope-check.md --glob=.bkit/core/prompts/bkit-plan-update.md --glob=.bkit/core/workflows/bkit-build.md --glob=.bkit/core/workflows/bkit-plan.md --glob=.bkit/templates/context/bkit-serena.md --glob=.bkit/templates/tracker/bkit-tracker-guide.md --glob=DETAILS.md --glob=docs/capabilities.md --glob=docs/deployments.md --glob=docs/migrations.md --glob=docs/observability.md --glob=docs/security.md --glob=docs/testing.md

 .agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 2 warnings and 0 suggestions in 34 files.
passed: true
skipped: null
files: 34

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] 3 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 2042 of 4775 lines (161 KB of 430 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
