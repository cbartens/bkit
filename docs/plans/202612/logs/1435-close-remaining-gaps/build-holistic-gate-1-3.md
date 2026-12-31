
> @cbartens/bkit@6.4.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .bkit/README.md .bkit/cli.md .bkit/core/.bkit/README.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/repo/local-dev-reachability.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts .bkit/core/engine/audits/templates/templates.test.ts .bkit/core/engine/audits/workflows/close-squash.integration.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/checks/status-holes.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/launch.integration.test.ts .bkit/core/engine/commands/launch.ts .bkit/core/engine/commands/workflow/branches-sync.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/commands/workflow/local-dev.test.ts .bkit/core/engine/commands/workflow/local-dev.ts .bkit/core/engine/commands/workflow/progress.integration.test.ts .bkit/core/engine/commands/workflow/roadmap.test.ts .bkit/core/engine/commands/workflow/roadmap.ts .bkit/core/engine/commands/workflow/runs.test.ts .bk … [bkit] line shortened, 2244 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps

 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (450 tests) 1187ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (308 tests) 124973ms
   ✓ closed workflow runs do not supply a slop base to the full gate 887ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 670ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3501ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1324ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1017ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 445ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 463ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 451ms
     ✓ a log under the outbox is named main-checkout relative in the record 417ms
     ✓ a log small enough is copied whole: not clamped, raw null 340ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 314ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1054ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 386ms
     ✓ numbers runs within the workflow's active run and per step 1083ms
     ✓ tests run --file records the tested snapshot on its test-run row 459ms
     ✓ a FAIL test-run row records each failing case as file and name 442ms
     ✓ a PASS test-run row records no failed tests 1092ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 408ms
     ✓ preserves the formal result when local evidence capture is unavailable 1538ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 773ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1677ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 666ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 414ms
     ✓ the nothing-to-run row records the tested snapshot 497ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 452ms
     ✓ an empty selection whose raw log cannot be written records no PASS 468ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1445ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1119ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1770ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1284ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 790ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 785ms
     ✓ changed-since refuses a sha that names no commit 314ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 845ms
     ✓ a deleted file that no file mentions passes and the log says so 563ms
     ✓ a failed importer search runs the whole check 1032ms
     ✓ --changed-since=feature-base starts at the feature's start commit 986ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 906ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 1602ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 697ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 710ms
     ✓ a failing required push gate leaves the failed marker 734ms
     ✓ uncommitted code blocks the receipt until it is committed 1159ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 796ms
     ✓ only the required push gate records a receipt 900ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 1153ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 419ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 390ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 323ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 1162ms
     ✓ a planned test that passes is a vacuous gap, exit 1 1340ms
     ✓ a planned test absent from a loaded report is a missing gap 863ms
     ✓ a file that fails to load is a red of kind red-not-loaded 895ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 725ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 674ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 804ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 438ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1558ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 611ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 537ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 393ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 2323ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 1246ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1324ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 721ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1484ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 761ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 893ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1048ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 917ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 1051ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 474ms
       ✓ a resumed tests red skips a taken-over entry 1208ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 1303ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 1852ms
     ✓ green: a passed-accepted test is already landed, not a gap 1056ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 996ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 888ms
     ✓ green: --group audits only that group's tasks 569ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 870ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 1117ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 1318ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 1407ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 1417ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 667ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1247ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 702ms
     ✓ green: lists each gap kind, with the runner output 677ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1188ms
       ✓ green keeps an excepted existing test that fails as not-green 440ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 493ms
       ✓ green clears an exception-only task from a human commit 376ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 692ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 669ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 496ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 488ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1602ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 491ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 578ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 504ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 495ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 610ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1604ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 632ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 719ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 699ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 757ms
     ✓ within one run, a change after the red is touched even when it is committed 521ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 990ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 725ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 457ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 503ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 959ms
   ✓ Step 7 red-failure capture and red-replayed folding (5)
     ✓ captures scrubbed bounded failureMessage and failureDetail on tests red 598ms
     ✓ folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red 405ms
     ✓ invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs 400ms
     ✓ keeps unproved block-null test drifted and unproven when a sibling test in the same file clears as red-replayed 572ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > ignores unreadable Codex rollouts outside the run window unless the run names them
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > keeps an unreadable archived copy of a known Codex descendant in scope after close
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > A Codex rollout that cannot be read while listing makes the host's idle null
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > chatTimestamps returns null when a subagent chat of a single-host run cannot be read
[bkit-telemetry] chat file agent-1.jsonl not read: EACCES: permission denied, open 'agent-1.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > chatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps
[bkit-telemetry] chat file 22222222-3333-4444-5555-666666666666.jsonl not read: EACCES: permission denied, open '22222222-3333-4444-5555-666666666666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (151 tests) 15310ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 451ms
     ✓ counts deleted lines into changed 457ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 578ms
     ✓ is null when first is not an ancestor of last, or either is missing 404ms
   ✓ vitest.setup.ts host session isolation (3)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars, and points the Claude and Codex chat folders at an empty temp folder 5128ms
     ✓ vitest.setup.ts isolates HOME and XDG_DATA_HOME so Antigravity, OpenCode, and Cursor chat stores stay empty under real process ancestry 1700ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 1676ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 1076ms
   ✓ five-way time split helpers in run-facts (25)
     ✓ resets stale ownerRequired after clean retry, preserves it across malformed retries, and folds superseded test-proof rows by test key 530ms
     ✓ preserves verdictOwnerRequired across empty-body and unparsed-heading malformed retries 985ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (172 tests) 32421ms
   ✓ buildSummary (67)
     ✓ a manager-approved guard fix that changed a must-block case gives FAIL 1087ms
     ✓ a guard fix that names only a case file or the hook folder gives FAIL when a case went 4970ms
     ✓ a guard fix that names only a hook test no list knows gives FAIL when a line of it goes 819ms
     ✓ workflows summary keeps the guard FAIL after the build is started again 630ms
     ✓ workflows summary keeps the guard FAIL after debug is started again 904ms
     ✓ a newer owner answer to the same question ends the guard check of an earlier run 946ms
     ✓ an earlier manager answer whose reason alone names a guard file does not fail the next summary 557ms
     ✓ an owner answer to a different question with the same title keeps the guard check of an earlier run 653ms
     ✓ a guard fix approved before a restart is still checked when workflows start moved its question away 8522ms
     ✓ a guard fix that names the shell lexer gives FAIL when a case went 751ms
     ✓ an edit guard fix gives FAIL when a line of its test went 2267ms
     ✓ a guard fix gives FAIL when a line of a host's hook command test went 2529ms
     ✓ a guard fix gives FAIL when only the plan task of the question names the guard file and a case went 1161ms
     ✓ a guard fix that names a hook test without its folder gives FAIL when a case went 2243ms
     ✓ a guard fix that names a hook source no list names gives FAIL when a case went 2335ms
     ✓ the summary takes the guard files from the answer's row and not from the question's words 536ms
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 799ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (366 tests) 202588ms
   ✓ bkit decisions skip (9)
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 417ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 372ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 1057ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 500ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 406ms
     ✓ recommends Decide when the last round changed no source 446ms
     ✓ recommends Try again when the last round made progress 536ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 405ms
     ✓ Try again is offered for every base verdict 851ms
   ✓ decision provenance on new pauses (6)
     ✓ strict new recommendation checks preserve both historical pause layouts 626ms
     ✓ headless apply and record carry the step 400ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 569ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ an owner answer settles a pause whose automatic Stop stays listed 411ms
     ✓ a live-session apply --by=worker on a pause whose loop already took an automatic Stop asks instead of stopping again 388ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 1150ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 647ms
   ✓ bkit decisions route (29)
     ✓ decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps 2343ms
     ✓ decisions route recovers missing verification commits without an allowance or tick 1235ms
     ✓ route --rerun records Try again by owner with why rerun 398ms
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 420ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 602ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 545ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 635ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 537ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 555ms
     ✓ route --rerun refuses with exit 2 an old-layout pause whose only Gate: FAIL line is in an item body 351ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 456ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 601ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 624ms
     ✓ route --rerun refuses with exit 6 a red pause that gained a Source changed: header line after the check 640ms
     ✓ route --rerun refuses with exit 6 a pause no decision-counts row names 403ms
     ✓ a manager Try again at a used-up verify loop grants one more fix round 652ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 6699ms
     ✓ decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop 3235ms
     ✓ decisions counts --loop=fix words Q1 so yes accepts Try again when recommending a raised attempt 1959ms
     ✓ decisions counts does not promise a raised round that counters progress would run at normal 811ms
     ✓ decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds 9047ms
     ✓ decisions route grants a verify allowance for rounds that only restored loosened tests, and Try again gives exactly one more round 794ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 5325ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 5426ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 3528ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 3399ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1940ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 1523ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 4236ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 1351ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (4)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 800ms
     ✓ decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly 418ms
     ✓ decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round 620ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (10)
     ✓ decisions route grants build.challenge allowance, raises challenge limit, and routes to Step 11 on owner Try again for UNSETTLED 311ms
     ✓ decisions route routes to stop on UNSETTLED Stop and grants nothing headless 599ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 929ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 subStep 5 533ms
     ✓ decisions route follows the owner's recorded answer in a headless run 1030ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 1357ms
     ✓ decisions route stays idempotent and keeps route challenge when retried on an UNSETTLED pause after allowance-granted 343ms
     ✓ decisions route stops UNSETTLED when the routed pause lacks owner approval even if another pause matches continuedByOwner 393ms
     ✓ apply --by=manager refuses an owner-only pause and route still waits for the owner 489ms
     ✓ apply --by=manager refuses an owner-only pause and route still waits for the owner 450ms
   ✓ From: plan Decision Pause routing and deferral (9)
     ✓ routes a settled From: plan pause to build-plan-current 469ms
     ✓ decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision 1192ms
     ✓ refuses to route a From: plan pause answered Stop 346ms
     ✓ decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause 612ms
     ✓ decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl 420ms
     ✓ decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop 622ms
     ✓ refuses to route a From: plan pause answered Reject or marked rejected 746ms
     ✓ owner --answer=Fix now over an assumed Accept clears assumed without setting rejected: true 355ms
   ✓ bkit decisions apply --by=manager (61)
     ✓ apply --by=manager needs --step and --goal at step 6 385ms
     ✓ apply --by=manager refuses a reason that names the network allowlist 509ms
     ✓ apply --by=manager refuses a question or a reason that names .agents/context.md 359ms
     ✓ apply --by=manager run from the main checkout takes a MEDIUM challenge Accept on a worktree pause 363ms
     ✓ apply --by=manager refuses a question whose recorded answer already carries a fix task 325ms
     ✓ apply --by=manager takes a protected edit with both the owner's words and the link or neither 332ms
     ✓ apply --by=manager refuses .envrc, .env-prod, sentence-final .env, and backslash CI workflow paths 815ms
     ✓ apply --by=manager refuses Fix code not gates, exception-refused, and Fixable: false architectural blockers even when their prose mentions sensitive or protected files 397ms
     ✓ apply --by=manager refuses .envrc, sentence-punctuated .env, backslash CI workflow paths, and secrets files 1156ms
     ✓ apply --by=manager refuses ladder:, goal:, and non-owner docs/decisions.jsonl keys as --evidence 414ms
     ✓ apply --by=manager attaches words and evidence only to protected-edit questions in a multi-question pause 373ms
     ✓ apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses 543ms
     ✓ apply --by=manager refuses Sensitive files-titled Fix code not gates, exception-refused, or Fixable: false items and CHALLENGE overflow architectural findings mentioning protected files 581ms
     ✓ apply and record --by=manager refuse colon-, equals-, comma-, brace-, and slash-delimited .env and secrets paths 2095ms
     ✓ apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths 3466ms
     ✓ apply --by=manager refuses an answer with no runner-up 363ms
     ✓ apply --by=manager refuses a ruling-out step while another option is left 1828ms
     ✓ apply --by=manager refuses an answer that does not say what it overturns 325ms
     ✓ apply --by=manager writes the guard files that the question names onto its row 2844ms
     ✓ apply --by=manager refuses a guard fix when a must-block case changed or went 2424ms
     ✓ apply --by=manager accepts a guard fix that only adds must-block cases 757ms
     ✓ apply --by=manager refuses a guard fix with no must-block cases to compare 383ms
     ✓ apply --by=manager compares the cases when the question names only a case file or the hook folder 5695ms
     ✓ apply --by=manager refuses a guard fix when a line of shell-permissions.test.ts went 672ms
     ✓ apply --by=manager compares the cases when the question names shell-lex.js or a host deny list 1798ms
     ✓ apply --by=manager refuses a consumer's own hook when there are no must-block cases 3006ms
     ✓ apply --by=manager compares the cases when the question names the shell lexer 1914ms
     ✓ apply --by=manager refuses an edit guard fix when a line of its test went 6375ms
     ✓ apply --by=manager refuses a guard fix when a line of a host's hook command test went 5266ms
     ✓ apply --by=manager refuses a guard fix when a line of a hook test that no list names went 1506ms
     ✓ apply --by=manager compares the cases when the question names only a hook test that no list knows 1841ms
     ✓ apply --by=manager compares the cases on a plan review Accept that lists only a hook test 1526ms
     ✓ decisions record compares the cases when the question names only a hook test 1612ms
     ✓ apply --by=manager compares the cases when only the plan task of the question names a guard file 3795ms
     ✓ apply --by=manager compares the cases when the question names a hook test without its folder 5870ms
     ✓ apply --by=manager compares the cases when the question names a hook source that no list names 8278ms
     ✓ apply --by=manager keeps an unrelated question when a case of the branch changed, and refuses the guard task's 1066ms
     ✓ record --by=manager compares the cases for a hook source by any name and stores the guard files 4371ms
     ✓ apply --by=owner stores the guard files that the question names 550ms
   ✓ bkit decisions counts in a bound managed run (12)
     ✓ counts shows carried-out-decision Fix now eligibility for non-CI non-env Sensitive files items and owner only for CI or env items 343ms
     ✓ check prints the same handover show on resume 369ms
   ✓ bkit decisions counts in a linked worktree (1)
     ✓ counts in a linked worktree prints the owner command with the main checkout's bkit path 356ms
   ✓ bkit decisions record --workflow=debug --by=manager (15)
     ✓ enforces active managed run, owner-only evidence, and CI/env/secrets refusal before recording 393ms
     ✓ record --by=manager refuses a host permission or hook registration file 838ms
     ✓ record --by=manager tests the artifact as a path 344ms
     ✓ record --by=manager refuses an edit of the network allowlist 351ms
     ✓ record --by=manager refuses an edit of the mcp-servers block 310ms
     ✓ decisions record and apply --by=manager bind managedRunFor and evidence lookup to the target file checkout and refuse cross-repo, outside-checkout, and worktree-superseded owner decisions 510ms
     ✓ decisions record --workflow=debug --by=manager closes an open owner-pause with owner-answer by manager on success and leaves it open on refusal 368ms
     ✓ decisions record --workflow=debug --by=manager validates branch-local evidence against the worktree holding --file when run from the main checkout 446ms
     ✓ decisions record --workflow=debug --by=manager refuses non-Approve --chose values and CI or env paths in --chose 301ms
     ✓ decisions record --workflow=debug --by=manager rejects non-Approve choices and CI, env, or secrets paths in --chose 727ms
     ✓ apply and record --by=manager refuse docs/decisions.jsonl:line evidence pointing to agent-decided or superseded rows 673ms
     ✓ record --by=manager needs a runner-up and what it overturns 326ms
   ✓ UNPROVEN attended worker guard and verified manager closures (12)
     ✓ apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed) 744ms
     ✓ apply --by=manager closes live-verified history-equivalent UNPROVEN item with verified true, assumed false, proofRef, and Accept (verified) 316ms
     ✓ apply --by=manager refuses UNPROVEN Accept on missing-proof, verdict-not-equivalent, blob-drift, block-drift, file-hash-drift, and title-unparseable with exit 7 and canonical [bkit-decisions] diagnostics 1430ms
     ✓ mixed-batch UNPROVEN pause lets manager close provable item while refusing weakened or unprovable item atomically, keeping standalone runs owner-only, and counting managerVerifiedClosures 463ms
     ✓ decisions pending skips verified manager UNPROVEN closure applied via apply --by=manager while surfacing ordinary Accept (assumed) items for /bkit-ship 463ms
     ✓ decisions answers emits verified and proofRef when bound, flags verified manager UNPROVEN closure after marker removal, and keeps --by=owner available 420ms
     ✓ apply --by=manager verifies live UNPROVEN proof hashes from the decision file's linked-worktree root rather than ctx.cwd 365ms
     ✓ apply --by=manager refuses double-prefixed UNPROVEN Accept option without bypassing verifyUnprovenProofOnDisk containment or blob-drift checks 516ms
   ✓ PLAN_REVIEW sensitive-file authorization (5)
     ✓ owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits 803ms
     ✓ decisions answers, check, apply --by=worker and route resolve Plan: against the decision checkout root when build.plan.ask is false 386ms
     ✓ decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses 745ms
   ✓ the questionHash of a plan review answer (7)
     ✓ an owner Accept recorded before the sensitive-file list was written does not approve the rewritten question 346ms
     ✓ an owner Accept does not approve a PLAN_REVIEW list written after it 461ms
     ✓ decisions apply stores the questionHash of a plan review for owner, manager and worker answers 624ms
