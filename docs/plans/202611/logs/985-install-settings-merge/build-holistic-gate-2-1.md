
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/985-install-settings-merge
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/context.md .agents/docs.md .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md .agents/plugins/bkit/agents/bkit-utility-update-dec … [bkit] line shortened, 40332 bytes dropped

[machine-lock] ⏳ bkit tests run bkit:gate:changed 985-install-settings-merge build-holistic-gate is waiting for tests (up to 1200s), 1st in line: in use by 1830-group-gate-4-1 — a consumer checkout/.worktrees/1830-changing-plan-starts (pid 53038, since 12:09:53), last run took 0m39s; build-1768-limits-10s — a consumer checkout/.worktrees/1768-ship-docling-inngest (pid 68946, since 12:10:36), last run took 1m30s

[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/985-install-settings-merge

 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (226 tests) 43105ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 1 when an item is not Accept 386ms
     ✓ decisions skip exits 1 when the loop question is not Decide 389ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 302ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 594ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 318ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 353ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 371ms
     ✓ recommends Decide when the last round changed no source 400ms
     ✓ recommends Try again when the last round made progress 417ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 311ms
     ✓ Try again is offered for every base verdict 479ms
   ✓ decision provenance on new pauses (6)
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 475ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 785ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 453ms
   ✓ bkit decisions route (8)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 5342ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 2402ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 2365ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1382ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1779ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1322ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 554ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 2222ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 850ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (4)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 466ms
     ✓ decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round 384ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (7)
     ✓ decisions route routes to stop on UNSETTLED Stop and grants nothing headless 447ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 492ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 subStep 5 405ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 756ms
     ✓ decisions route stays idempotent and keeps route challenge when retried on an UNSETTLED pause after allowance-granted 355ms
   ✓ From: plan Decision Pause routing and deferral (9)
     ✓ refuses to route a From: plan pause answered Reject or marked rejected 342ms
stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (293 tests) 75435ms
   ✓ closed workflow runs do not supply a slop base to the full gate 816ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 930ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3451ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1197ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 902ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 377ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 357ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 340ms
     ✓ a log under the outbox is named main-checkout relative in the record 379ms
     ✓ a log small enough is copied whole: not clamped, raw null 312ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 797ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 316ms
     ✓ numbers runs within the workflow's active run and per step 968ms
     ✓ tests run --file records the tested snapshot on its test-run row 432ms
     ✓ a FAIL test-run row records each failing case as file and name 607ms
     ✓ a PASS test-run row records no failed tests 1082ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 391ms
     ✓ preserves the formal result when local evidence capture is unavailable 1231ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 784ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1658ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 592ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 423ms
     ✓ the nothing-to-run row records the tested snapshot 393ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 387ms
     ✓ an empty selection whose raw log cannot be written records no PASS 380ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1099ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 857ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1235ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 750ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 459ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 489ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 465ms
     ✓ a deleted file that no file mentions passes and the log says so 400ms
     ✓ a failed importer search runs the whole check 503ms
     ✓ --changed-since=feature-base starts at the feature's start commit 580ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 485ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 1088ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 388ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 348ms
     ✓ a failing required push gate leaves the failed marker 358ms
     ✓ uncommitted code blocks the receipt until it is committed 647ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 383ms
     ✓ only the required push gate records a receipt 528ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 691ms
   ✓ bkit tests red / green (55)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 340ms
     ✓ a file that fails to load is a red of kind red-not-loaded 390ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 373ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 561ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 864ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 410ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 702ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 520ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1049ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 413ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 611ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 541ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 390ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 491ms
       ✓ a resumed tests red skips a taken-over entry 553ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 494ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 882ms
     ✓ green: a passed-accepted test is already landed, not a gap 436ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 482ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 430ms
     ✓ green: --group audits only that group's tasks 317ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 594ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 657ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 597ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 595ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 770ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 396ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 586ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 391ms
     ✓ green: lists each gap kind, with the runner output 401ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 794ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 341ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 507ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 426ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 301ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1096ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 334ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 306ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 393ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 436ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 961ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 359ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 474ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 421ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 416ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 417ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 306ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 589ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (418 tests) 1143ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > claudeChatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps
[bkit-telemetry] chat file 22222222-3333-4444-5555-666666666666.jsonl not read: EACCES: permission denied, open '22222222-3333-4444-5555-666666666666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (131 tests) 7194ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 353ms
     ✓ counts deleted lines into changed 306ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 522ms
     ✓ is null when first is not an ancestor of last, or either is missing 357ms
   ✓ vitest.setup.ts host session isolation (2)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2888ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 859ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 507ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (313 tests) 114745ms
   ✓ reviewer repair paths (11)
     ✓ preserves comment examples, completed comments and explicitly allowed None 332ms
     ✓ accepts section suffixes and ignores commented completion sections 467ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 306ms
   ✓ interrupted reviewer reports (7)
     ✓ repairs two unfinished siblings individually before recording the review 342ms
     ✓ re-asks for missing and empty reviewer reports without writing status 343ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 2396ms
     ✓ requires nonempty unfenced reviewer sections 342ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 342ms
     ✓ requires local evidence for the Build producer named by its clamp log 932ms
     ✓ finishes a CI round only with its own failed job count 391ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 306ms
     ✓ reports a failed commit with exit 8 without writing the row 477ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 405ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 335ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 487ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 527ms
   ✓ bkit steps gate (8)
     ✓ --ref reads the status file as committed on that ref, not from disk 311ms
     ✓ fails when the row's verdict differs from the artifact's 316ms
     ✓ fails when the row does not list the artifact, or carries another attempt 438ms
     ✓ fails on a missing artifact 358ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 341ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 638ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 684ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 615ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 623ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 401ms
       ✓ keeps derived text out of comment bodies and commit descriptions 471ms
     ✓ a true | false header field is true when any agent sets it true 318ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 300ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 398ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 402ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 513ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 394ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 465ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 677ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 491ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 418ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 375ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 586ms
     ✓ writeStepRow refuses when a recorded path changed 767ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 353ms
     ✓ writeStepRow appends its commit sha to the record 655ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 820ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 428ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 969ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 831ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 960ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 449ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1302ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 838ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 684ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 455ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1057ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 522ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 372ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 427ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 423ms
     ✓ the tests step's finish passes its own group's and taken-over tests 663ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 359ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 353ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 335ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 362ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 447ms
     ✓ the refusal names the recorded baseline to restore 334ms
     ✓ refuses a later code step that changes a BLOCKED change again 431ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 422ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 862ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 410ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 415ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 442ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 483ms
     ✓ the same contradicted finish run again adds no second task or row 597ms
     ✓ exit 11 adds a takeover while the owning task is open 355ms
     ✓ a mixed refusal names both tests and words the problem for each kind 448ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 388ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 311ms
     ✓ preserves the baseline blob in a legacy additive change record 468ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 690ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 569ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 818ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 868ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 355ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 335ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 631ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 659ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 767ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 468ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 927ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 377ms
     ✓ does not count an artifact the run found committed when it started 448ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 437ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 787ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1172ms
     ✓ the gaps-remediate and holistic steps build the output too 1765ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 625ms
     ✓ an empty bkit:generate script counts as undeclared 687ms
     ✓ a step that is not a code step never runs bkit:generate 621ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1186ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1057ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1215ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1033ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1402ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1481ms
     ✓ --commit=none does not run bkit:generate 364ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 748ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1036ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 728ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 957ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1509ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2808ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 844ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 799ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 581ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 769ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 679ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 946ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1071ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1761ms
     ✓ refuses steps done for build-plan-tests in the build workflow 536ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 1141ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1893ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 700ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 426ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 551ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 416ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 993ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1140ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1106ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 892ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 673ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 717ms
     ✓ steps finish reads bkit.autoCompactWindow from repo root when invoked from a subdirectory 428ms
   ✓ steps finish build-challenge shared findings (9)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 384ms
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 521ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 463ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (328 tests) 440ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 62604ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1303ms
   ✓ preserves the requested event for selected-workflow verification 441ms
   ✓ requires selected other-workflow success at the exact pushed head 1948ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1074ms
     ✓ saves the failed job count without the capstone job 419ms
     ✓ a CI selection keeps the failed job names, capstone left out 643ms
     ✓ filters branch and PR discovery by configured workflow and exact head 664ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1284ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1126ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1502ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1720ms
     ✓ checks the named repository base and fails closed on missing evidence 1039ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 416ms
     ✓ rejects MCP green runs from another workflow at the same head 477ms
     ✓ rejects MCP capstone jobs belonging to another run 583ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 661ms
     ✓ --fetch refreshes origin/<branch> before gating 544ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 447ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1091ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 452ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 630ms
     ✓ a failed re-trigger push names the cause in the log 335ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 806ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1316ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 523ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 498ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 649ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 542ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 849ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 657ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 379ms
     ✓ CLI: verdict JSON, body scan, exit codes 519ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 465ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1192ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 899ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 739ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 870ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 632ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 422ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 838ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 557ms
     ✓ --capstone-only --record writes no ship-merge-ci row while CI still running: exit in-progress is not a verdict 362ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1411ms
       ✓ a wait that runs out exits 11 and writes no ship-merge-ci row 501ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 452ms
       ✓ without --repo no call gains a --repo flag 363ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1620ms
     ✓ an unmoved head needs no CI wait: validated at the code head, nothing dispatched 375ms
   ✓ bkit runs context (21)
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 309ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 535ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 515ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 413ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 335ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1946ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 572ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 340ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 340ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 402ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 418ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 533ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 443ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 449ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 426ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (131 tests) 629ms
   ✓ buildSummary (38)
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 372ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-oKsTh3/architecture.md — skipping (expected exactly one start/end)

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained > prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained
[bkit] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-etbv4j/.agents/plugins/bkit/hooks.json: would remove "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.
[bkit] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-etbv4j/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained > does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained
[bkit] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-ZJ9MuV/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.Stop, a hook bkit now runs under SessionStart.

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

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a consumer hook beside a moved bkit hook is kept and not reported
[bkit] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-9bPnKC/.agents/plugins/bkit/hooks.json: removed "node .agents/plugins/bkit/hooks/bkit-rules.cjs" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson
[bkit] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-llvtQG/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.toString, a hook bkit now runs under SessionStart.
[bkit] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-llvtQG/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.constructor, a hook bkit now runs under SessionStart.
[bkit] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-llvtQG/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.__proto__, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name
[bkit] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-jZPvPH/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks
[bkit] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-2YWSOU/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

 ✓ .bkit/core/engine/install/write.test.ts (151 tests) 302ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 40191ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 392ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 390ms
     ✓ brand-new untracked ledger is staged and committed 385ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 319ms
     ✓ path containing a space is staged and committed 307ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 876ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 490ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 421ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 478ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 339ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 300ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 427ms
> [bkit] TRUNCATED HERE — 59 lines omitted. Dropped content was NOT read.
   ✓ bounded nonfatal publication (10)
     ✓ reserves new comment opportunity within total delivery budget 522ms
     ✓ contains preparation state lock and reconciliation exceptions 333ms
   ✓ progress inspection (11)
     ✓ seals unavailable or unstable representation evidence 392ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (125 tests) 14816ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
     ✓ audit proof accepts a body file in its own audit outbox folder and refuses one elsewhere 327ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1506ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 388ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 11841ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ review open settles a stale same-round rejected check when superseded by a fresh HEAD check 456ms
     ✓ review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact 545ms
     ✓ review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails 459ms
     ✓ review check flattens multiline why and run with oneLine and validates step and workflow identifiers 509ms
     ✓ review open for plan-review round 2 omits git diff and renders open, unsettled, and rejected findings with reasons 442ms
> [bkit] TRUNCATED HERE — 115 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 69 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 3831ms
   ✓ #1079 — syncAreaMap migration, reconciliation and recovery (21)
     ✓ retains recoverable originals after a partial write failure 487ms
     ✓ keeps non-semver tag citations when run from a linked worktree 540ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 114476ms
> [bkit] TRUNCATED HERE — 56 lines omitted. Dropped content was NOT read.
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 312ms
     ✓ fails with a fetch error when there is no origin to rebase onto 515ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 410ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 1677ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 922ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 610ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 1158ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 1786ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 2983ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 544ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 868ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 3706ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 1381ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (33 tests) 3277ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error 380ms
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 631ms
     ✓ checkStaleEvidence rejects leading-dash and empty sha without writing files and marks checks stale 415ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 934ms
> [bkit] TRUNCATED HERE — 1011 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 398 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 868ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1473ms
     ✓ runGit names ENOBUFS when output passes the limit 1374ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1359ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 436ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1068ms
   ✓ isManagedRun (1)
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs 408ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (294 tests) 383651ms
   ✓ bkit workflows start (22)
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 421ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1971ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 435ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 565ms
     ✓ writes no row when status.jsonl does not exist 321ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 387ms
     ✓ aborts a rebase only when one is in progress 814ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 988ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 698ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 742ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 783ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 600ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1032ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 705ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1733ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 501ms
     ✓ --max-exceeded says a handover is due without any sentinel 443ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 370ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 355ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 397ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 300ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1174ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1143ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 575ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 617ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 690ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 771ms
     ✓ skips an error file in the log folder that is a directory 625ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 648ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 674ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 716ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 384ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 365ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 410ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 346ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 415ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 328ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 395ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 787ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 325ms
     ✓ bkit workflows fail treats an empty --next-step as absent 303ms
     ✓ a debug run in SOAK mode always needs a handover 692ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1015ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1228ms
     ✓ workflows fail derives every closed-list cause and validates --cause 5654ms
   ✓ bkit workflows close (37)
     ✓ context peaks (9)
       ✓ records each agent type's peak from the closing Claude Code session 620ms
       ✓ counts subagents of an earlier chat the run's session rows name 649ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1429ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 611ms
       ✓ records no context block, and still closes, outside a Claude Code session 819ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1040ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 688ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 819ms
     ✓ records ending held and publish false on the workflow-done row 625ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 443ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 565ms
     ✓ an unwritable stats path is logged and never fails the close 552ms
     ✓ appends the completeness row before the workflow-done row 611ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 663ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 679ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1062ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 574ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 572ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1469ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 716ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 961ms
     ✓ --number without --outbox is a usage error 799ms
     ✓ --flush is ship only 336ms
   ✓ bkit workflows handover (62)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 745ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 520ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2505ms
     ✓ --flush with nothing to record commits and pushes nothing 1487ms
     ✓ --flush carries the named worktree's logs into the dev commit 2082ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2130ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2993ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3651ms
     ✓ closePr titles the PR by the record it carries 2750ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14650ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3678ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4133ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 4203ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2844ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2354ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2300ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2481ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3374ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13378ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2467ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2529ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1731ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1041ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 4805ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2676ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 4582ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2800ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2380ms
     ✓ a close that landed releases the lock 2822ms
     ✓ removes the worktree before it releases the lock 3237ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 2104ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1784ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 733ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 324ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 304ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1212ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 412ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 5360ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 4745ms
       ✓ a run closed by workflow-failed keeps no parked copy 4655ms
       ✓ a run closed by workflow-done keeps no parked copy 3405ms
       ✓ a FAILED run gets no row 3783ms
       ✓ a DONE run gets no row 3803ms
     ✓ failed handover from dev removes the record and keeps recorded paths 5346ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 437ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ --summary prints the file and keeps a copy in --outbox 1335ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 1186ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 402ms
     ✓ a folder outside the outbox sessions folder is kept 359ms
     ✓ without --session-dir prints no sessionRemoved 348ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 2399ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 980ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 2220ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 1203ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 2649ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 672ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 400ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 863ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 766ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 905ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 1361ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 69904ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 1206ms
     ✓ names each net-new and worsened finding in the log and the JSON 728ms
     ✓ fails on a net score rise with no net count change 640ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 766ms
     ✓ treats a net score at or below 0.001 as float noise 776ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 781ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 459ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 577ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 601ms
     ✓ exits 4 on a dropped net field instead of silently passing 558ms
     ✓ exits 4 on no summary instead of silently passing 499ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 7479ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1478ms
     ✓ a genuinely new finding fails the gate 1099ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1046ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 1036ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 482ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 474ms
     ✓ is a usage error when the commit cannot be read 469ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 548ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 599ms
     ✓ exits 1 naming the files outside, whatever the commit message says 767ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 1232ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 694ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 588ms
> [bkit] TRUNCATED HERE — 91 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 458ms
     ✓ refuses a code conflict and aborts the rebase on the spot 459ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 760ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 469ms
     ✓ produces byte-identical output to merge=union 1012ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 659ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 806ms
     ✓ refuses a lockfile whose regenerate command fails 651ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 993ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 978ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 545ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 749ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 795ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 930ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 709ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 658ms
       ✓ runs (0) with the landed path count once dev moved 1193ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 648ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 843ms
         ✓ compares with origin/dev when local dev is behind it 972ms
         ✓ names the ref it skipped on when local dev and origin/dev match 485ms
         ✓ errors (2) when --against is given as well 379ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 807ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 2079ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2488ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 558ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 718ms
     ✓ --mode=abort pushes when the branch has no open PR 593ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 488ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 620ms
     ✓ --open-pr carries the MCP answer and skips gh 636ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 805ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1247ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2447ms
     ✓ skip-ci HEAD on the replay is refused 869ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2059ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 636ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1203ms
     ✓ a fetch that fails exits 10 493ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 614ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 650ms
     ✓ scan-diff attributes deletion to its old test ins… 573ms
     ✓ scan-diff consumes each moved assertion once and … 693ms
     ✓ scan-diff does not match identical assertions fro… 554ms
     ✓ scan-diff does not match the same leaf test name … 565ms
     ✓ scan-diff does not match a same-named test with d… 675ms
     ✓ scan-diff does not match a same-named test with c… 604ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 590ms
     ✓ --paths with no match exits 1 513ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 478ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 745ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 706ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 553ms
     ✓ scan-diff ignores a removed comment in a test file 586ms
     ✓ scan-diff ignores an assertion moved within the file 665ms
     ✓ scan-diff still reports a removed assertion 520ms
     ✓ scan-diff reports an assertion re-added only outside the test file 487ms
     ✓ scan-diff finds an added pytest mark skip 517ms
     ✓ scan-diff finds an added unittest skip 617ms
     ✓ scan-diff finds an added bare skip call 575ms
     ✓ scan-diff ignores a quoted skip in a documentation file 667ms
     ✓ scan-diff ignores a marker literal in a non-test source file 609ms
     ✓ scan-diff ignores an assertion whose expectation changed 733ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 582ms
     ✓ scan-diff reports a deleted test file 678ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 615ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 4099ms
     ✓ publishes local code with a CI running head before bookkeeping 4880ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 5922ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3913ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2536ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 3759ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 4418ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2724ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3877ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2609ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 2191ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1260ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1090ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 960ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1819ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1595ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1238ms
     ✓ --merge-docs skips an empty bkit:generate script 1100ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 884ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1487ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1992ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1566ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1758ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1932ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 958ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 569ms
     ✓ exits 10 when the fetch fails 439ms
     ✓ refuses --merge-docs with --head, and an unknown --head 610ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1410ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1487ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1262ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1432ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1555ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1422ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1036ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1846ms
     ✓ a failed install stops ship (16) 1241ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1160ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 994ms
     ✓ exits 10 when the fetch fails 640ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 464ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 4300ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 3362ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 3265ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1872ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 6436ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 512ms
     ✓ reports undeclared and runs nothing with an empty script 790ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1090ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 817ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 626ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3875ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2718ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1369ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1333ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 779ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2181ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 927ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 907ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 332ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 688ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 710ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 421ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 378ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 418ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1466ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 469ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1422ms
     ✓ a refused dev push is logged, never fails the close 1387ms
     ✓ an unreachable remote is logged, never fails the close 424ms
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (22 tests) 974ms
stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > upgrades a file with no consumer drift (update action)
> [bkit] TRUNCATED HERE — 63 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 881ms
     ✓ counts files committed since --base 480ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 630ms
     ✓ runs nothing and exits 0 when no file changed 347ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 357ms
> [bkit] TRUNCATED HERE — 49 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 50 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1125ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1378ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 916ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1391ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 984ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 605ms
     ✓ runs the full gate for replayed debug code 1023ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1765ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1018ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1039ms
     ✓ a push that fails without a server answer is returned once, never retried 767ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1125ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 823ms
     ✓ lands from a clone whose fetch refspec omits dev 947ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 1077ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ takes owner/repo from gh when it answers 415ms
     ✓ counts commits behind origin/dev and the divergence age 313ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 414ms
   ✓ bkit repo info — where the wired tracker's issues live (12)
     ✓ prints the github progress and review states, defaults for a key left unset 357ms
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

 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 350ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 301ms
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 405ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 20ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (16 tests) 27ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (27 tests) 60ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 23ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 191ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 34ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 50ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 46ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 1588ms
   ✓ bkit setup protect-main — apply (5)
     ✓ PUTs the policy requiring the default capstone check 363ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 110ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 2280ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 665ms
     ✓ validates adapted legacy and fallback context through the same receipt path 308ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 19ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 37ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 70ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (3 tests) 13ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-cNUMEP/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8sT6QB/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8sT6QB/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8sT6QB/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8sT6QB/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8sT6QB/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8sT6QB/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8sT6QB/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8sT6QB/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8sT6QB/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8sT6QB/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Vv3Cgq/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Vv3Cgq/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Vv3Cgq/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Vv3Cgq/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Vv3Cgq/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Vv3Cgq/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Vv3Cgq/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Vv3Cgq/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Vv3Cgq/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Vv3Cgq/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Vv3Cgq/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rM3RA4/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rM3RA4/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rM3RA4/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rM3RA4/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rM3RA4/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rM3RA4/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rM3RA4/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rM3RA4/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rM3RA4/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rM3RA4/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-rM3RA4/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-F2nnOD/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-F2nnOD/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-F2nnOD/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-F2nnOD/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-F2nnOD/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-F2nnOD/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-F2nnOD/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-F2nnOD/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-F2nnOD/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-F2nnOD/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-v8cjde/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-v8cjde/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-v8cjde/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-v8cjde/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-v8cjde/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-v8cjde/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-v8cjde/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-v8cjde/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-v8cjde/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-v8cjde/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-v8cjde/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-v8cjde/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-v8cjde/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-v8cjde/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-v8cjde/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-v8cjde/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-v8cjde/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-v8cjde/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-v8cjde/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-v8cjde/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 704ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 80ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 26ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 1714ms
   ✓ isBkitOwnRepo() (9)
     ✓ is false for a nested repository with its own .git inside the checkout 303ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 72ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 35ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 11ms
 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 846ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 241ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 226ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 44ms
[feat/test 41cffaa] gate
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 10095ms
   ✓ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 609ms
     ✓ commits only a literal filename containing pathspec characters 1767ms
     ✓ all-months bookkeeping requires an explicit caller allowance 317ms
     ✓ subdirectory root checks HEAD ancestors relative to root 1349ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 358ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 5692ms
 ✓ .bkit/core/engine/render/trackers.test.ts (110 tests) 560ms
 ✓ .bkit/core/engine/render/models.test.ts (39 tests) 108ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (309 tests) 410ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 178ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 165ms
 ✓ .bkit/core/engine/render/parts.test.ts (11 tests) 1798ms
   ✓ shipped hook templates (7)
     ✓ every generated hook parses: node --check for JS, bash -n for shell 1388ms
     ✓ unrendered CJS guardrails templates exit non-zero and emit no allow JSON when run directly 340ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 318ms
   ✓ whole node_modules symlinks are confined to the read-only allowlist (4)
     ✓ tracked test files and scripts linking a whole node_modules folder equal the exact allowlist 309ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 266ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 642ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (18 tests) 2305ms
   ✓ the unit starter applies both worker limits only when budgeted 646ms
   ✓ template bkit-ci.yml, filled in (3)
     ✓ passes actionlint 424ms
   ✓ ship gate against the template's job names (2)
     ✓ refuses when the template's capstone job fails 719ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 2922ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 148ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 190ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 129ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 429ms
 ✓ .bkit/core/engine/audits/templates/context-templates.test.ts (92 tests) 1482ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (19 tests) 342ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (13 tests) 31ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 230ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 1052ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers reads the script's slots output and returns four workers on 10 local cores 343ms
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 679ms
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (31 tests) 38051ms
   ✓ verified incremental push gates (31)
     ✓ keeps the later failure when two full gates overlap on the same commit 1858ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1602ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 440ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2163ms
     ✓ does not fall back through a malformed later success receipt 864ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 607ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 740ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 991ms
     ✓ a gate that has not finished leaves no failed receipt 508ms
     ✓ the restore step leaves another worktree's .failed file alone 498ms
     ✓ a pending attempt whose process is gone is not treated as running 1880ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1928ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 928ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 987ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 1527ms
     ✓ requires proof even when the pushed increment changes no files 1026ms
     ✓ ignores malformed receipts 1169ms
     ✓ does not record a tracked tree 598ms
     ✓ does not record a untracked tree 485ms
     ✓ does not record a mutated tree 694ms
     ✓ does not record a committed tree 908ms
     ✓ records no proof for a failed gate or lighter gate 1477ms
     ✓ requires integration proof when integration is declared 2995ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 5197ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 1331ms
     ✓ invalidates proof when the gate definition changes 1386ms
     ✓ keeps whole-branch docs-only classification and rejects mixed argument modes 1027ms
     ✓ passes opts.env only to the gate child process without mutating process.env 1482ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 27ms
 ✓ .bkit/core/engine/audits/templates/context-github-ci-block.test.ts (4 tests) 5795ms
   ✓ GitHub selected-evidence context blocks (4)
     ✓ fetches pinned attempts without branch discovery and filters unpinned discovery 1762ms
     ✓ emits complete receipts only after all selected job logs succeed 2643ms
     ✓ ends pinned diffs at selected commits with ancestral same-workflow baselines 1386ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 14ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 330ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 17ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 23ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 572ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 27ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 275ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 6713ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 628ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 584ms
     ✓ follows summary cursors even when the first page is shorter than the limit 436ms
     ✓ reports excluded intervals as unread even when pagination finishes 343ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 397ms
     ✓ reports an unread remainder at the page cap 346ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 371ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 385ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 346ms
     ✓ follows summary cursors even when the first page is shorter than the limit 409ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 317ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 252ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 1906ms
   ✓ repoConfigFile (3)
     ✓ answers for the cwd, not an inherited GIT_DIR 363ms
   ✓ guardRepoConfig (6)
     ✓ fails a write from a test whose cwd is the checkout itself, and restores the old identity 414ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 15ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 217ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 19ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 22ms
(node:36631) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:36631) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:36631) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:36631) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 56ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 5226ms
   ✓ stepBase (7)
     ✓ returns the commit that holds the last step-done row 741ms
     ✓ with a step name returns the commit of the row before that step's latest row 568ms
     ✓ falls back to the run start commit, and null with no run 748ms
     ✓ returns the parentSha of an uncommitted row even after a later commit sweeps it in 499ms
     ✓ with no file on a feat/{FID} branch, picks that FID's run when another run is in progress 999ms
     ✓ skips a build-takeover row written inside the step it measures 846ms
     ✓ with no file on a branch that is not feat/{FID}, picks the run this branch started when another run is in progress 821ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 149ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 4278ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 4269ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 22ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 8ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 273ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 32ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 82ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 9ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 133ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 1254ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 406ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 486ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 14ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 22ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 29ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 45ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 28ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 14ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (4 tests) 17ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 1322ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 76ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 44ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 14ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1516ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 324ms
     ✓ limits execSync and execFileSync the same way 661ms
     ✓ stops a child that ignores SIGTERM at the remaining time 307ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 12ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 125ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 26ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 13ms