(node:97619) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 SIGHUP listeners added to [process]. MaxListeners is 10. Use emitter.setMaxListeners() to increase limit
(Use `node --trace-warnings ...` to show where the warning was created)
(node:97619) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 SIGINT listeners added to [process]. MaxListeners is 10. Use emitter.setMaxListeners() to increase limit
(node:97619) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 SIGTERM listeners added to [process]. MaxListeners is 10. Use emitter.setMaxListeners() to increase limit
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (359 tests) 241224ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 3288ms
   ✓ steps finish build-plan-tasks and build-plan-tests refuse --plan paths traversing or symlinked outside cwd 344ms
   ✓ steps finish build-plan-tasks without --plan refuses to read a symlinked or outside-checkout runPlanPath target 579ms
   ✓ steps finish CODE_STEPS guard escaping runPlanPath symlinks and refuse uncontained --plan on gaps-remediate 767ms
   ✓ steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout 479ms
   ✓ steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root 496ms
   ✓ reviewer repair paths (11)
     ✓ accepts section suffixes and ignores commented completion sections 327ms
   ✓ interrupted reviewer reports (7)
     ✓ repairs two unfinished siblings individually before recording the review 331ms
     ✓ re-asks for missing and empty reviewer reports without writing status 315ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 3351ms
     ✓ requires nonempty unfenced reviewer sections 488ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 419ms
     ✓ requires local evidence for the Build producer named by its clamp log 1270ms
     ✓ finishes validated CI evidence rounds without local clamp records 381ms
     ✓ finishes a CI round only with its own failed job count 539ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 342ms
     ✓ done --group writes group on the row 335ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 476ms
     ✓ carries extra fields, parsed as JSON when they are JSON 309ms
     ✓ reports a failed commit with exit 8 without writing the row 482ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 476ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 456ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 657ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 329ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 679ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 343ms
     ✓ --ref reads the status file as committed on that ref, not from disk 402ms
     ✓ --ref exits 3 when the ref does not carry the status file 370ms
     ✓ fails on a placeholder left in the artifact 306ms
     ✓ fails when the row's verdict differs from the artifact's 339ms
     ✓ fails when the row does not list the artifact, or carries another attempt 349ms
     ✓ fails on a missing artifact 340ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 359ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 479ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 302ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 702ms
     ✓ records each challenge finding's goal in the step row's snapshot 304ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 589ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 722ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 613ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 645ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 465ms
       ✓ keeps derived text out of comment bodies and commit descriptions 624ms
       ✓ requires copied evidence without reading it as authored content 314ms
       ✓ refuses missing and empty required copied evidence before a row is written 315ms
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 306ms
       ✓ a missing --derived-artifact is skipped and not recorded 324ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 359ms
     ✓ a true | false header field is true when any agent sets it true 464ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 487ms
     ✓ finishes debug-failure-remediate without a Strategy header 386ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 545ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 751ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 448ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 883ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 1151ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 878ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 1088ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1967ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 1707ms
     ✓ --post needs --number; without --post there is no tracker key 1264ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 374ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 735ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 526ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 396ms
     ✓ --attempt-of checks the row carries the derived counter 414ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 1119ms
     ✓ writeStepRow refuses when a recorded path changed 1277ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 611ms
     ✓ writeStepRow appends its commit sha to the record 1156ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1523ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (59)
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 9715ms
     ✓ steps finish refuses a third output from a successful graph refresh 1666ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 4483ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 2700ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 7654ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 573ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 1279ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 1392ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1722ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured 3002ms
       ✓ steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS 3017ms
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 3553ms
       ✓ steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1 2705ms
       ✓ steps finish records trend, tier, model, and effort on raised and normal fix-step rows 1629ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 482ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1337ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 1127ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 765ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 399ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1282ms
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 3245ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 557ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 684ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 974ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 829ms
     ✓ the tests step's finish passes its own group's and taken-over tests 1908ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 647ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 564ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 632ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 778ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 787ms
     ✓ the refusal names the recorded baseline to restore 679ms
     ✓ refuses a later code step that changes a BLOCKED change again 849ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 885ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1323ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 443ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 498ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 669ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 600ms
     ✓ the same contradicted finish run again adds no second task or row 742ms
     ✓ exit 11 adds a takeover while the owning task is open 564ms
     ✓ a mixed refusal names both tests and words the problem for each kind 647ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 738ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 606ms
     ✓ preserves the baseline blob in a legacy additive change record 542ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 1151ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 839ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 1213ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 1391ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 446ms
     ✓ reads None under ## CRITICAL as zero items 309ms
     ✓ counts only the Fixable gap lines under a verify gap-count line 407ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ re-asks bkit-build-plan-verify for a header-only report 320ms
     ✓ finishes a filled bkit-build-plan-verify report 388ms
     ✓ finishes a filled bkit-debug-failure-diagnose report 477ms
     ✓ finishes a filled bkit-ship-deferred-sweep report 523ms
     ✓ finishes a filled bkit-build-plan-current report 401ms
   ✓ bkit steps finish — a build code step makes the generated output current first (51)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 1495ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 2859ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes (8)
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
       ✓ number/no-workflows 955ms
       ✓ number/with-workflows 1007ms
     ✓ steps finish bounds generation and records timeout without committing 1416ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1392ms
     ✓ the gaps-remediate and holistic steps build the output too 2252ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 644ms
     ✓ a step that is not a code step never runs bkit:generate 617ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1601ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1648ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1594ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 305ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 753ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1362ms
     ✓ --commit=none does not run bkit:generate 321ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 931ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 770ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 964ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 834ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 892ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 926ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 821ms
     ✓ refuses steps done for build-plan-tests in the build workflow 307ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 798ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 485ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 693ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 716ms
   ✓ bkit steps finish — compaction advice (9)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1235ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1534ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1024ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 839ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 990ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 698ms
     ✓ steps finish fails before posting tracker comments or appending compaction-advice when installed raised pin is missing 376ms
   ✓ steps finish build-challenge shared findings (10)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 413ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence 303ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 588ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 338ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 304ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 310ms
> [bkit] TRUNCATED HERE — 73 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 512ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 484ms
     ✓ staging failure: exit 4 and no commit is created, no false success 437ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 486ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 509ms
> [bkit] TRUNCATED HERE — 70 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 356ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 310ms
       ✓ real appended decision revisions reach only their run summary after resume 933ms
(node:90877) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 SIGHUP listeners added to [process]. MaxListeners is 10. Use emitter.setMaxListeners() to increase limit
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1061ms
     ✓ a CI selection keeps the failed job names, capstone left out 495ms
     ✓ filters branch and PR discovery by configured workflow and exact head 522ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1289ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1413ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1171ms
     ✓ checks the named repository base and fails closed on missing evidence 506ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 349ms
     ✓ rejects MCP green runs from another workflow at the same head 320ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 512ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 760ms
     ✓ a failed re-trigger push names the cause in the log 506ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1106ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1665ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 778ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 434ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 778ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 656ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 313ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 882ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 1004ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 921ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 566ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 427ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 315ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 393ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 306ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 303ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 323ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 310ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 335ms
     ✓ debug: a timed_out test run is a failed run 335ms
     ✓ debug: a startup_failure test run is a failed run 320ms
     ✓ debug: a test run still in progress or cancelled is not returned 306ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 326ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 626ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 463ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 635ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 439ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 429ms
     ✓ --file and --step go together 326ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2445ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 500ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 528ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 440ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 526ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 545ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 494ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 504ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 453ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (131 tests) 30576ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 4797ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 4757ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 739ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress sums build-group-gate failures with loop verify and preserves legacy check/fix including build-failure-remediate 524ms
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 5442ms
     ✓ counters progress raises on repeats during closing or unknown after round one 2964ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 1835ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 2176ms
     ✓ counters progress keeps holistic completedRounds active-run scoped while resetting alreadyRaised after clean PASS 985ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match 505ms
     ✓ preserves untouched sibling block-hashed proofs while rejecting edited proven tests and checking whole-file hashes when block is null 305ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 522ms
     ✓ rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files 332ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 2158ms
     ✓ does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof 306ms
     ✓ round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks 432ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 478ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 2334ms
     ✓ does not flag stale receipts as omitted when a test reverted to a live red-replayed proof or drifted before a later apply pass 524ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 622ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 429ms
     ✓ fail --post drops bkit:question when adding bkit:failed 504ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 1744ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 625ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 862ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 4781ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 1730ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 409ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 3769ms
     ✓ waiting locates the feature build from main for ship and debug 1578ms
     ✓ waiting exits 0 for a completed or failed run 685ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 397ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 1217ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 1265ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 528ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 724ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 4992ms
     ✓ --flush with nothing to record commits and pushes nothing 1638ms
     ✓ --flush carries the named worktree's logs into the dev commit 4259ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 3439ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3918ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3698ms
     ✓ closePr titles the PR by the record it carries 4142ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 18311ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 4611ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 6284ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 5004ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3749ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3067ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3526ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3951ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 6255ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 17007ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 4990ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 4123ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
     ✓ --push on dev keeps a staged ledger in the checkout and names it 2275ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 4174ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 2097ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 2369ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 4446ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 2947ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 2610ms
     ✓ abort-mode --push on a feature branch emits localDev null 1284ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1951ms
     ✓ --push commits in the named worktree, not the checkout it runs from 948ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 5380ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 594ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 301ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1032ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 330ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2017ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2076ms
       ✓ a run closed by workflow-failed keeps no parked copy 1956ms
       ✓ a run closed by workflow-done keeps no parked copy 1818ms
       ✓ a FAILED run gets no row 1659ms
       ✓ a DONE run gets no row 1714ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1820ms
   ✓ bkit workflows input (10)
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 304ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1036ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 445ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 881ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 380ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1123ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 468ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 380ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 625ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 532ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 599ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 791ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 369ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 608ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1079ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 379ms
     ✓ challenge gate without --base sizes only the branch's own lines 477ms
   ✓ bkit challenge merge — shared findings integration (18)
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ invalidates missing corrupt and unsupported progress cache 572ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (154 tests) 41375ms
   ✓ tracker-workflow-labels and workflow-labels include bkit:question cleared at start and failure 797ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 624ms
   ✓ the corpus matches the instructions store (9)
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 468ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 813ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 318ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (238 tests) 115857ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 493ms
     ✓ refuses a code conflict and aborts the rebase on the spot 495ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 536ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 502ms
     ✓ produces byte-identical output to merge=union 1044ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 716ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 893ms
     ✓ refuses a lockfile whose regenerate command fails 600ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 936ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 873ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 522ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 595ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 733ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 889ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 511ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 345ms
       ✓ runs (0) with the landed path count once dev moved 679ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 360ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 481ms
         ✓ compares with origin/dev when local dev is behind it 925ms
         ✓ names the ref it skipped on when local dev and origin/dev match 593ms
         ✓ errors (2) when --against is given as well 591ms
   ✓ branches push (27)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1145ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1463ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2278ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 598ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 620ms
     ✓ --mode=abort pushes when the branch has no open PR 714ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 594ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 547ms
     ✓ --open-pr carries the MCP answer and skips gh 612ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1150ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1351ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2674ms
     ✓ skip-ci HEAD on the replay is refused 976ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2291ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 469ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 736ms
     ✓ a fetch that fails exits 10 316ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 399ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 399ms
     ✓ scan-diff attributes deletion to its old test ins… 420ms
     ✓ scan-diff consumes each moved assertion once and … 411ms
     ✓ scan-diff does not match identical assertions fro… 401ms
     ✓ scan-diff does not match the same leaf test name … 381ms
     ✓ scan-diff does not match a same-named test with d… 346ms
     ✓ scan-diff does not match a same-named test with c… 380ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 376ms
     ✓ --paths with no match exits 1 366ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 312ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 539ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 507ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 316ms
     ✓ scan-diff ignores a removed comment in a test file 313ms
     ✓ scan-diff ignores an assertion moved within the file 318ms
     ✓ scan-diff still reports a removed assertion 317ms
     ✓ scan-diff reports an assertion re-added only outside the test file 316ms
     ✓ scan-diff finds an added pytest mark skip 349ms
     ✓ scan-diff finds an added unittest skip 324ms
     ✓ scan-diff finds an added bare skip call 313ms
     ✓ scan-diff ignores a quoted skip in a documentation file 315ms
     ✓ scan-diff ignores a marker literal in a non-test source file 316ms
     ✓ scan-diff ignores an assertion whose expectation changed 330ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 346ms
     ✓ scan-diff reports a deleted test file 328ms
   ✓ branches force-build (9)
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 380ms
     ✓ reports undeclared and runs nothing with an empty script 352ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 427ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 534ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 394ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/checks/status-holes.test.ts (86 tests) 1525ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (130 tests) 146659ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2487ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 456ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 647ms
     ✓ writes no row when status.jsonl does not exist 406ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 390ms
     ✓ aborts a rebase only when one is in progress 917ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 847ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 784ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 1025ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 873ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 639ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 828ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 593ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1441ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 504ms
     ✓ --max-exceeded says a handover is due without any sentinel 437ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 411ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 371ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 420ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 309ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 371ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 328ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 321ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 312ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 374ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 311ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1671ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1793ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 870ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 780ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 862ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 787ms
     ✓ skips an error file in the log folder that is a directory 808ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 760ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 722ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 776ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 315ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 330ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 307ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 762ms
     ✓ a debug run in SOAK mode always needs a handover 510ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1025ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1119ms
     ✓ workflows fail derives every closed-list cause and validates --cause 5512ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 696ms
       ✓ counts subagents of an earlier chat the run's session rows name 693ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1363ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 662ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1508ms
       ✓ records no context block, and still closes, outside a Claude Code session 646ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 627ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 880ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 605ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 594ms
     ✓ records ending held and publish false on the workflow-done row 549ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 565ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 606ms
     ✓ an unwritable stats path is logged and never fails the close 568ms
     ✓ appends the completeness row before the workflow-done row 669ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 562ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 551ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 817ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 542ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 482ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1180ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 468ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 539ms
     ✓ --number without --outbox is a usage error 502ms
   ✓ bkit workflows close --flush (ship) (23)
     ✓ fast-forwards local dev after ship DONE and ends finalReturn with the line 2573ms
     ✓ a blocked local dev sync still exits 0 2660ms
     ✓ a failed frozen install after the fast-forward exits 0 and names the re-run 3351ms
     ✓ the ship close posts its comment before the local dev install runs 3507ms
     ✓ the ship close removes the worktree and releases the lock after the local dev install 2297ms
     ✓ a ship close whose comment step fails still removes the worktree and the lock after the sync 2430ms
     ✓ the ship close's comment file outlives the worktree 3221ms
     ✓ starts the detached min disk clean-up after the close 3293ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 4045ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1972ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1197ms
     ✓ a close that landed releases the lock 1782ms
     ✓ removes the worktree before it releases the lock 1832ms