(node:23214) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:23214) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23214) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23214) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23214) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23214) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23214) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23214) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23214) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23214) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23214) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23214) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23214) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23214) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23214) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23214) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23214) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/ci-scripts.test.ts (30 tests) 32114ms
   ✓ unit slots and workers stay within the supplied budget 685ms
   ✓ CI without a lock uses the documented fallback and honours an override 1341ms
   ✓ bkit-check-dependency-audit (5)
     ✓ exits 1 on a missing acceptance, 0 when clean, and 1 on a report with no advisories 477ms
   ✓ shipped copy-and-own test files (6)
     ✓ ci/bkit-check-capstone.test.mjs passes when run on its own 797ms
     ✓ ci/bkit-check-dependency-audit.test.mjs passes when run on its own 348ms
     ✓ ci/bkit-test-awake.test.mjs passes when run on its own 21724ms
     ✓ ci/lanes/bkit-resolve-push-base.test.mjs passes when run on its own 2872ms
   ✓ bkit-check-capstone (10)
     ✓ passes its own copy-and-own test file (bkit's own copy) 533ms
   ✓ template verbose marker step (manual run) (4)
     ✓ verbose marker step writes VERBOSE_CI, TURBO_LOG_LEVEL and DEBUG to GITHUB_ENV for a [verbose ci] head commit 558ms
     ✓ verbose marker step writes nothing to GITHUB_ENV for a head commit without the marker 766ms
     ✓ verbose marker step writes the TURBO_LOG_LEVEL value the job-level env sets on a marked push 607ms
     ✓ verbose marker step fixture commits under a global git config that signs commits 706ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 170ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 11ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 41ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 17ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 9ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 14ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 11ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 3143ms
   ✓ featureBase and defaultRange (3)
     ✓ name the origin/dev meeting point when local dev has not moved 991ms
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 1245ms
     ✓ featureBase falls back to the origin/dev meeting point when local dev already contains HEAD 906ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (5 tests) 146ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 6ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 11ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 30364ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 22567ms
     ✓ every fence parses under zsh -n 7721ms

 Test Files  204 passed (204)
      Tests  10421 passed | 3 skipped (10424)
   Start at  12:11:53
   Duration  509.20s (tests 98%, import 1%, setup 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797732674287-72225-2312c6a6ac9d-0itW7P/reports/vitest-75501.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797732674287-72225-2312c6a6ac9d-0itW7P/reports/node-75498.xml .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-test-awake.test.mjs scripts/gate/bkit-gate-changed.test.mjs scripts/harvest/bkit-harvest.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
  ok   collects every event-keyed site with its job and step
  ok   collects the workflow-level concurrency block and steps whose first key is not name/uses
  ok   an unregistered site is reported missing
  ok   a registry row that no longer exists is stale
  ok   a row with an unknown decision or no reason is flagged
  ok   a registered, live, reasoned site is clean

6 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs (144.177ms)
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (258.791542ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (562.263166ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (483.375833ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (413.483042ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (827.022875ms)
    ✔ direct cancellation waits for SIGTERM cleanup (254.841875ms)
    ✔ shell cancellation waits for SIGTERM cleanup (403.455417ms)
    ✔ direct cancellation waits for SIGINT cleanup (414.328875ms)
    ✔ shell cancellation waits for SIGINT cleanup (550.069625ms)
    ✔ direct cancellation waits for SIGHUP cleanup (302.1995ms)
    ✔ shell cancellation waits for SIGHUP cleanup (610.1835ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (1300.5745ms)
    ✔ direct cancellation preserves a nested machine-lock owner (2263.294417ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1718.003375ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1816.950541ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (408.362209ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (1160.10125ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (160.729959ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (343.573584ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (217.735167ms)
  ✔ live-process (14213.03925ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (4157.55ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (10149.357416ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (674.068958ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (2440.783084ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (4051.825458ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (1174.284125ms)
    ✔ preserves arguments, output and nonzero exit status (616.463709ms)
    ✔ runs an entire shell chain and retains its failure (149.209458ms)
    ✔ reports a missing command as 127 (467.329542ms)
    ✔ requires a command (98.953416ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1552.77175ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (659.939ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (265.403458ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1617.007584ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1386.878208ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (62.157125ms)
    ✔ --hold-s and --grace-s need whole numbers (263.673083ms)
    ✔ holds a real macOS assertion only while the command runs (232.514958ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3118.941125ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4215.508292ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3668.289417ms)
  ✔ worker-pool (21696.524542ms)
  ✔ ships a command-scoped sleep prevention wrapper (117.524917ms)
✔ bkit-test-awake (21699.9305ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (255.568209ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (534.798667ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (474.674375ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (390.586334ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (812.811291ms)
    ✔ direct cancellation waits for SIGTERM cleanup (246.990167ms)
    ✔ shell cancellation waits for SIGTERM cleanup (371.924417ms)
    ✔ direct cancellation waits for SIGINT cleanup (266.671166ms)
    ✔ shell cancellation waits for SIGINT cleanup (566.160875ms)
    ✔ direct cancellation waits for SIGHUP cleanup (383.724042ms)
    ✔ shell cancellation waits for SIGHUP cleanup (388.527791ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (1381.251334ms)
    ✔ direct cancellation preserves a nested machine-lock owner (2413.064583ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1812.83225ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1902.85025ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (354.376834ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (1131.983875ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (181.108541ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (302.315708ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (195.728458ms)
  ✔ live-process (14115.114875ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (4293.257625ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (10095.309291ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (1257.6065ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (2089.577ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3881.89175ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (1246.45875ms)
    ✔ preserves arguments, output and nonzero exit status (635.208042ms)
    ✔ runs an entire shell chain and retains its failure (454.66ms)
    ✔ reports a missing command as 127 (276.730583ms)
    ✔ requires a command (252.272584ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1555.22325ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (547.982916ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (217.482834ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1558.819ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1406.583125ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (57.81025ms)
    ✔ --hold-s and --grace-s need whole numbers (263.333708ms)
    ✔ holds a real macOS assertion only while the command runs (212.378ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3049.221417ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4255.843292ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3665.831208ms)
  ✔ worker-pool (21828.357708ms)
  ✔ ships a command-scoped sleep prevention wrapper (109.586917ms)
✔ bkit-test-awake (21835.027208ms)
✔ format skips a changed symlink instead of failing on it (2080.484625ms)
✔ format still fails a changed regular file prettier would rewrite (3750.872167ms)
✔ passes the limit args to the node --test stage (3725.054458ms)
✔ a changed workflow or prompt file runs the text ceiling test (150845.164084ms)
✔ a deleted tracked prompt file runs the text ceiling test (62.469ms)
✔ a missing ceiling test file fails the named stage when a text path changed (46.822875ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (59.44125ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (47.231417ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (18.3605ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (984.168708ms)
✔ prose stage passes on a clean changed covered .md file (763.2445ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (563.417708ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (697.02475ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (3037.933583ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1169.194834ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1003.658125ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (5.068667ms)
bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (0.713458ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (1.469625ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (0.774834ms)
  ✔ modelFamily gives one name per model across hosts (0.450459ms)
  ✔ versionAt is null before the first recorded version (0.202ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (19.925041ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (220.839958ms)
  ✔ a second scan appends nothing when the chats are unchanged (2.004ms)
  ✔ a stored chat row without the split across runs is read again (4.7965ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (2.029209ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (3.346375ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (5.029ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (7.208334ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (3.734667ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (2.316791ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.237291ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (18.573792ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (54.393792ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (15.206084ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (13.401666ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.505666ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.637042ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (1.294667ms)
  ✔ splitRuns keeps a close step written after the end row in its run (6.033ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.302167ms)
  ✔ derives held from a workflow-done row ending held (0.080042ms)
  ✔ keeps a normal done run as done (23.384875ms)
  ✔ counts held runs in the workflow report (6.489791ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (55.111458ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (186.43325ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (6.809042ms)
  ✔ the plan shape report reads a group plan (3.586375ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.446375ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (201.262792ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (1.024833ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (1271.162667ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.284334ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (1.88425ms)
  ✔ plan marker and fence regexes are the TS parser's (0.903958ms)
  ✔ buildFacts keys verify rounds by group (0.812334ms)
  ✔ buildFacts still reads an old subPlan run (0.569875ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (6.396ms)
  ✔ planShape reads groups (1.333375ms)
  ✔ planShape still reads an old sub-plan run (0.915959ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (1.228084ms)
  ✔ validateTotals accepts every row the scans wrote (0.4945ms)
  ✔ validateTotals refuses each kind of mismatched total (13.897292ms)
  ✔ the writer skips a row that fails validateTotals and says why (0.776708ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (0.624375ms)
  ✔ a schema-2 chat row reads with context names (0.156291ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.538125ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.140375ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.131416ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.117834ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.531167ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (2.580791ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.609ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.704167ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.217375ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.389292ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (2.375375ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.219333ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.58375ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.070209ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.256375ms)
  ✔ a chat that started a workflow with no issue still counts as running it (1.434541ms)
  ✔ run usage splits one chat by turn time (1.647917ms)
  ✔ agent instance records context at turn 10 (0.521333ms)
  ✔ plan reads count full and partial (1.239833ms)
  ✔ run row records owner waits and stops (2.448666ms)
  ✔ MARK_ROWS is the engine's (1.022167ms)
  ✔ report shows per-run tokens and owner waits (1.9315ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (56.278041ms)
  ✔ writableRows skips a chat or run row missing a summary (9.045708ms)
  ✔ counts post-compaction .agents/rules.md re-reads beside compactions (2.640041ms)
  ✔ ignores non-read shell commands mentioning .agents/rules.md after compaction (0.680083ms)
  ✔ tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave (89.903417ms)
  ✔ the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them (174.025875ms)
  ✔ harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes (222.81625ms)
  ✔ the five-host fixture's Cursor and Antigravity reports change from the snapshot only by the subagent fold (297.583333ms)
  ✔ the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent (82.294208ms)
  ✔ shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module (5.458375ms)
  ✔ latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs (0.485916ms)
  ✔ renderReport outcomeBySha keys failed outcomes by normalized repo, workflow and time.start (1.542875ms)
  ✔ runRows isolates Object.prototype from __proto__ and constructor step names (1.459875ms)
  ✔ runCheck and renderReport keep failed outcome rows with time null separate from done runs sharing parentSha (2.381833ms)
✔ bkit-harvest (3647.536333ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (2054.964917ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (247.715125ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (1151.266875ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (618.675334ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (815.61075ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (1221.980584ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (1366.852125ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (634.868042ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (571.819834ms)
ℹ tests 198
ℹ suites 6
ℹ pass 198
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 169330.082167

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797732674287-72225-2312c6a6ac9d-0itW7P/reports/bats-5Fia4J tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..48
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 413 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 159 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 161 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 162 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 164 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 155 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 111 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 162 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 159 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 156 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 164 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 160 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 171 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 171 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 725 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 375 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 158 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 167 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 168 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 217 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 166 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 220 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 218 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 255 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 18 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 18 ms
ok 27 stub: the response selector is cleared before running its body # in 17 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 22 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 24 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 20 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 17 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 24 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 16 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 40 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 61 ms
ok 36 refresh builds the register from the staged files, not HEAD or unstaged edits # in 551 ms
ok 37 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 304 ms
ok 38 refresh drops a file deleted in the index from the build # in 249 ms
ok 39 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 302 ms
ok 40 a run replaces the text between the markers and leaves the text outside them unchanged # in 131 ms
ok 41 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 78 ms
ok 42 an absent doc is built from the starter # in 59 ms
ok 43 a doc with one marker stops the run and is not written # in 63 ms
ok 44 a doc with the markers out of order stops the run and is not written # in 65 ms
ok 45 a hand-written doc without markers stops the run and is not written # in 63 ms
ok 46 a marker named inside a sentence is not taken for a marker line # in 64 ms
ok 47 the sweep prints the summary line the lane greps for # in 298 ms
ok 48 the lane's grep pattern rejects output without the summary line # in 11 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/hooks/antigravity-hook-commands.integration.test.ts .bkit/core/engine/audits/hooks/claude-hook-commands.integration.test.ts .bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/agent-wording.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts .bkit/core/engine/audits/repo/readme-models.test.ts .bkit/core/engine/audits/repo/rules-sync.test.ts .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts .bkit/core/engine/audits/repo/vitest-corepack-cache.integration.test.ts .bkit/core/engine/audits/repo/vitest-test-lock.integration.test.ts .bkit/core/engine/audits/repo/vitest-test-lock.test.ts .bkit/core/engine/audits/templates/ci-scripts.test.ts .bkit/core/engine/audits/templates/compaction-parity.test.ts .bkit/core/engine/audits/templates/context-templates.test.ts .bkit/core/engine/audits/templates/disk-prune-worktrees.integration.test.ts .bkit/core/engine/audits/te … [bkit] line shortened, 12031 bytes dropped

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/context.md .agents/docs.md .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md .agents/plugins/bkit/agents/bkit-utility-update-decisions.md .agents/plugins/bkit/agents … [bkit] line shortened, 40293 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.agents/context.md --glob=.agents/docs.md --glob=.agents/rules.md --glob=.agents/skills.md --glob=.bkit/core/.agents/context.md --glob=.bkit/core/.agents/docs.md --glob=.bkit/core/.agents/rules.md --glob=.bkit/core/.bkit/README.md --glob=.bkit/core/.bkit/authoring.md --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/cloud.md --glob=.bkit/core/.bkit/comparison.md --glob=.bkit/core/.bkit/install.md --glob=.bkit/core/.bkit/jsonl.md --glob=.bkit/core/.bkit/pipeline.md --glob=.bkit/core/.bkit/prompts.md --glob=.bkit/core/.bkit/providers.md --glob=.bkit/core/.bkit/templates.md --glob=.bkit/core/.bkit/trackers.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/docs/templates/bkit-audit-accessibility.md --glob=.bkit/core/docs/templates/bkit-audit-adoption.md --glob=.bkit/core/docs/templates/bkit-audit-agents.md --glob=.bkit/core/docs/templates/bkit-audit-aio-seo.md --glob=.bkit/core/docs/templates/bkit-audit-analytics.md --glob=.bkit/core/docs/templates/bkit-audit-annotations.md --glob=.bkit/core/docs/templates/bkit-audit-app-performance.md --glob=.bkit/core/docs/templates/bkit-audit-app-store.md --glob=.bkit/core/docs/templates/bkit-audit-architecture.md --glob=.bkit/core/docs/templates/bkit-audit-ci-performance.md --glob=.bkit/core/docs/templates/bkit-audit-config.md --glob=.bkit/core/docs/templates/bkit-audit-cost.md --glob=.bkit/core/docs/templates/bkit-audit-coverage.md --glob=.bkit/core/docs/templates/bkit-audit-database.md --glob=.bkit/core/docs/templates/bkit-audit-dead-code.md --glob=.bkit/core/docs/templates/bkit-audit-deferrals.md --glob=.bkit/core/docs/templates/bkit-audit-dependencies.md --glob=.bkit/core/docs/templates/bkit-audit-documentation.md --glob=.bkit/core/docs/templates/bkit-audit-duplication.md --glob=.bkit/core/docs/templates/bkit-audit-failures.md --glob=.bkit/core/docs/templates/bkit-audit-flakes.md --glob=.bkit/core/docs/templates/bkit-audit-gates.md --glob=.bkit/core/docs/templates/bkit … [bkit] line shortened, 3962 bytes dropped

 .agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/prompts/bkit-design-generate.md
 42:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 3 warnings and 0 suggestions in 130 files.
passed: true
skipped: null
files: 130

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/985-install-settings-merge
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/985-install-settings-merge
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] 4 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 2005 of 4702 lines (179 KB of 491 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