> [bkit] TRUNCATED HERE — 121 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 1072 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 838 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 30582ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 419ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 451ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3029ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 766ms
     ✓ a genuinely new finding fails the gate 610ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 620ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 637ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 427ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 385ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 408ms
     ✓ --target=main refuses a change to an audit template's project section only 359ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2679ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1975ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 744ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1000ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 635ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2026ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 911ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 973ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ a host-made linked worktree holds the run 305ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1320ms
     ✓ runGit names ENOBUFS when output passes the limit 559ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 569ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1058ms
   ✓ managedRunFor (2)
     ✓ managedRunFor finds the marker from a linked worktree 319ms
> [bkit] TRUNCATED HERE — 93 lines omitted. Dropped content was NOT read.
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1740ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 410ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 738ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1372ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 437ms
> [bkit] TRUNCATED HERE — 77 lines omitted. Dropped content was NOT read.
     ✓ qualifies MCP merged PR facts against newer feature work without gh 408ms
   ✓ bkit prs merge (11)
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 538ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 384ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ ignores dev rulesets that require no checks 300ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 492ms
   ✓ bkit prs verbose-ci (4)
     ✓ strips the marker, with or without its bkit prefix 315ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (32 tests) 3748ms
   ✓ runTestFile (2)
     ✓ terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 1486ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (109 tests) 305ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (62 tests) 3598ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
   ✓ bkit-text-ceiling lower on the staged text (14)
     ✓ worktree lower preserves staged defaults and refuses increases 660ms
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 566ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 348ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 333ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ lower --worktree refuses before counting while a prompt file is unmerged 657ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 372ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1155ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ lower refuses git am -3 of a raise patch that already landed 2854ms
   ✓ bkit-text-ceiling on the rules file (7)
     ✓ check fails and lower refuses when the rules file is missing, naming it 504ms
     ✓ check fails on a record without a rules ceiling, and update adds one at the current total 415ms
     ✓ lower counts a staged edit to the rules file 600ms
     ✓ lower settles a merge between a record without a rules ceiling and one with it 1203ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 684ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1446ms
     ✓ a refused dev push is logged, never fails the close 2036ms
     ✓ an unreachable remote is logged, never fails the close 847ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 40015ms
   ✓ changedFiles (3)
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1145ms
     ✓ counts files committed since --base 977ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1327ms
     ✓ runs nothing and exits 0 when no file changed 800ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 531ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 1600ms
     ✓ publishes local code with a CI running head before bookkeeping 1865ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2434ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1707ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1387ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1642ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1044ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1045ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1621ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1044ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1000ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 614ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 665ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 394ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 973ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 863ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 676ms
     ✓ --merge-docs skips an empty bkit:generate script 569ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 505ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 692ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1032ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 841ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 939ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1161ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 701ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 360ms
     ✓ exits 10 when the fetch fails 323ms
     ✓ refuses --merge-docs with --head, and an unknown --head 363ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 938ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 797ms
     ✓ sync writes --sentinel under a linked folder inside the repository 747ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 806ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 902ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 892ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 714ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 966ms
     ✓ a failed install stops ship (16) 793ms
     ✓ names the command that shows local-only dev commits, and pushes nothing 768ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 672ms
     ✓ exits 10 when the fetch fails 496ms
     ✓ emits localDev and keeps exit 16 when the install fails 697ms
     ✓ ahead: reports the counts and no git pull --rebase advice 450ms
   ✓ shared landed comparison (7)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 391ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1707ms
     ✓ a failed fetch after the landing keeps exit 0 and reports localDev unavailable: fetch-failed 2229ms
     ✓ fast-forwards local dev to the fetched origin/dev tip and emits localDev 3000ms
     ✓ a runtime that cannot push dev emits localDev not-applicable 996ms
     ✓ a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false 1845ms
     ✓ the landPr fallback on a runtime that pushes dev emits localDev 2466ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1683ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 4527ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 3527ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2384ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1178ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 4556ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (23 tests) 2364ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 425ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 396ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 784ms
> [bkit] TRUNCATED HERE — 84 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 2605ms
     ✓ runs an audit template's project-section change through bkit:gate:min 2738ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 2649ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1074ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 2018ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1308ms
     ✓ runs the full gate for replayed debug code 1288ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 2597ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1290ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1562ms
     ✓ a push that fails without a server answer is returned once, never retried 978ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1397ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1011ms
     ✓ lands from a clone whose fetch refspec omits dev 1333ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 1238ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
   ✓ loops next emits executable gate flags and workflow pause discriminators 431ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 755ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 807ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 906ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 3567ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 1342ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 1875ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 4684ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 3032ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 2501ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 8321ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 13034ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 3247ms
   ✓ post-fix progress includes intermediate commits since the preceding step 6006ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 3412ms
   ✓ only tests pause early on stuck or worse progress 2805ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 757ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 421ms
     ✓ counts commits behind origin/dev and the divergence age 825ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 760ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 401ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ prints the upgrade advisory when the pin is older than the newest release 318ms
     ✓ stays quiet when the pin is current or ahead (the bkit repo's own dev) 447ms
     ✓ an unknown newest release (remembered registry failure) is null, never an error 375ms
     ✓ an unpinned repo reports nulls and asks no registry 340ms
   ✓ bkit repo preflight (4)
     ✓ warns and carries on (exit 0, no MCP route) when the gh api read fails 412ms
[feat/test a64fe6a] gate
 ✓ .bkit/core/engine/commands/workflow/runtime.test.ts (53 tests) 6988ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 48184ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 3715ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2903ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 324ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 347ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2417ms
     ✓ does not fall back through a malformed later success receipt 1248ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 840ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1018ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1006ms
     ✓ a gate that has not finished leaves no failed receipt 705ms
     ✓ the restore step leaves another worktree's .failed file alone 610ms
     ✓ a pending attempt whose process is gone is not treated as running 2111ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 2012ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 860ms
     ✓ does not record a committed tree 585ms
     ✓ records no proof for a failed gate or lighter gate 1190ms
     ✓ requires integration proof when integration is declared 1419ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 3288ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ ahead: reports the count and a manual step, keeps local commits 628ms
     ✓ divergent: reports both counts and never moves 1059ms
     ✓ a failed fetch reports unavailable: fetch-failed 388ms
     ✓ an open close PR reports pending and fetches nothing 855ms
     ✓ not-applicable for a runtime that cannot push dev and for a clone without local dev 1289ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ an edit to an unrelated file still fast-forwards and keeps the edit 1380ms
     ✓ a staged change to an unrelated file still fast-forwards and keeps the index 1105ms
     ✓ a failed frozen install keeps fast-forwarded and names the re-run 1316ms
     ✓ an exception inside the sync reports unavailable: internal and does not throw 749ms
     ✓ the routine debug-on-dev wording counts the run's replayed commits 964ms
     ✓ the routine failure-handover wording for edited-files 1094ms
     ✓ two concurrent syncs in one clone end level and never move dev backwards 2387ms
     ✓ an index lock in the main checkout logs git's own error text and reports blocked: git-refused 1074ms
     ✓ an edit in the way logs git's error text with the file name and reports blocked: edited-files 979ms
     ✓ an unstaged deletion of a file the update changes reports blocked: edited-files and stays deleted 1892ms
     ✓ a folder replaced by a link keeps the link when the update changes a file of that folder 1498ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] [dry-run] antigravity: .agents/plugins/bkit/plugin.json
[test] [dry-run] antigravity: GEMINI.md
[test] [dry-run] antigravity: .agents/plugins/bkit/hooks.json
[test] [dry-run] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] [dry-run] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] [dry-run] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] [dry-run] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

 ✓ .bkit/core/engine/checks/before/index.test.ts (26 tests) 819ms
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
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored; its keys are in .agents/plugins/bkit/.env.bkit-cloud)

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
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored; its keys are in .agents/plugins/bkit/.env.bkit-cloud)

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
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored; its keys are in .agents/plugins/bkit/.env.bkit-cloud)

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (14 tests) 1487ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798724072716.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798724072719.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798724072720.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1798724072730.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 29ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (18 tests) 1258ms
   ✓ the unit starter applies both worker limits only when budgeted 375ms
   ✓ template bkit-ci.yml, filled in (3)
     ✓ passes actionlint 321ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (53 tests) 1424ms
 ✓ .bkit/core/engine/ledgers/journal.test.ts (20 tests) 684ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (17 tests) 644ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 559ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (28 tests) 93ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 159ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (14 tests) 62ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 91ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 580ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 41ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (30 tests) 2607ms
   ✓ tipsBase (4)
     ✓ returns the main checkout from a worktree, not the worktree 320ms
     ✓ returns the worktree's top level when the main repo is bare, never the bare repo's parent 448ms
   ✓ tipsText pending plan reviews (2)
     ✓ tipsText merges worktree and main-checkout pending plan reviews and tolerates malformed status.jsonl and null tipsBase 1096ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 30ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (6 tests) 13ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 451ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 67ms
(node:60206) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:60206) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:60206) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:60206) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:60206) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:60206) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:60206) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:60206) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:60206) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:60206) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:60206) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:60206) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:60206) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:60206) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:60206) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:60206) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:60206) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/ci-scripts.test.ts (30 tests) 31278ms
   ✓ unit slots and workers stay within the supplied budget 576ms
   ✓ CI without a lock uses the documented fallback and honours an override 629ms
   ✓ bkit-check-dependency-audit (5)
     ✓ exits 1 on a missing acceptance, 0 when clean, and 1 on a report with no advisories 342ms
   ✓ shipped copy-and-own test files (6)
     ✓ ci/bkit-check-capstone.test.mjs passes when run on its own 599ms
     ✓ ci/bkit-test-awake.test.mjs passes when run on its own 23326ms
     ✓ ci/lanes/bkit-resolve-push-base.test.mjs passes when run on its own 3143ms
   ✓ bkit-check-capstone (10)
     ✓ passes its own copy-and-own test file (bkit's own copy) 380ms
   ✓ template verbose marker step (manual run) (4)
     ✓ verbose marker step writes VERBOSE_CI, TURBO_LOG_LEVEL and DEBUG to GITHUB_ENV for a [verbose ci] head commit 351ms
     ✓ verbose marker step writes nothing to GITHUB_ENV for a head commit without the marker 405ms
     ✓ verbose marker step writes the TURBO_LOG_LEVEL value the job-level env sets on a marked push 497ms
     ✓ verbose marker step fixture commits under a global git config that signs commits 455ms
 ✓ .bkit/core/engine/audits/repo/local-dev-reachability.test.ts (2 tests) 4019ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 101ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 565ms
 ✓ .bkit/core/engine/audits/templates/context-github-ci-block.test.ts (4 tests) 5158ms
   ✓ GitHub selected-evidence context blocks (4)
     ✓ fetches pinned attempts without branch discovery and filters unpinned discovery 1912ms
     ✓ emits complete receipts only after all selected job logs succeed 2194ms
     ✓ ends pinned diffs at selected commits with ancestral same-workflow baselines 1048ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 3053ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 1320ms
     ✓ validates adapted legacy and fallback context through the same receipt path 412ms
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
[bkit] write: .claude/agents/bkit-build-test-proof.md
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
[bkit] write: .claude/agents/bkit-build-plan-gaps-remediate-raised.md
[bkit] write: .claude/agents/bkit-debug-failure-diagnose-raised.md

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 133ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (14 tests) 796ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 44ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 10696ms
   ✓ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 818ms
     ✓ commits only a literal filename containing pathspec characters 2337ms
     ✓ all-months bookkeeping requires an explicit caller allowance 363ms
     ✓ subdirectory root checks HEAD ancestors relative to root 2330ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 400ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 4443ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 24ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 1972ms
   ✓ bkit setup protect-main — apply (5)
     ✓ PUTs the policy requiring the default capstone check 460ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 15ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (14 tests) 180ms
 ✓ .bkit/core/engine/commands/workflow/test-identity.test.ts (6 tests) 1526ms
   ✓ blobText (2)
     ✓ blobText returns null when git output is cut and git still exits 0 1330ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 44ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 110ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-GoNklH/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9ys2zD/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9ys2zD/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9ys2zD/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9ys2zD/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9ys2zD/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9ys2zD/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9ys2zD/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9ys2zD/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9ys2zD/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9ys2zD/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zTIj2m/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zTIj2m/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zTIj2m/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zTIj2m/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zTIj2m/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zTIj2m/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zTIj2m/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zTIj2m/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zTIj2m/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zTIj2m/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zTIj2m/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yggNtd/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yggNtd/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yggNtd/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yggNtd/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yggNtd/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yggNtd/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yggNtd/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yggNtd/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yggNtd/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yggNtd/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yggNtd/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-beYznZ/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-beYznZ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-beYznZ/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-beYznZ/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-beYznZ/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-beYznZ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-beYznZ/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-beYznZ/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-beYznZ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-beYznZ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 1046ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers reads the script's slots output and returns four workers on 10 local cores 308ms
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 712ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-To8T52/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-To8T52/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-To8T52/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-To8T52/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-To8T52/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-To8T52/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-To8T52/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-To8T52/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-To8T52/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-To8T52/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-To8T52/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-To8T52/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-To8T52/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-To8T52/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-To8T52/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-To8T52/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-To8T52/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-To8T52/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-To8T52/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-To8T52/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 773ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 32ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (26 tests) 50ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 50ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 28ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 1565ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 53ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (9 tests) 17ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 149ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 223ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 134ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 18ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 285ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 20ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 17ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 211ms
 ✓ .bkit/core/engine/render/parts.test.ts (11 tests) 1250ms
   ✓ shipped hook templates (7)
     ✓ every generated hook parses: node --check for JS, bash -n for shell 1009ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 12ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 117ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 1590ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/language-server-switch.test.ts (4 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (6 tests) 44ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 5674ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 563ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 412ms
     ✓ follows summary cursors even when the first page is shorter than the limit 408ms
     ✓ reports excluded intervals as unread even when pagination finishes 301ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 330ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ follows summary cursors even when the first page is shorter than the limit 331ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 316ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 34ms
(node:99955) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:99955) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:99955) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:99955) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 51ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 146ms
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

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > holds the domains list and nothing else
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (10 tests) 30ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 2829ms
   ✓ stepBase (7)
     ✓ returns the commit that holds the last step-done row 463ms
     ✓ with a step name returns the commit of the row before that step's latest row 427ms
     ✓ falls back to the run start commit, and null with no run 364ms
     ✓ with no file on a feat/{FID} branch, picks that FID's run when another run is in progress 427ms
     ✓ skips a build-takeover row written inside the step it measures 450ms
     ✓ with no file on a branch that is not feat/{FID}, picks the run this branch started when another run is in progress 459ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 201ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 26ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 8ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 42ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 80ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 67ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 1019ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 367ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 379ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 13ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 11ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 18ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 22ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 23ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 3174ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 3164ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 21ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 11ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 35ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 31ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 1181ms
   ✓ documented read-only ledger helper (11)
     ✓ keeps numeric winners, later ties and implicit ACTIVE rows before filtering 474ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 79ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 20ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1429ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 308ms
     ✓ limits execSync and execFileSync the same way 607ms
     ✓ stops a child that ignores SIGTERM at the remaining time 303ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 9ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 106ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 123ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 28ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 1228ms
   ✓ featureBase and defaultRange (3)
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 613ms
     ✓ featureBase falls back to the origin/dev meeting point when local dev already contains HEAD 336ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 8ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 9548ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 5277ms
     ✓ every fence parses under zsh -n 4216ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 6ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 11ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 32ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 8ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 10ms
 ✓ .bkit/core/engine/shared/decision-order.test.ts (4 tests) 7ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 12ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 5ms

 Test Files  213 passed (213)
      Tests  11490 passed | 3 skipped (11493)
   Start at  23:24:35
   Duration  624.26s (tests 98%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798723473932-85015-c1e7309716f8-uLHdGb/reports/vitest-88899.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798723473932-85015-c1e7309716f8-uLHdGb/reports/node-88579.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (82.503667ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (79.577417ms)
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (97.192792ms)
✔ changed gate executes selected checks and propagates failures (1298.516209ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (345.252708ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (99.695292ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (72.751291ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (232.857541ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (140.478292ms)
✔ format skips a changed symlink instead of failing on it (748.910542ms)
✔ format still fails a changed regular file prettier would rewrite (726.040625ms)
✔ passes the limit args to the node --test stage (1003.049666ms)
✔ a changed workflow or prompt file runs the text ceiling test (118781.826958ms)
✔ a changed or deleted rules master runs the text ceiling test (87.110792ms)
✔ a deleted tracked prompt file runs the text ceiling test (62.426959ms)
✔ a missing ceiling test file fails the named stage when a text path changed (50.404417ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (64.946667ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (65.861833ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (39.836417ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1444.592459ms)
✔ prose stage passes on a clean changed covered .md file (1430.167709ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (765.272833ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (838.876208ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (6251.010083ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (3374.998542ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (3840.82375ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (14.232334ms)
✔ the gate ends with an error when git's list of tracked files is cut (596.784625ms)
✔ the gate ends with an error when git's list of deleted ceiling files is cut (590.376542ms)
✔ the gate fails its named stage when git grep's list of tests is cut (727.767417ms)
✔ the template gate fails its named stage when git grep's list of tests is cut (353.046042ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (687.51275ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (83.789209ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (403.54425ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (215.5975ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (224.624375ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (200.963125ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (287.366458ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (237.501167ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (239.1455ms)
ℹ tests 40
ℹ suites 0
ℹ pass 40
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 144313.194208

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798723473932-85015-c1e7309716f8-uLHdGb/reports/bats-X6EYA0 tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..46
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 548 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 351 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 467 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 428 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 423 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 361 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 321 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 397 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 366 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 475 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 335 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 354 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 538 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 382 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 1453 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 1146 ms
ok 17 says nothing about the network list # in 401 ms
ok 18 stub: a response script keeps argv and exit status through the stable executable # in 108 ms
ok 19 stub: a missing response script fails instead of using the normal fixtures # in 70 ms
ok 20 stub: the response selector is cleared before running its body # in 46 ms
ok 21 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 97 ms
ok 22 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 81 ms
ok 23 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 45 ms
ok 24 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 47 ms
ok 25 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 65 ms
ok 26 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 27 ms
ok 27 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 68 ms
ok 28 stub: --paginate emits one document per page; --slurp collapses them into an array # in 234 ms
ok 29 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 920 ms
ok 30 worktree refresh preserves staged defaults and writes only graph documents # in 1127 ms
ok 31 refresh builds the register from the staged files, not HEAD or unstaged edits # in 365 ms
ok 32 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 377 ms
ok 33 refresh replaces a damaged saved graph with the one it built, so the next check starts from it # in 545 ms
ok 34 refresh drops a file deleted in the index from the build # in 251 ms
ok 35 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 288 ms
ok 36 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 201 ms
ok 37 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 307 ms
ok 38 a run replaces the text between the markers and leaves the text outside them unchanged # in 169 ms
ok 39 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 190 ms
ok 40 an absent doc is built from the starter # in 112 ms
ok 41 a doc with one marker stops the run and is not written # in 133 ms
ok 42 a doc with the markers out of order stops the run and is not written # in 191 ms
ok 43 a hand-written doc without markers stops the run and is not written # in 170 ms
ok 44 a marker named inside a sentence is not taken for a marker line # in 191 ms
ok 45 the sweep prints the summary line the lane greps for # in 844 ms
ok 46 the lane's grep pattern rejects output without the summary line # in 34 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/repo/local-dev-reachability.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts .bkit/core/engine/audits/templates/templates.test.ts .bkit/core/engine/audits/workflows/close-squash.integration.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/checks/status-holes.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/launch.integration.test.ts .bkit/core/engine/commands/launch.ts .bkit/core/engine/commands/workflow/branches-sync.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/commands/workflow/local-dev.test.ts .bkit/core/engine/commands/workflow/local-dev.ts .bkit/core/engine/commands/workflow/progress.integration.test.ts .bkit/core/engine/commands/workflow/roadmap.test.ts .bkit/core/engine/commands/workflow/roadmap.ts .bkit/core/engine/commands/workflow/runs.test.ts .bkit/core/engine/commands/workflow/runs.ts .bkit/core/engine/commands/workflow/step-table.test.ts .bkit/core/engine/commands/workflow/step-table.ts .bkit/core/engine/commands/workflow/workflows-close.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/commands/workflow/worktrees.integration.test.ts .bkit/core/engine/commands/workflow/worktrees.test.ts .bkit/core/engine/commands/workflow/worktrees.ts .bkit/core/engine/shared/timeouts.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .bkit/README.md .bkit/cli.md .bkit/core/.bkit/README.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/repo/local-dev-reachability.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts .bkit/core/engine/audits/templates/templates.test.ts .bkit/core/engine/audits/workflows/close-squash.integration.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/checks/status-holes.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/launch.integration.test.ts .bkit/core/engine/commands/launch.ts .bkit/core/engine/commands/workflow/branches-sync.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/commands/workflow/local-dev.test.ts .bkit/core/engine/commands/workflow/local-dev.ts .bkit/core/engine/commands/workflow/progress.integration.test.ts .bkit/core/engine/commands/workflow/roadmap.test.ts .bkit/core/engine/commands/workflow/roadmap.ts .bkit/core/engine/commands/workflow/runs.test.ts .bkit/core/engine/commands/workflow/runs … [bkit] line shortened, 1851 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.bkit/core/.bkit/README.md --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/pipeline.md --glob=.bkit/core/.bkit/providers.md --glob=.bkit/core/.bkit/templates.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/workflows/bkit-build.md --glob=.bkit/core/workflows/bkit-debug.md --glob=.bkit/core/workflows/bkit-design.md --glob=.bkit/core/workflows/bkit-plan.md --glob=.bkit/core/workflows/bkit-ship.md --glob=.bkit/templates/docs/testing.md --glob=DETAILS.md --glob=docs/capabilities.md --glob=docs/deployments.md --glob=docs/observability.md --glob=docs/security.md --glob=docs/testing.md
✔ 0 errors, 0 warnings and 0 suggestions in 18 files.
passed: true
skipped: null
files: 18

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.4.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.4.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.4.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps
> bkit ci slop

[bkit-ci] base ac73f968d270ed16cdf55efafd33ec8954ee7452 (ac73f968d270ed16cdf55efafd33ec8954ee7452) vs working tree
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: ac73f968d270ed16cdf55efafd33ec8954ee7452
base: ac73f968d270ed16cdf55efafd33ec8954ee7452
added: 0
resolved: 0
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

[bkit:gate:changed] instructions: tsx .bkit/core/engine/tools/instructions.ts

[bkit:gate:changed] mirror: bkit check
[bkit-check] Running in check (dry-run) mode
[bkit-check] [dry-run] Running core payload pass
[bkit-check] [dry-run] Running bkit docs pass
[bkit-check] [dry-run] Running template copies pass
[bkit-check] 0 write(s) would occur.
[bkit] What's new in v6.4.0: [6.4.0] — 2026-12-29
Added, Changed, Fixed, Upgrade Notes

==========================================================
bkit advisories
==========================================================

13 finding(s) — 0 blocker, 13 advisory.

INSTRUCTIONS FOR AN AI AGENT — copy this file (or specific items) into a coding assistant to apply each item. Each ACTION is self-contained.

--- 1/13 [advisory] plan-task-markers-missing ---
Detect: 3 plans have no task markers and will be converted to group and task blocks on the next `/bkit-build` of their FID: `docs/plans/202610/504-example-project-plan.md`, `docs/plans/202610/650-workflows-prompt-alone-plan.md`, `docs/plans/202610/651-sops-env-backup-plan.md`.
Action: Nothing to do by hand: this matters only for builds still to run, and plans of shipped FIDs are not listed.

--- 2/13 [advisory] cursor-gui-isolation ---
Detect: Cursor's MCP token placeholders (${BKIT_GH_TOKEN}, …) resolve from process.env. Dock/Finder-launched Cursor does not inherit the login-shell / direnv env.
Action: [cursor] Use `bkit cursor` to launch Cursor — it execs the binary directly with .bkit/.env merged into the environment so MCP tokens resolve correctly. Quit Cursor first (a running instance will not see the new env). Alternative: `launchctl setenv BKIT_GH_TOKEN "$BKIT_GH_TOKEN"` (session-scoped; must re-run after reboot) then relaunch from Dock.

--- 3/13 [advisory] opencode-setup ---
Detect: opencode host installed (provider: anthropic). The opencode CLI and your provider credentials are required before running agents.
Action: opencode setup for provider "anthropic":

  1. Direct provider "anthropic". Create an API key at https://console.anthropic.com/settings/keys, or skip step 2 and connect your account with `opencode auth login`. OpenCode uses a connected account before the key.
  2. Set BKIT_ANTHROPIC_API_KEY in your environment / .bkit/.env:
     BKIT_ANTHROPIC_API_KEY=<your-api-key>
  3. Built-in provider (no npm/baseURL). Models are referenced as anthropic/<id>.
  3. Launch opencode: `opencode` (CLI, reads .opencode/opencode.json automatically), or
     `bkit opencode` to launch the desktop app with .bkit/.env merged into its environment.
     macOS GUI apps launched from the Dock/Finder do not inherit the login-shell / direnv
     env — {env:KEY} placeholders in opencode.json resolve empty without this. Quit the
     running app first (a running instance ignores the new env).
  4. Model IDs: every provider (openrouter, ollama, opencode-zen, opencode-go, anthropic, openai, google) installs ready-to-run curated per-agent pins. Re-pin any agent via .bkit/prompts.md § Model Overrides or by probing the provider's live /v1/models — see .bkit/providers.md § Provider models. NOTE: every ollama pin (deepseek-v4.1-flash:1214) needs a paid Ollama plan. opencode-go pins (deepseek-v4.1-flash, gemini-4-argon) — prefer pins that stay within the Go 5h usage window; opencode-zen pins are existence-validated via models.dev (the /zen/v1/models REST probe cannot see Go-only models — models.dev is the source of truth).
  5. Verify with: `bkit doctor` (credentials + tools) and `bkit status` (installed hosts + providers).

--- 4/13 [advisory] codex-setup ---
Detect: codex host installed (.codex/agents + .agents/skills/bkit-*).
Action: Four things that differ from the other hosts:
1. TRUST THE LAYER. Codex loads project-local hooks only once the `.codex/` layer is trusted. Until then GateGuard and ReadGuard are installed and never fire.
2. Workflows are SKILLS here, not slash commands: invoke `$bkit-design`, not `/bkit-design`.
3. Per-agent `tools:` is NOT enforced. Codex has no tool allowlist, so every agent gets the full built-in tool set. See .bkit/providers.md.
4. SHELL READS OF SECRET FILES. Private-key shell reads are configured to deny, not verified on a real Codex host: a command that prints a private key's content or sends it off the machine (`cat`, `head`, `grep`, `dd if=`, `git show HEAD:key.pem`, `openssl rsa -in`, `curl -d @key.pem`, `scp key.pem host:`) for `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519`, `*.pem`, `*.p12`, `*.pfx` or `*.key`, or for a glob that can match one (`~/.ssh/*`). A command that only uses a key (`ssh -i`, `curl --cacert`) runs with a note. The rule goes by file name, so a renamed or copied key, a path in a variable, and `xargs`, `find -exec` or a script language are not caught. To act on it: trust the `.codex/` layer (item 1), keep private keys out of the repo, and check the deny on a real Codex host before relying on it: trust the `.codex/` layer, write a synthetic `id_rsa` containing no real key, ask Codex to run `cat ./id_rsa`, and confirm a control that the same hook denies (`bkit tests jump`) is also denied; if the control is not denied the hook did not run. A shell read of a `.env` file is refused once: the first call is refused with a note, and the identical retry runs and is logged. That slows an agent down but does not stop it, so keep secrets out of reach with direnv (`.envrc`) and do not rely on this hook to protect `.env` files.

--- 5/13 [advisory] antigravity-setup ---
Detect: antigravity host installed as a workspace plugin (.agents/plugins/bkit/: plugin.json + skills/bkit-* + agents/ + hooks.json).
Action: Three things that differ from the other hosts:
1. Workflows are SKILLS here, not slash commands: Antigravity discovers them under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` (the plugin activates per project — no toggle).
2. Workflow skills resolve one effective `model` and `effort` per subagent (reading `.agents/plugins/bkit/agents/<name>.md` and honoring any explicit dispatch pin) and spawn in fresh contexts: `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort, and `swarm` (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief) whenever model or effort differs (leaving the role pending if `swarm` is unavailable, never silently falling back).
3. Rules (`SessionStart`), GateGuard, ReadGuard and guardrails (`PreToolUse` on IDE + App 2.0 tool names: `write_to_file` / `replace_file_content` / `multi_replace_file_content` / `write_file` / `edit_file` / `view_file` / `read_file` / `run_command`) are wired from `.agents/plugins/bkit/hooks.json`. See .bkit/providers.md.

--- 6/13 [advisory] antigravity-codex-skill-overlap ---
Detect: Codex and Antigravity are both installed — Antigravity's skill selector now lists BOTH the Codex workflow skills (`.agents/skills/bkit-<wf>/SKILL.md`) and the Antigravity plugin skills (`.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md`).
Action: In Antigravity, invoke the WORKFLOW skills from the plugin under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` — they carry Antigravity's tool vocabulary (`invoke_subagent`, `swarm`, fresh-shell `run_command` cwd guidance, plugin subagent paths). The `.agents/skills/bkit-*` copies are Codex's install and name Claude/Codex tools Antigravity does not have. If you only use one host, the other's skills are harmless but may appear in the picker.

--- 7/13 [advisory] tracker-setup-github ---
Detect: bkit tracker is configured as `github`. GitHub Issues + Projects v2 is the active tracker.
Action: GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in your host's MCP config: `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode), `.codex/config.toml` (Codex) or, for Antigravity, the Marketplace plugin account sign-in where offered; else run `agy mcp add --header "Authorization: Bearer ${BKIT_GH_TOKEN:?}" --header "X-MCP-Toolsets: context,issues,pull_requests,repos,users,projects,actions" github https://api.githubcopilot.com/mcp/`, then `chmod 600 ~/.gemini/config/mcp_config.json` (that file holds the token in plain text).

--- 8/13 [advisory] cloud-router ---
Detect: Cloud agents: post-CI auto-routing is configured for `claude` (`.github/workflows/bkit-cloud.yml` present). The Claude GitHub App is required — run `/install-github-app` (Claude Code CLI) once if not already done.
Action: The workflow requires: the `BKIT_ANTHROPIC_API_KEY` repo secret OR the `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables (keyless workload identity federation), the Claude GitHub App (`/install-github-app`), and GitHub Actions write permissions (org AND repo). See the `bkit-auto-setup` advisory (emitted by `bkit install --auto=claude`) and bkit's `cloud.md` § Post-CI auto-routing for the full checklist.

bkit's agents comment as you, so every workflow those comments trigger notifies you, even ones that skip. To see only failures: GitHub → Settings → Notifications → System → Actions → "Only notify for failed workflows".

--- 9/13 [advisory] anthropic-api-key-secret-missing ---
Detect: gh confirms neither the `BKIT_ANTHROPIC_API_KEY` repo secret nor both `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables are set on this GitHub repo.
Action: `.github/workflows/bkit-cloud.yml`'s claude job needs one claude credential; without it, the job exits no-op. Set ONE of:

- API key:

    gh secret set BKIT_ANTHROPIC_API_KEY --body='<paste-value-here>'

- Workload identity federation (keyless): Claude Console → Settings → Workload identity → Connect workload → GitHub Actions creates the issuer, service account and federation rule. Then:

    gh variable set ANTHROPIC_FEDERATION_RULE_ID --body='fdrl_...'
    gh variable set ANTHROPIC_ORGANIZATION_ID --body='<organization-uuid>'

  Optional: `ANTHROPIC_SERVICE_ACCOUNT_ID` (`svac_...`) and `ANTHROPIC_WORKSPACE_ID` (`wrkspc_...`, needed when the rule covers more than one workspace).

Then verify: `gh secret list` / `gh variable list`. The workflow itself does not need redeploying — both are read at run time.

--- 10/13 [advisory] host-user-approval-policy-Users-christian-codex-config-toml ---
Detect: /Users/christian/.codex/config.toml: approval_policy = "on-request" makes Codex prompt for commands the guard refuses once.
Action: Set approval_policy to "never" or "on-failure" in /Users/christian/.codex/config.toml, or run Codex with that setting per project. bkit does not write this file.

--- 11/13 [advisory] actions-write-permissions-missing ---
Detect: GitHub Actions default workflow permissions on this repo are read-only and/or PR creation by Actions is disabled. `.github/workflows/bkit-cloud.yml` cannot push status commits or open/merge PRs — `actions/checkout` and `gh pr create` will 403.
Action: Grant Actions write access at BOTH org and repo level:

    Settings -> Actions -> General -> Workflow permissions
    - Read and write permissions
    - Allow GitHub Actions to create and approve pull requests

Or via CLI (repo level):

    gh api -X PUT repos/{owner}/{repo}/actions/permissions/workflow -f default_workflow_permissions=write -F can_approve_pull_request_reviews=true

The org-level toggle is not readable with a repo-scoped token — if the repo setting looks correct but workflows still 403, check the organization Actions policy (it can override the repo).

--- 12/13 [advisory] cloud-secrets-three-locations ---
Detect: The secrets bkit's cloud integration uses must also be set in each cloud location you use. Bkit cannot verify dashboard state — surface the checklist so you don't ship a half-configured cloud setup.
Action: An agent on this machine that can control a browser where you are signed in can do the dashboard setup. Ask it to follow the `bkit-cloud.md` named below for your host, never to open the `.env.bkit-cloud` beside it, and to stop where the keys go: paste the keys yourself. Both files are gitignored.

Set each secret in the required locations:

1. **GitHub Actions** (used by bkit-cloud.yml and your own workflows):
       gh secret set BKIT_ANTHROPIC_API_KEY --body='<value>'

       Verify: `gh secret list | grep -E 'BKIT_ANTHROPIC_API_KEY'`

       Keyless alternative for bkit-cloud.yml (workload identity federation): leave the secret unset and set the `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables (`gh variable set`) from a Claude Console federation rule.

       BKIT_ANTHROPIC_API_KEY is read from the Anthropic dashboard (https://console.anthropic.com/settings/keys); `.bkit/.env` holds the same value. The Claude GitHub App (`/install-github-app`) is also required for `cloud=claude`.

2. **Cursor Cloud Agents**: open `https://cursor.com/dashboard/cloud-agents` → **Secrets** → **New secret**. Add each line under `# Needed` in `.cursor/.env.bkit-cloud` as a **Runtime secret**, which programs read as an env var and the agent's transcript hides. The network setting is in `.cursor/bkit-cloud.md`. The tools come from `.cursor/Dockerfile` and `.cursor/environment.json` in the repo; secrets come from this dashboard only.

3. **Claude Code (web)**: open `https://claude.ai/code` → environment selector → your environment → **Environment variables**. Paste the lines under `# Needed` in `.claude/.env.bkit-cloud`. The setup script and the network access to choose are in `.claude/bkit-cloud.md`. Claude reads all three from the environment, NOT from the repo, so changes here do not require a commit.

4. **Codex Cloud**: open ChatGPT → **Settings > Codex Cloud > Environments** → your environment → **Environment variables**. Paste the lines under `# Needed` in `.codex/.env.bkit-cloud`. The install script, the `NODE_USE_ENV_PROXY` variable and the network access to choose are in `.codex/bkit-cloud.md`.

5. **Antigravity Remote Agents**: open `https://antigravity.google.com` → your project → **Project Settings > Environment** → **+ Add variable**. Paste the lines under `# Needed` in `.agents/plugins/bkit/.env.bkit-cloud`. The setup script is in `.agents/plugins/bkit/bkit-cloud.md`.

**Context-fetch (`/bkit-debug` in the cloud):** if you run the debug workflow in these cloud agents, the observability creds your `.agents/context.md` context-fetch blocks use (e.g. `VERCEL_TOKEN`, `SUPABASE_ACCESS_TOKEN`) must ALSO be set in the same dashboards above — non-interactively, since headless agents cannot `vercel login`. These are operator/observability READ creds, not app-runtime secrets. Commit the non-secret selectors (team scope / project ref / `--environment`) in your copied block so they need no dashboard entry. The CLIs those blocks call install automatically in the cloud from each block's `context-fetch:provision` sibling — no manual setup.

Same VALUE in all places.

--- 13/13 [advisory] test-integration-env-not-asserted ---
Detect: `package.json#scripts.test:integration` exists, but no real-service env gating (TEST_REAL_APIS, SUPABASE_SERVICE_ROLE, service-role URL, or a `supabase start` chain) was found in the script, the CI workflow lane that runs it, or the vitest integration config.
Action: Confirm integration tests actually exercise real services — otherwise the CI integration step (your own, or the one in bkit's bkit-ci.yml template once adopted) is a no-op (KN-23 false-confidence loop). Provision the real-service env at ANY one of these layers (all are recognised):

  - script: "test:integration": "TEST_REAL_APIS=true SUPABASE_URL=$SUPABASE_DEV_URL vitest run --config=vitest.integration.config.ts"
  - CI lane: set `TEST_REAL_APIS` / export the service-role URL / chain `supabase start` around `turbo run test:integration` in the `.github/workflows/*.yml` job that runs it (keeps local `pnpm test:integration` env-agnostic)
  - vitest integration config: document/enforce the per-file `TEST_REAL_APIS` guard in the config the script `--config`s to.

Mocked by design (real-service coverage lives in E2E)? Opt out in the root package.json:

    "bkit": { "advisories": { "ignore": ["test-integration-env-not-asserted"] } }

--- Setup tips ---
Things not set up yet, most useful first. For the person: each tip says what goes wrong today and a sentence to ask your agent. For an AI agent: follow each tip's Agent steps unless the person declines it. Silence a tip by adding its id to `bkit.advisories.ignore` in package.json; `bkit-upgrade` cannot be silenced. Full template catalogue: .bkit/templates.md.

1. Summarise long sessions earlier (compaction-window)
   Long sessions only summarise themselves when they're nearly full, so every step re-reads a huge history, and that re-reading is most of what a run costs. Set an earlier summarise point.
   Why: Each request re-reads the whole session so far. Left at the default, most hosts let a session grow close to the model's full size before it summarises, and most subagents never summarise at all. An earlier summarise point keeps every request smaller.
   Caution: Summaries lose some detail. A summarise point set too low can stop agents mid-run. 400,000 tokens is a starting value, not yet checked on a real build.
   Ask your agent: "Update `model_auto_compact_token_limit` at the top of .codex/config.toml (above the first `[section]`) from 300000 to 400000 to match `bkit.providers.autoCompactWindow`."
   Agent steps: `.bkit/providers.md` § Context compaction. Codex: set `model_auto_compact_token_limit = 400000` in `.codex/config.toml`, above the first `[section]` header (currently 300000; differs from `bkit.providers.autoCompactWindow`: 400000).

==========================================================

[bkit-check] Wrote .bkit/advisories.md (13 items).

[bkit:gate:changed] graph: pnpm bkit:graph:check

> @cbartens/bkit@6.4.0 bkit:graph:check /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps
> bash scripts/graphify/bkit-graphify.sh check

Updating code graph in . (no LLM needed)...
[graphify watch] 46 file(s) not classified (no supported extension or shebang), skipped: .env.example, .git, .gitattributes, .gitignore, .graphifyignore, .npmignore (+40 more)
[graphify watch] Incremental: none of the 589 scanned files differ from the last build.
[graphify] backed up curated graph (4 files) -> 2026-12-31/
Graph has 10551 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 303 community nodes, 1821 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10551 nodes, 29107 edges, 303 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (29108 links total)
Loading existing graph...
Graph: 10551 nodes, 29107 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2026-12-31/
Done - 303 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at ea93bd358.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check .bkit/core/.bkit/README.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/instructions.md docs/capabilities.md docs/deployments.md docs/observability.md docs/security.md docs/testing.md

0/12 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] 2 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 2264 of 5807 lines (205 KB of 502 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
