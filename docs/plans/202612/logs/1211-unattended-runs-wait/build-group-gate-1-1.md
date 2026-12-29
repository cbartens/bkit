
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/docs.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-utility-update-tracker.md .agents/plugins/bkit/hooks/bkit-gateguard.cjs .agents/plugins/bkit/hooks/bkit-guardrails.cjs .agents/plugins/bkit/skills/bkit-auto/SKILL.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/plugins/bkit/skills/manage/SKILL.md .agents/rules.md .agents/skills.md .agents/skills/bkit-auto/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .agents/skills/hook-development/SKILL.md .agents/skills/hook-development/examples/load-context.sh .agents/skills/hook-development/examples/validate-bash.sh .agents/skills/hook-development/examples/validate-write.sh .agents/skills/hook-development/references/advanced.md .agents/skills/hook-development/references/migration.md .agents/skills/hook-development/references/patterns.md .agents/skills/hook-development/scripts/README.md .agents/skills/hook-development/scripts/hook-linter.sh .agents/skills/hook-development/scripts/test-hook.sh .agents/skills/hook-development/scripts/validate-hook-schema.sh .agents/skills/manage/SKILL.md .agents/skills/node/SKILL.md .agents/skills/node/rules/assets/graceful-server.test.ts .agents/skills/node/rules/assets/graceful-serve … [bkit] line shortened, 15993 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait

 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (420 tests) 1678ms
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

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (142 tests) 10722ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 375ms
     ✓ counts deleted lines into changed 380ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 655ms
     ✓ is null when first is not an ancestor of last, or either is missing 461ms
   ✓ vitest.setup.ts host session isolation (2)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars, and points the Claude and Codex chat folders at an empty temp folder 4445ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 1146ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 575ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (268 tests) 74052ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 376ms
     ✓ decisions skip exits 1 when an item is not Accept 367ms
     ✓ decisions skip exits 1 when the loop question is not Decide 354ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 666ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 389ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 352ms
     ✓ pending --defer keeps the answer and marks it needs-decision 336ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 534ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 676ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 542ms
     ✓ recommends Decide when the last round changed no source 541ms
     ✓ recommends Try again when the last round made progress 604ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 571ms
     ✓ Try again is offered for every base verdict 989ms
   ✓ bkit decisions record (16)
     ✓ writes a settled row with its evidence for plan.questions and design.questions 367ms
   ✓ decision provenance on new pauses (6)
     ✓ strict new recommendation checks preserve both historical pause layouts 567ms
     ✓ headless apply and record carry the step 342ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 532ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 1021ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 582ms
   ✓ bkit decisions route (22)
     ✓ route --rerun records Try again by owner with why rerun 404ms
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 442ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 604ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 616ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 577ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 513ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 514ms
     ✓ route --rerun refuses with exit 2 an old-layout pause whose only Gate: FAIL line is in an item body 378ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 401ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 561ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 556ms
     ✓ route --rerun refuses with exit 6 a red pause that gained a Source changed: header line after the check 501ms
     ✓ route --rerun refuses with exit 6 a pause no decision-counts row names 347ms
     ✓ a manager Try again at a used-up verify loop grants one more fix round 408ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 5683ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 2959ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 3666ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 2340ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 2647ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1594ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 933ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 3005ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 835ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (4)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 418ms
     ✓ decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round 303ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (9)
     ✓ decisions route routes to stop on UNSETTLED Stop and grants nothing headless 409ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 586ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 subStep 5 400ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 893ms
   ✓ From: plan Decision Pause routing and deferral (9)
     ✓ decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision 313ms
     ✓ decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause 342ms
     ✓ decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop 349ms
     ✓ refuses to route a From: plan pause answered Reject or marked rejected 369ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (303 tests) 98564ms
   ✓ closed workflow runs do not supply a slop base to the full gate 1148ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 969ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 4840ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1930ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 393ms
     ✓ expires a persisted helper when the Darwin boot session changes 351ms
     ✓ expires conservatively for unreadable Darwin identity null 349ms
     ✓ expires conservatively for unreadable Darwin identity "" 317ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 359ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1318ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 336ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 335ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 306ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 315ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 311ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 512ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 307ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 304ms
     ✓ PASS is 0 failures with or without reports 509ms
     ✓ clears a previous attempt's reports before the gate runs 317ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 314ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 527ms
     ✓ a log under the outbox is named main-checkout relative in the record 446ms
     ✓ a log small enough is copied whole: not clamped, raw null 423ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 421ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1357ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 621ms
     ✓ numbers runs within the workflow's active run and per step 1349ms
     ✓ tests run --file records the tested snapshot on its test-run row 548ms
     ✓ a FAIL test-run row records each failing case as file and name 615ms
     ✓ a PASS test-run row records no failed tests 1476ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 551ms
     ✓ without --file no row is written and the output carries row null 301ms
     ✓ preserves the formal result when local evidence capture is unavailable 1630ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 747ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1650ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 592ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 368ms
     ✓ the nothing-to-run row records the tested snapshot 466ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 427ms
     ✓ an empty selection whose raw log cannot be written records no PASS 430ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1315ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1187ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1705ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1229ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 694ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 676ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 907ms
     ✓ a deleted file that no file mentions passes and the log says so 579ms
     ✓ a failed importer search runs the whole check 764ms
     ✓ --changed-since=feature-base starts at the feature's start commit 886ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 700ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 1316ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 583ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 530ms
     ✓ a failing required push gate leaves the failed marker 493ms
     ✓ uncommitted code blocks the receipt until it is committed 780ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 574ms
     ✓ only the required push gate records a receipt 643ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 742ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 536ms
     ✓ a planned test that passes is a vacuous gap, exit 1 361ms
     ✓ a planned test absent from a loaded report is a missing gap 354ms
     ✓ a file that fails to load is a red of kind red-not-loaded 520ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 346ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 333ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 496ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 682ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 310ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 312ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1019ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 527ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 838ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 608ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1222ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 556ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 516ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 729ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 424ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 579ms
       ✓ a resumed tests red skips a taken-over entry 472ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 559ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 958ms
     ✓ green: a passed-accepted test is already landed, not a gap 452ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 421ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 439ms
     ✓ green: --group audits only that group's tasks 364ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 516ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 708ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 696ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 679ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 688ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 463ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 720ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 523ms
     ✓ green: lists each gap kind, with the runner output 541ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1126ms
       ✓ green accepts an honoured exception for a never-written test file 301ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 331ms
       ✓ green keeps an excepted existing test that fails as not-green 480ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 463ms
       ✓ green clears an exception-only task from a human commit 335ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 571ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 545ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 357ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 315ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1347ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 367ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 491ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 437ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 434ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 481ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1487ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 595ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 551ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 456ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 489ms
     ✓ within one run, a change after the red is touched even when it is committed 383ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 441ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 358ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 380ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 593ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-amsVRp/architecture.md — skipping (expected exactly one start/end)

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained > prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-iDLIG6/.agents/plugins/bkit/hooks.json: would remove "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-iDLIG6/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained > does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-xKJA1w/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.Stop, a hook bkit now runs under SessionStart.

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
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-z8FUF5/.agents/plugins/bkit/hooks.json: removed "node .agents/plugins/bkit/hooks/bkit-rules.cjs" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-w34os2/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.toString, a hook bkit now runs under SessionStart.
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-w34os2/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.constructor, a hook bkit now runs under SessionStart.
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-w34os2/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.__proto__, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-mbf44K/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-ScTbd3/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

 ✓ .bkit/core/engine/install/write.test.ts (161 tests) 995ms
   ✓ writeTier2 — retired OpenCode guardrails, gateguard and rules drivers (docs/migrations.md) (2)
     ✓ upgraded OpenCode plugins load from a 6.3.0 driver and from an edited driver that imports fileURLToPath 321ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (142 tests) 983ms
   ✓ buildSummary (41)
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 540ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (328 tests) 671ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 81078ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1293ms
   ✓ preserves the requested event for selected-workflow verification 575ms
   ✓ requires selected other-workflow success at the exact pushed head 2003ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 943ms
     ✓ a CI selection keeps the failed job names, capstone left out 497ms
     ✓ filters branch and PR discovery by configured workflow and exact head 611ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1573ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1641ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1385ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1164ms
     ✓ checks the named repository base and fails closed on missing evidence 536ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 349ms
     ✓ rejects MCP green runs from another workflow at the same head 379ms
     ✓ rejects MCP capstone jobs belonging to another run 558ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 589ms
     ✓ --fetch refreshes origin/<branch> before gating 618ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 579ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1123ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 589ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 874ms
     ✓ a failed re-trigger push names the cause in the log 488ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 984ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1785ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 791ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 565ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 918ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 1152ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 509ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1243ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 1188ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 551ms
     ✓ CLI: verdict JSON, body scan, exit codes 836ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 619ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1427ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 1051ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 1030ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 905ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 752ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 359ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 351ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 609ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 425ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1360ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 542ms
       ✓ without --repo no call gains a --repo flag 576ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 2226ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 372ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 494ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 425ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 378ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 430ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 302ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 395ms
     ✓ debug: a failure test run is a failed run 401ms
     ✓ debug: a timed_out test run is a failed run 407ms
     ✓ debug: a startup_failure test run is a failed run 485ms
     ✓ debug: a test run still in progress or cancelled is not returned 317ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 388ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 331ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 708ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 549ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 967ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 777ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 767ms
     ✓ --file and --step go together 573ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 4116ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 957ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 744ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 696ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 782ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 971ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 934ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 1110ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 1081ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 1035ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (316 tests) 156646ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 305ms
     ✓ accepts an ordinary status example as evidence in a completed reviewer report 308ms
     ✓ accepts section suffixes and ignores commented completion sections 494ms
   ✓ interrupted reviewer reports (7)
     ✓ repairs two unfinished siblings individually before recording the review 354ms
     ✓ re-asks for missing and empty reviewer reports without writing status 384ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 4260ms
     ✓ requires nonempty unfenced reviewer sections 557ms
     ✓ repairs one review in place and completes the original attempt once 302ms
   ✓ test-round completion evidence (7)
     ✓ finishes local runner evidence containing ordinary pending status text 366ms
     ✓ requires the recorded local test artifact when capture is derived 530ms
     ✓ requires local evidence for the Build producer named by its clamp log 1300ms
     ✓ finishes validated CI evidence rounds without local clamp records 491ms
     ✓ finishes a CI round only with its own failed job count 663ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 451ms
     ✓ done --group writes group on the row 326ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 536ms
     ✓ carries extra fields, parsed as JSON when they are JSON 332ms
     ✓ reports a failed commit with exit 8 without writing the row 342ms
     ✓ a failed commit leaves no row staged in the index 348ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 571ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 492ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 597ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 314ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 646ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 408ms
     ✓ --ref reads the status file as committed on that ref, not from disk 404ms
     ✓ --ref exits 3 when the ref does not carry the status file 377ms
     ✓ fails on a placeholder left in the artifact 396ms
     ✓ fails when the row's verdict differs from the artifact's 369ms
     ✓ fails when the row does not list the artifact, or carries another attempt 354ms
     ✓ fails on a missing artifact 377ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 419ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 503ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 574ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 687ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 539ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 577ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 400ms
       ✓ keeps derived text out of comment bodies and commit descriptions 534ms
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 311ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 314ms
     ✓ a true | false header field is true when any agent sets it true 425ms
     ✓ finishes debug-failure-remediate without a Strategy header 317ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 413ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 529ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 361ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 729ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 846ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 631ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 745ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1400ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 724ms
     ✓ --post needs --number; without --post there is no tracker key 472ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 324ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 572ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 519ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 322ms
     ✓ --attempt-of checks the row carries the derived counter 347ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 903ms
     ✓ writeStepRow refuses when a recorded path changed 905ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 444ms
     ✓ writeStepRow appends its commit sha to the record 828ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 809ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 453ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 1128ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 932ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1041ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 468ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1321ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 955ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 851ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 411ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1125ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 519ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 526ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 666ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 1030ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 343ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 349ms
     ✓ counts numbered items under ## CRITICAL 337ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 695ms
     ✓ a step that is not a code step never runs bkit:generate 603ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1380ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1336ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1501ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 935ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1320ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1532ms
     ✓ --commit=none does not run bkit:generate 399ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1365ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 1153ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1350ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1180ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 2165ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 2350ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 2539ms
     ✓ refuses steps done for build-plan-tests in the build workflow 497ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 1059ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 501ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 769ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 751ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1523ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 2103ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1390ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 986ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 1284ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 997ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence 656ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 861ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 559ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 607ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 813ms
> [bkit] TRUNCATED HERE — 82 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 589ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 632ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 513ms
       ✓ real appended decision revisions reach only their run summary after resume 2369ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (137 tests) 18158ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 784ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1148ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 441ms
     ✓ challenge gate without --base sizes only the branch's own lines 614ms
   ✓ bkit challenge merge — shared findings integration (17)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ best effort comment friction (4)
     ✓ records redacted exhausted comment friction with authorized fields 350ms
     ✓ continues after friction and diagnostic writes fail without recursion 326ms
     ✓ distinguishes fallback attempts from known delivery and lost reports 376ms
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 2049ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ postCommentOnce still dedupes a retry of the latest comment body after A -> B -> A 324ms
     ✓ rolls over after intervening comments external edits and deletion 322ms
     ✓ uses exact new comment after a failed eligibility read 303ms
   ✓ bounded nonfatal publication (10)
     ✓ preserves a human correction after lost append recognition and a later report 352ms
     ✓ contains exhausted append and create failures without fabricated success 320ms
     ✓ reserves new comment opportunity within total delivery budget 750ms
     ✓ attempts independent attention after routine uncertainty 371ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 491ms
     ✓ invalidates missing corrupt and unsupported progress cache 1177ms
     ✓ contains cache read and write failures as standalone degradation 460ms
     ✓ uses legacy receipts and contains receipt failures 325ms
     ✓ records an engine-action row and skips the same key + body on a re-run 393ms
   ✓ label writes (5)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ postCommentOnce: re-runs compare the marker hash, never the rewritten text (5)
     ✓ a different marker hash posts 312ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 687ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 493ms
     ✓ fail --post drops bkit:question when adding bkit:failed 551ms
   ✓ unattended workflow waiting (8)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 391ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 3329ms
     ✓ waiting locates the feature build from main for ship and debug 1178ms
     ✓ waiting exits 0 for a completed or failed run 655ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 424ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 971ms
   ✓ bkit workflows handover (62)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 808ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 366ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2190ms
     ✓ --flush with nothing to record commits and pushes nothing 1268ms
     ✓ --flush carries the named worktree's logs into the dev commit 2380ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2631ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3036ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2859ms
     ✓ closePr titles the PR by the record it carries 2511ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 15478ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 4229ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4332ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2841ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2818ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2676ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2757ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2909ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4201ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 15277ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3414ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3475ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2472ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1198ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 6711ms
   ✓ bkit workflows promote (7)
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 387ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 457ms
     ✓ names the branch, not the remote-tracking ref, in each URL 450ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1027ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 497ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 387ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 392ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1763ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 597ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2930ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2991ms
       ✓ a run closed by workflow-failed keeps no parked copy 2959ms
       ✓ a run closed by workflow-done keeps no parked copy 2887ms
       ✓ a FAILED run gets no row 3176ms
       ✓ a DONE run gets no row 3115ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2413ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 505ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 1057ms
     ✓ a missing summary file exits 13 before anything is written 322ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 328ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 499ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 2069ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 894ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1567ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 658ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1967ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 549ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 467ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 702ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 590ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 676ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 866ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 367ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (125 tests) 26756ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 2354ms
     ✓ keeps each context's own section banner and drops every other context's 6203ms
     ✓ every evidence profile keeps a buried ===== TRUNCATED: … ===== line 606ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ a clamped fetch keeps the whole payload in the outbox; the record carries the block body as its source 311ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 823ms
     ✓ refuses a code conflict and aborts the rebase on the spot 928ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 830ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 890ms
     ✓ produces byte-identical output to merge=union 2036ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1497ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1419ms
     ✓ refuses a lockfile whose regenerate command fails 1080ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1800ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1669ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 969ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1098ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1305ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1385ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 749ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 663ms
       ✓ runs (0) with the landed path count once dev moved 1116ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 657ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 831ms
         ✓ compares with origin/dev when local dev is behind it 1170ms
         ✓ names the ref it skipped on when local dev and origin/dev match 838ms
         ✓ errors (2) when --against is given as well 625ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1339ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1735ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2532ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 781ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 707ms
     ✓ --mode=abort pushes when the branch has no open PR 856ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 659ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 679ms
     ✓ --open-pr carries the MCP answer and skips gh 798ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1412ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1597ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2833ms
     ✓ skip-ci HEAD on the replay is refused 1086ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2865ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 936ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1385ms
     ✓ a fetch that fails exits 10 595ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 857ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 743ms
     ✓ scan-diff attributes deletion to its old test ins… 877ms
     ✓ scan-diff consumes each moved assertion once and … 861ms
     ✓ scan-diff does not match identical assertions fro… 851ms
     ✓ scan-diff does not match the same leaf test name … 831ms
     ✓ scan-diff does not match a same-named test with d… 864ms
     ✓ scan-diff does not match a same-named test with c… 836ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 947ms
     ✓ --paths with no match exits 1 705ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 575ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1038ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1151ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 797ms
     ✓ scan-diff ignores a removed comment in a test file 873ms
     ✓ scan-diff ignores an assertion moved within the file 787ms
     ✓ scan-diff still reports a removed assertion 820ms
     ✓ scan-diff reports an assertion re-added only outside the test file 798ms
     ✓ scan-diff finds an added pytest mark skip 936ms
     ✓ scan-diff finds an added unittest skip 847ms
     ✓ scan-diff finds an added bare skip call 804ms
     ✓ scan-diff ignores a quoted skip in a documentation file 813ms
     ✓ scan-diff ignores a marker literal in a non-test source file 831ms
     ✓ scan-diff ignores an assertion whose expectation changed 900ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 970ms
     ✓ scan-diff reports a deleted test file 885ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 699ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 774ms
     ✓ reports undeclared and runs nothing with an empty script 862ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 989ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1136ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 781ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 186836ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 5375ms
     ✓ workflows fail before the lock keeps the waiting next label 500ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 443ms
     ✓ merged ship failure preserves label order while replacing stale next labels 450ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 1700ms
     ✓ writes no row when status.jsonl does not exist 846ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 855ms
     ✓ aborts a rebase only when one is in progress 1415ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 1798ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 1189ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 1100ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 1740ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 1463ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1856ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 1163ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 2305ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 893ms
     ✓ --max-exceeded says a handover is due without any sentinel 761ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 611ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 607ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 657ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 401ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 446ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 392ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 580ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 455ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 468ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 428ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 424ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 364ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 473ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 435ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 2195ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 2286ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1003ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 866ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 937ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 1034ms
     ✓ skips an error file in the log folder that is a directory 1045ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 1105ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 1113ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 1039ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 374ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 377ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 418ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 400ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 319ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 316ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 360ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 376ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 873ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 392ms
     ✓ a debug run in SOAK mode always needs a handover 672ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1422ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1772ms
     ✓ workflows fail derives every closed-list cause and validates --cause 8247ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 1470ms
       ✓ counts subagents of an earlier chat the run's session rows name 1240ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 2676ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 1172ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 2433ms
       ✓ records no context block, and still closes, outside a Claude Code session 1397ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 1211ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1694ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 1205ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 1186ms
     ✓ records ending held and publish false on the workflow-done row 1181ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 761ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 926ms
     ✓ an unwritable stats path is logged and never fails the close 869ms
     ✓ appends the completeness row before the workflow-done row 1127ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 1037ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 1127ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1552ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 984ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 983ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 2084ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 837ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 891ms
     ✓ --number without --outbox is a usage error 989ms
     ✓ --flush is ship only 437ms
   ✓ bkit workflows close --flush (ship) (13)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 6020ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3613ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2418ms
     ✓ a close that landed releases the lock 3269ms
     ✓ removes the worktree before it releases the lock 3425ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 570ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1887ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 501ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (77 tests) 17002ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ review open excludes owner-accepted findings and ignores superseded stale round-1 checks when round 2 has a fresh check 337ms
     ✓ review open keeps confirmed finding settled and preserves unsettled check history after fix commits modify evidence files 452ms
     ✓ review open fails non-zero when round-2 base commit and fallback whole-run diff both fail to resolve 422ms
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 1736ms
     ✓ review check refuses empty dot and out-of-repo evidence-file paths 675ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (37 tests) 10162ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 1133ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 943ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 2095ms
> [bkit] TRUNCATED HERE — 98 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 69 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 2795ms
   ✓ #1079 — syncAreaMap migration, reconciliation and recovery (21)
     ✓ retains recoverable originals after a partial write failure 351ms
     ✓ keeps non-semver tag citations when run from a linked worktree 335ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (152 tests) 202215ms
   ✓ tracker-workflow-labels and workflow-labels include bkit:question cleared at start and failure 3595ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 3147ms
   ✓ the corpus matches the instructions store (9)
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 2451ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error 416ms
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 467ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 664ms
     ✓ normalizeEvidenceFile returns repo-relative paths from a repo subdirectory so checkStaleEvidence detects edits 381ms
> [bkit] TRUNCATED HERE — 1005 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 401 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 75623ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 883ms
     ✓ names each net-new and worsened finding in the log and the JSON 458ms
     ✓ fails on a net score rise with no net count change 537ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 451ms
     ✓ treats a net score at or below 0.001 as float noise 448ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 545ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 578ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 547ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 449ms
     ✓ exits 4 on a dropped net field instead of silently passing 474ms
     ✓ exits 4 on no summary instead of silently passing 481ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 9635ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1769ms
     ✓ a genuinely new finding fails the gate 1540ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1129ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 1547ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 390ms
     ✓ exits 1 naming the files outside, whatever the commit message says 394ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 885ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 515ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 408ms
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 534ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1408ms
     ✓ runGit names ENOBUFS when output passes the limit 4232ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 4413ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 509ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1036ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 136261ms
   ✓ bkit worktrees setup — adopt in place (10)
> [bkit] TRUNCATED HERE — 58 lines omitted. Dropped content was NOT read.
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 374ms
     ✓ fails with a fetch error when there is no origin to rebase onto 595ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.worktrees.minFreeGb after the max steps 354ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 2441ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 590ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 371ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 714ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 1040ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1738ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 448ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 633ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 2430ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 983ms
> [bkit] TRUNCATED HERE — 57 lines omitted. Dropped content was NOT read.
     ✓ writes the jira marker shape, taking the tracker from package.json 304ms
     ✓ refuses a PR from dev, main, or the base itself 465ms
     ✓ retries a failed create once, and exits 5 when it fails twice 480ms
     ✓ exits 5 when the open-PR probe errors 375ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1919ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit prs probe (7)
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 327ms
     ✓ exits 4 when gh errors and 80 when it needs auth 303ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 344ms
     ✓ returns an explicit terminal reason for other merge refusals 571ms
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 373ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 348ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ ignores dev rulesets that require no checks 331ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 384ms
   ✓ bkit prs verbose-ci (4)
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 408ms
> [bkit] TRUNCATED HERE — 56 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 9899ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 6346ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 2821ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 2754ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 2066ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 3711ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 2625ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 2932ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (60 tests) 88106ms
   ✓ bkit-text-ceiling check (5)
     ✓ fails above the ceiling and names total, ceiling, grown files and the update command 342ms
     ✓ names only the files that grew since the record's last commit 544ms
     ✓ check in a shallow clone names the largest files when the record commit is the shallow boundary 742ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ lower rewrites both ceilings and keeps each reason 418ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 1109ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 928ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 771ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 677ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 1001ms
     ✓ check, lower and update each fail with one line naming the record when it is not valid JSON 356ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 2700ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ lower refuses git am -3 of a raise patch that already landed 3768ms
   ✓ bkit-text-ceiling on the rules file (7)
     ✓ check fails above the rules ceiling and names the rules file 405ms
     ✓ check fails and lower refuses when the rules file is missing, naming it 576ms
     ✓ check fails on a record without a rules ceiling, and update adds one at the current total 524ms
     ✓ lower counts a staged edit to the rules file 1079ms
     ✓ lower settles a merge between a record without a rules ceiling and one with it 1568ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 6383ms
     ✓ publishes local code with a CI running head before bookkeeping 4952ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 6116ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 4052ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2852ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 3853ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2253ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2537ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3669ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2265ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 2168ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1384ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1522ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 846ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1990ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1986ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1585ms
     ✓ --merge-docs skips an empty bkit:generate script 1461ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1295ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1914ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2607ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1694ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2320ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2760ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1604ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 783ms
     ✓ exits 10 when the fetch fails 674ms
     ✓ refuses --merge-docs with --head, and an unknown --head 737ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1881ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1810ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1592ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1711ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1788ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1692ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1380ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1779ms
     ✓ a failed install stops ship (16) 1594ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1661ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1551ms
     ✓ exits 10 when the fetch fails 1258ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 907ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 4416ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 3143ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2545ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1546ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 5894ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1546ms
     ✓ counts files committed since --base 1078ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1191ms
     ✓ runs nothing and exits 0 when no file changed 932ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 861ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 769ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 2461ms
     ✓ a refused dev push is logged, never fails the close 2551ms
     ✓ an unreachable remote is logged, never fails the close 868ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (27 tests) 100ms
stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > upgrades a file with no consumer drift (update action)
> [bkit] TRUNCATED HERE — 94 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 908ms
     ✓ passes every rule on a clean head 446ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 593ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 10205ms
   ✓ bkit disk prune — step files (10)
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ releases only its delivery token on every exit 347ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ reclaims a finished (DONE or FAILED) run's old lock 332ms
     ✓ with no status log, a lock of any age is reclaimed as orphaned 388ms
   ✓ bkit locks release (7)
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 2898ms
     ✓ runs an audit template's project-section change through bkit:gate:min 2993ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 2384ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 2840ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 2531ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1238ms
     ✓ runs the full gate for replayed debug code 2145ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 2625ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1804ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 2271ms
     ✓ a push that fails without a server answer is returned once, never retried 2008ms
     ✓ a failed fetch is returned before anything is built 577ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 2291ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1320ms
     ✓ lands from a clone whose fetch refspec omits dev 2233ms
     ✓ build throwing stops the landing and removes the throwaway checkout 631ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 362ms
     ✓ counts commits behind origin/dev and the divergence age 501ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 824ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 336ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
   ✓ bkit repo info — whether this repo's bkit is behind the newest release (4)
     ✓ stays quiet when the pin is current or ahead (the bkit repo's own dev) 421ms
     ✓ an unknown newest release (remembered registry failure) is null, never an error 345ms
     ✓ an unpinned repo reports nulls and asks no registry 305ms
 ✓ .bkit/core/engine/tools/instructions-coverage.test.ts (38 tests) 6328ms
> [bkit] TRUNCATED HERE — 101 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 1983ms
   ✓ runAntigravityModule (4)
     ✓ antigravity-setup advisory describes SessionStart and hybrid swarm delegation 305ms
 ❯ .bkit/core/engine/commands/conventions.test.ts (16 tests | 1 failed) 1874ms
   ❯ registered commands (3)
     × follow the conventions, and list every exit code their source can return 1524ms
     ✓ have unique nouns 1ms
     ✓ are reachable: bkit <noun> <verb> --help routes to the command 82ms
   ✓ command sources (4)
     ✓ each export a command, and every exported command is in COMMANDS (reachable) 69ms
     ✓ each have a test file next to them 1ms
     ✓ the engine's shared/ helpers each have a test file next to them 1ms
     ✓ write only through ctx.log / ctx.emit, so stderr is always tagged [bkit-<noun>] 90ms
   ✓ the convention checker rejects what it should (9)
     ✓ accepts a conforming command 0ms
     ✓ rejects a camelCase flag 1ms
     ✓ rejects a snake_case output key 0ms
     ✓ rejects no output keys 0ms
     ✓ rejects a shared-range exit code 0ms
     ✓ rejects an uppercase noun 0ms
     ✓ rejects a command whose source can exit with a code no --help lists 0ms
     ✓ reads the exit codes a help text actually lists, so the help check can fail 0ms
     ✓ finds the own exit codes a real source can return, through constants and exit-code maps 101ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 339ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 285ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 220ms
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 66162ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 7457ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 7529ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 566ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 497ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 521ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 483ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 4366ms
     ✓ does not fall back through a malformed later success receipt 1936ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1118ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1184ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1452ms
     ✓ a gate that has not finished leaves no failed receipt 899ms
     ✓ the restore step leaves another worktree's .failed file alone 753ms
     ✓ a pending attempt whose process is gone is not treated as running 3375ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 3716ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 3204ms
     ✓ a push started with BKIT_PUSH_FAST=1 (4)
       ✓ takes the tests lock whole and skips the load wait, and its command sees neither switch 1829ms
       ✓ runs at normal speed and says so when the lock script is too old 1498ms
       ✓ changes nothing when the variable is '' 1557ms
       ✓ changes nothing when the variable is '0' 1431ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 2477ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 2567ms
     ✓ requires proof even when the pushed increment changes no files 1226ms
     ✓ ignores malformed receipts 1274ms
     ✓ does not record a tracked tree 909ms
     ✓ does not record a untracked tree 586ms
     ✓ does not record a mutated tree 729ms
     ✓ does not record a committed tree 670ms
     ✓ records no proof for a failed gate or lighter gate 1448ms
     ✓ requires integration proof when integration is declared 1593ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2732ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 1277ms
     ✓ invalidates proof when the gate definition changes 1236ms
     ✓ keeps whole-branch docs-only classification and rejects mixed argument modes 728ms
     ✓ passes opts.env only to the gate child process without mutating process.env 1334ms
 ✓ .bkit/core/engine/audits/templates/context-templates.test.ts (92 tests) 1745ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 188ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 1142ms
   ✓ formatTemplateChanges — guide and renamed issue forms (#1079) (2)
     ✓ a changed tracker guide template is reported as an ordinary changed template 558ms
     ✓ renamed forms report added and removed starters without applying copies 447ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 194ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 1427ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (13 tests) 220ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 370ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 355ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 1867ms
   ✓ no test file sets a bare limit (2)
     ✓ no test file sets a bare numeric test or hook limit 441ms
   ✓ no test file sets a limit through a named constant (2)
     ✓ no test file sets a numeric test limit through a named constant 446ms
   ✓ a run lists each test file as it finishes, whoever starts it (2)
     ✓ names the default reporter, because Vitest picks a failures-only one for an AI agent 842ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 12121ms
   ✓ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 757ms
     ✓ commits only a literal filename containing pathspec characters 2515ms
     ✓ all-months bookkeeping requires an explicit caller allowance 655ms
     ✓ subdirectory root checks HEAD ancestors relative to root 2394ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 535ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 5263ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 423ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 4129ms
   ✓ selected CI context evidence (3)
     ✓ pins selected evidence variables and clears inherited pins without selection 476ms
     ✓ accepts only matching complete CI receipts with nonempty logs 1373ms
     ✓ validates adapted legacy and fallback context through the same receipt path 601ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 76ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 2168ms
   ✓ bkit setup protect-main — apply (5)
     ✓ PUTs the policy requiring the default capstone check 454ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (14 tests) 521ms
 ✓ .bkit/core/engine/audits/templates/context-github-ci-block.test.ts (4 tests) 5668ms
   ✓ GitHub selected-evidence context blocks (4)
     ✓ fetches pinned attempts without branch discovery and filters unpinned discovery 1840ms
     ✓ emits complete receipts only after all selected job logs succeed 2527ms
     ✓ ends pinned diffs at selected commits with ancestral same-workflow baselines 1289ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 34ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 102ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tTBCwT/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-90DU9O/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-90DU9O/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-90DU9O/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-90DU9O/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-90DU9O/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-90DU9O/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-90DU9O/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-90DU9O/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-90DU9O/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-90DU9O/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-54BwjN/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-54BwjN/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-54BwjN/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-54BwjN/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-54BwjN/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-54BwjN/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-54BwjN/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-54BwjN/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-54BwjN/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-54BwjN/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-54BwjN/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 397ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (3 tests) 13ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3Bl9Wp/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3Bl9Wp/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3Bl9Wp/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3Bl9Wp/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3Bl9Wp/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3Bl9Wp/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3Bl9Wp/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3Bl9Wp/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3Bl9Wp/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3Bl9Wp/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3Bl9Wp/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LvKauJ/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LvKauJ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LvKauJ/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LvKauJ/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LvKauJ/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LvKauJ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LvKauJ/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LvKauJ/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LvKauJ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LvKauJ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XemLL6/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XemLL6/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XemLL6/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XemLL6/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XemLL6/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XemLL6/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XemLL6/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XemLL6/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XemLL6/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XemLL6/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XemLL6/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XemLL6/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XemLL6/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XemLL6/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XemLL6/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XemLL6/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XemLL6/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XemLL6/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XemLL6/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XemLL6/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 964ms
   ✓ Harvest dedup by per-kind composite identity (WS4-T2) (3)
     ✓ repeat harvest of same rows does not duplicate (idempotent) 313ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 1336ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers reads the script's slots output and returns four workers on 10 local cores 381ms
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 929ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 47ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 205ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 189ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 92ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 1705ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 360ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 41ms
 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 844ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 282ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (9 tests) 67ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 508ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 584ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 459ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 119ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 133ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 587ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 24ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 6885ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 635ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 343ms
     ✓ follows summary cursors even when the first page is shorter than the limit 412ms
     ✓ reports excluded intervals as unread even when pagination finishes 346ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 400ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 326ms
     ✓ rejects missing summaries instead of treating them as empty results 300ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 330ms
     ✓ follows summary cursors even when the first page is shorter than the limit 544ms
     ✓ reports excluded intervals as unread even when pagination finishes 340ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 320ms
 ✓ .bkit/core/engine/render/parts.test.ts (11 tests) 1865ms
   ✓ shipped hook templates (7)
     ✓ every generated hook parses: node --check for JS, bash -n for shell 1456ms
     ✓ unrendered CJS guardrails templates exit non-zero and emit no allow JSON when run directly 335ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 50ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 52ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 1054ms
   ✓ bkit completeness check (6)
     ✓ always exits 0 on a holey run 303ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 374ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 2269ms
   ✓ repoConfigFile (3)
     ✓ answers for the cwd, not an inherited GIT_DIR 405ms
   ✓ guardRepoConfig (6)
     ✓ fails the test whose temp-repo `git init` re-initialised the checkout, and puts core.bare back 302ms
     ✓ fails a fixture identity written through a leaked GIT_DIR, and removes it 337ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 164ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 50ms
(node:32743) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:32743) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:32743) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:32743) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 227ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 281ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 452ms
   ✓ journal identifier boundaries (2)
     ✓ invalid run identifiers avoid IO while valid identifiers retain engine-call journaling 409ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 4182ms
   ✓ stepBase (7)
     ✓ returns the commit that holds the last step-done row 790ms
     ✓ with a step name returns the commit of the row before that step's latest row 559ms
     ✓ falls back to the run start commit, and null with no run 617ms
     ✓ returns the parentSha of an uncommitted row even after a later commit sweeps it in 410ms
     ✓ with no file on a feat/{FID} branch, picks that FID's run when another run is in progress 657ms
     ✓ skips a build-takeover row written inside the step it measures 478ms
     ✓ with no file on a branch that is not feat/{FID}, picks the run this branch started when another run is in progress 668ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 28ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 8ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 66ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 260ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 1205ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 392ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 443ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 10ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 188ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 19ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 11ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 57ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 133ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 34ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 38ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 1037ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 14ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 35ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 40ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 19ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1439ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 309ms
     ✓ limits execSync and execFileSync the same way 607ms
     ✓ stops a child that ignores SIGTERM at the remaining time 304ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 10ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 148ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 28ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 15911ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 8054ms
     ✓ every fence parses under zsh -n 7787ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 11401ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 11383ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 20ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 197ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 197ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 1504ms
   ✓ featureBase and defaultRange (3)
     ✓ name the origin/dev meeting point when local dev has not moved 389ms
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 613ms
     ✓ featureBase falls back to the origin/dev meeting point when local dev already contains HEAD 495ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 14ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 118ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 8ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 10ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 10ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 10ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 12ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 12ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 6ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/conventions.test.ts > registered commands > follow the conventions, and list every exit code their source can return
AssertionError: expected [ Array(1) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "bkit workflows waiting: own exit code 1 outside 3-79",
+ ]

 ❯ .bkit/core/engine/commands/conventions.test.ts:224:22
    222|         problems.push(...conventionProblems(cmd, returned));
    223|     }
    224|     expect(problems).toEqual([]);
       |                      ^
    225|     // Every registered command came from a scanned source.
    226|     const scanned = (await Promise.all(commandSources().map(exportedCo…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 205 passed (206)
      Tests  1 failed | 10670 passed | 3 skipped (10674)
   Start at  11:48:31
   Duration  734.48s (tests 96%, import 1%, transform 1%, setup 1%)

    Isolate  206 workers spawned · ~421ms startup each (spawn + environment, per file)
             at least ~21.28s faster with isolate: false — reuses workers across files instead of one per file

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798336108113-71935-93fe49c3303b-f9jWWk/reports/vitest-78498.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798336108113-71935-93fe49c3303b-f9jWWk/reports/node-78140.xml .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs scripts/ci/bkit-check-capstone.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-limits.test.mjs scripts/ci/lanes/bkit-resolve-push-base.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
  ok   collects every event-keyed site with its job and step
  ok   collects the workflow-level concurrency block and steps whose first key is not name/uses
  ok   an unregistered site is reported missing
  ok   a registry row that no longer exists is stale
  ok   a row with an unknown decision or no reason is flagged
  ok   a registered, live, reasoned site is clean

6 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs (221.971166ms)
  ok   every lane succeeded and the counted lane ran tests: passes
  ok   with a plan: scope, every lane and every count good passes
  ok   a failed lane fails, naming the lane and its result
  ok   a skipped or cancelled lane fails when the lane was expected to run
  ok   with a plan, a failed lane fails naming the run level
  ok   a lane whose result was never wired in fails
  ok   a failed scope job fails even when every lane succeeded
  ok   run_level=none with every lane skipped passes
  ok   run_level=none but a lane ran (success) fails
  ok   run_level=none but a lane ran (failure) fails
  ok   run_level=none ignores counts on skipped lanes
  ok   a lane that succeeded having run 0 tests fails
  ok   a zero written with leading zeros is still zero
  ok   a non-numeric count fails
  ok   an empty count fails by default
  ok   a positive count passes
  ok   each counted lane is checked on its own
  ok   a lane with no <LANE>_RAN variable is not count-checked
  ok   a count on a lane that did not succeed is not double-reported
  ok   a plan that is not JSON fails
  ok   an empty plan fails (a planner that emitted nothing)
  ok   a plan that is not an object, or has no run_level, fails
  ok   an unparseable plan never lets a skipped lane pass as 'nothing planned'
  ok   a <LANE>_CACHE_SKIP variable excuses no count
  ok   EMPTY_COUNT=warn turns an unreported count into a warning, not a failure
  ok   EMPTY_COUNT=warn still fails a zero or non-numeric count
  ok   an EMPTY_COUNT value other than warn is the strict default
  ok   no LANES fails: a gate that watches nothing proves nothing
  ok   a lane name that cannot be an env prefix fails
  ok   a hyphenated lane reads <LANE>_ variables with underscores
  ok   lane names tolerate spaces around the commas
  ok   exits 0 and prints a pass line when the lanes are good
  ok   exits 1 and prints ::error:: lines when a lane failed
  ok   exits 1 on a zero count, and prints ::warning:: for an unreported one
  ok   exits 1 on a plan that will not parse

35 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs (908.18275ms)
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (317.076458ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (1648.592042ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (1260.374875ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (841.78875ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (734.915875ms)
    ✔ direct cancellation waits for SIGTERM cleanup (296.143083ms)
    ✔ shell cancellation waits for SIGTERM cleanup (410.924708ms)
    ✔ direct cancellation waits for SIGINT cleanup (323.358542ms)
    ✔ shell cancellation waits for SIGINT cleanup (511.328041ms)
    ✔ direct cancellation waits for SIGHUP cleanup (279.403416ms)
    ✔ shell cancellation waits for SIGHUP cleanup (429.916625ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (593.443917ms)
    ✔ direct cancellation preserves a nested machine-lock owner (1359.223ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1376.224417ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1372.340792ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (269.795458ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (996.511458ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (134.404791ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (261.00725ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (179.776875ms)
  ✔ live-process (13281.841084ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (4321.425708ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (10258.580834ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (603.611292ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (1511.549792ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (4176.059958ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (1193.108375ms)
    ✔ preserves arguments, output and nonzero exit status (366.753417ms)
    ✔ runs an entire shell chain and retains its failure (470.578083ms)
    ✔ reports a missing command as 127 (220.593709ms)
    ✔ requires a command (140.557583ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1411.514167ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (583.262666ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (203.340917ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1577.806625ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1361.215083ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (87.385333ms)
    ✔ --hold-s and --grace-s need whole numbers (298.256ms)
    ✔ holds a real macOS assertion only while the command runs (328.628166ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3210.655958ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4957.1515ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (4000.496625ms)
  ✔ worker-pool (21634.32575ms)
  ✔ ships a command-scoped sleep prevention wrapper (149.261083ms)
✔ bkit-test-awake (21638.755833ms)
  ok   a cancelled push's changes stay in scope: base is the last green run, not event.before
  ok   no green run on the branch yet → event.before
  ok   a force-push rewrote the branch (last green head not an ancestor) → event.before
  ok   nothing at all → empty base (the planner's run-to-be-safe path)
  ok   the newest green run wins by run number, whatever order the API lists them in
  ok   no usable run → empty sha (the caller falls back to event.before)
  ok   a git failure while testing ancestry exits 0 with event.before
  ok   unparseable gh output exits 0 with event.before
  ok   a green ancestor run reports last-green-run as the source
  ok   a run list that could not be read is named in the source
  ok   local mode names origin/<branch> as the fallback
  ok   owner/repo comes out of https, ssh and scp-style remote URLs
  ok   --local, --branch and --head are read from argv
  ok   CI mode: an unreadable run list falls back to event.before and says so
  ok   local mode: last green run is an ancestor of --head → that run's head
  ok   local mode: ancestry is tested against --head, not HEAD
  ok   local mode: gh fails → origin/dev, the reason on stderr, env REPO / BEFORE_SHA unused

17 passed, 0 failed
✔ .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs (3402.427792ms)
  ok   every lane succeeded and the counted lane ran tests: passes
  ok   with a plan: scope, every lane and every count good passes
  ok   a failed lane fails, naming the lane and its result
  ok   a skipped or cancelled lane fails when the lane was expected to run
  ok   with a plan, a failed lane fails naming the run level
  ok   a lane whose result was never wired in fails
  ok   a failed scope job fails even when every lane succeeded
  ok   run_level=none with every lane skipped passes
  ok   run_level=none but a lane ran (success) fails
  ok   run_level=none but a lane ran (failure) fails
  ok   run_level=none ignores counts on skipped lanes
  ok   a lane that succeeded having run 0 tests fails
  ok   a zero written with leading zeros is still zero
  ok   a non-numeric count fails
  ok   an empty count fails by default
  ok   a positive count passes
  ok   each counted lane is checked on its own
  ok   a lane with no <LANE>_RAN variable is not count-checked
  ok   a count on a lane that did not succeed is not double-reported
  ok   a plan that is not JSON fails
  ok   an empty plan fails (a planner that emitted nothing)
  ok   a plan that is not an object, or has no run_level, fails
  ok   an unparseable plan never lets a skipped lane pass as 'nothing planned'
  ok   a <LANE>_CACHE_SKIP variable excuses no count
  ok   EMPTY_COUNT=warn turns an unreported count into a warning, not a failure
  ok   EMPTY_COUNT=warn still fails a zero or non-numeric count
  ok   an EMPTY_COUNT value other than warn is the strict default
  ok   no LANES fails: a gate that watches nothing proves nothing
  ok   a lane name that cannot be an env prefix fails
  ok   a hyphenated lane reads <LANE>_ variables with underscores
  ok   lane names tolerate spaces around the commas
  ok   exits 0 and prints a pass line when the lanes are good
  ok   exits 1 and prints ::error:: lines when a lane failed
  ok   exits 1 on a zero count, and prints ::warning:: for an unreported one
  ok   exits 1 on a plan that will not parse

35 passed, 0 failed
✔ scripts/ci/bkit-check-capstone.test.mjs (1074.896875ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (414.048083ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (1763.524083ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (1198.905417ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (959.234625ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (754.277542ms)
    ✔ direct cancellation waits for SIGTERM cleanup (340.20025ms)
    ✔ shell cancellation waits for SIGTERM cleanup (423.270125ms)
    ✔ direct cancellation waits for SIGINT cleanup (349.536375ms)
    ✔ shell cancellation waits for SIGINT cleanup (407.253625ms)
    ✔ direct cancellation waits for SIGHUP cleanup (290.72225ms)
    ✔ shell cancellation waits for SIGHUP cleanup (474.70625ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (547.771375ms)
    ✔ direct cancellation preserves a nested machine-lock owner (1183.004167ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1313.11825ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1348.068041ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (260.045042ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (977.477292ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (136.938916ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (263.246333ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (154.142375ms)
  ✔ live-process (13147.835792ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (4407.394875ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (10249.181292ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (885.524208ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (1579.32475ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (4013.189292ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (1192.735084ms)
    ✔ preserves arguments, output and nonzero exit status (481.8035ms)
    ✔ runs an entire shell chain and retains its failure (114.643125ms)
    ✔ reports a missing command as 127 (238.187375ms)
    ✔ requires a command (196.202458ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1470.98225ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (539.223375ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (197.939958ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1562.99925ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1345.353458ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (69.124167ms)
    ✔ --hold-s and --grace-s need whole numbers (295.970417ms)
    ✔ holds a real macOS assertion only while the command runs (331.062584ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3227.496541ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4946.394708ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (4055.588959ms)
  ✔ worker-pool (21779.217333ms)
  ✔ ships a command-scoped sleep prevention wrapper (190.518541ms)
✔ bkit-test-awake (21784.565292ms)
✔ gives --test-timeout from the integration budget and --test-force-exit (44.60675ms)
✔ gives the bats limit in whole seconds, 30 under CI (2.603292ms)
  ok   a cancelled push's changes stay in scope: base is the last green run, not event.before
  ok   no green run on the branch yet → event.before
  ok   a force-push rewrote the branch (last green head not an ancestor) → event.before
  ok   nothing at all → empty base (the planner's run-to-be-safe path)
  ok   the newest green run wins by run number, whatever order the API lists them in
  ok   no usable run → empty sha (the caller falls back to event.before)
  ok   a git failure while testing ancestry exits 0 with event.before
  ok   unparseable gh output exits 0 with event.before
  ok   a green ancestor run reports last-green-run as the source
  ok   a run list that could not be read is named in the source
  ok   local mode names origin/<branch> as the fallback
  ok   owner/repo comes out of https, ssh and scp-style remote URLs
  ok   --local, --branch and --head are read from argv
  ok   CI mode: an unreadable run list falls back to event.before and says so
  ok   local mode: last green run is an ancestor of --head → that run's head
  ok   local mode: ancestry is tested against --head, not HEAD
  ok   local mode: gh fails → origin/dev, the reason on stderr, env REPO / BEFORE_SHA unused

17 passed, 0 failed
✔ scripts/ci/lanes/bkit-resolve-push-base.test.mjs (3380.429583ms)
✔ format skips a changed symlink instead of failing on it (18235.980291ms)
✔ format still fails a changed regular file prettier would rewrite (2192.029833ms)
✔ passes the limit args to the node --test stage (2209.420125ms)
✔ a changed workflow or prompt file runs the text ceiling test (120314.281041ms)
✔ a changed or deleted rules master runs the text ceiling test (151.040042ms)
✔ a deleted tracked prompt file runs the text ceiling test (125.277541ms)
✔ a missing ceiling test file fails the named stage when a text path changed (105.067125ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (118.659917ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (111.406208ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (40.828958ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (2187.920875ms)
✔ prose stage passes on a clean changed covered .md file (2073.593334ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1649.083458ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1809.285833ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (7736.055084ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (4631.628416ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (4245.7865ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (14.66525ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (2562.479833ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (222.754792ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (1000.335458ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (586.99725ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (665.577958ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (718.661334ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (978.994458ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (570.230542ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (626.36075ms)
ℹ tests 118
ℹ suites 6
ℹ pass 118
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 168964.700541

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798336108113-71935-93fe49c3303b-f9jWWk/reports/bats-78MRiJ tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..46
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 556 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 499 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 447 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 418 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 429 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 417 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 396 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 443 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 438 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 456 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 543 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 432 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 610 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 408 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 1582 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 1085 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 431 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 417 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 417 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 522 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 364 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 405 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 382 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 683 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 40 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 45 ms
ok 27 stub: the response selector is cleared before running its body # in 44 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 55 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 59 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 49 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 39 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 55 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 35 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 96 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 149 ms
ok 36 refresh builds the register from the staged files, not HEAD or unstaged edits # in 840 ms
ok 37 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 651 ms
ok 38 refresh drops a file deleted in the index from the build # in 478 ms
ok 39 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 679 ms
ok 40 a run replaces the text between the markers and leaves the text outside them unchanged # in 318 ms
ok 41 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 241 ms
ok 42 an absent doc is built from the starter # in 152 ms
ok 43 a doc with one marker stops the run and is not written # in 167 ms
ok 44 a doc with the markers out of order stops the run and is not written # in 153 ms
ok 45 a hand-written doc without markers stops the run and is not written # in 162 ms
ok 46 a marker named inside a sentence is not taken for a marker line # in 165 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/bats-setup-suite.integration.test.ts .bkit/core/engine/audits/repo/rules-sync.test.ts .bkit/core/engine/audits/repo/vitest-temp-folder-git-ceiling.integration.test.ts .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts .bkit/core/engine/audits/templates/disk-prune-worktrees.integration.test.ts .bkit/core/engine/audits/templates/machine-lock.integration.test.ts .bkit/core/engine/audits/templates/settings-ask-rules.test.ts .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts .bkit/core/engine/checks/after/host-permissions.test.ts .bkit/core/engine/checks/after/host-permissions.ts .bkit/core/engine/checks/before/files.integration.test.ts .bkit/core/engine/checks/before/files.ts .bkit/core/engine/checks/before/index.test.ts .bkit/core/engine/checks/before/index.ts .bkit/core/engine/checks/tips/index.tes … [bkit] line shortened, 3125 bytes dropped

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/docs.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-utility-update-tracker.md .agents/plugins/bkit/hooks/bkit-gateguard.cjs .agents/plugins/bkit/hooks/bkit-guardrails.cjs .agents/plugins/bkit/skills/bkit-auto/SKILL.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/plugins/bkit/skills/manage/SKILL.md .agents/rules.md .agents/skills.md .agents/skills/bkit-auto/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .agents/skills/hook-development/SKILL.md .agents/skills/hook-development/examples/load-context.sh .agents/skills/hook-development/examples/validate-bash.sh .agents/skills/hook-development/examples/validate-write.sh .agents/skills/hook-development/references/advanced.md .agents/skills/hook-development/references/migration.md .agents/skills/hook-development/references/patterns.md .agents/skills/hook-development/scripts/README.md .agents/skills/hook-development/scripts/hook-linter.sh .agents/skills/hook-development/scripts/test-hook.sh .agents/skills/hook-development/scripts/validate-hook-schema.sh .agents/skills/manage/SKILL.md .agents/skills/node/SKILL.md .agents/skills/node/rules/assets/graceful-server.test.ts .agents/skills/node/rules/assets/graceful-server.ts .agents/skills/node/rules/async- … [bkit] line shortened, 15904 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.agents/docs.md --glob=.agents/rules.md --glob=.agents/skills.md --glob=.bkit/core/.agents/rules.md --glob=.bkit/core/.bkit/README.md --glob=.bkit/core/.bkit/authoring.md --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/install.md --glob=.bkit/core/.bkit/jsonl.md --glob=.bkit/core/.bkit/prompts.md --glob=.bkit/core/.bkit/providers.md --glob=.bkit/core/.bkit/templates.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/prompts/bkit-audit-generate.md --glob=.bkit/core/prompts/bkit-build-challenge-1.md --glob=.bkit/core/prompts/bkit-build-challenge-2.md --glob=.bkit/core/prompts/bkit-build-install-skills.md --glob=.bkit/core/prompts/bkit-build-plan-convert.md --glob=.bkit/core/prompts/bkit-build-plan-current.md --glob=.bkit/core/prompts/bkit-build-plan-gaps-remediate.md --glob=.bkit/core/prompts/bkit-build-plan-tasks.md --glob=.bkit/core/prompts/bkit-build-plan-tests.md --glob=.bkit/core/prompts/bkit-build-plan-verify.md --glob=.bkit/core/prompts/bkit-debug-abort-handover.md --glob=.bkit/core/prompts/bkit-debug-failure-diagnose.md --glob=.bkit/core/prompts/bkit-debug-failure-remediate.md --glob=.bkit/core/prompts/bkit-debug-failure-reproduce.md --glob=.bkit/core/prompts/bkit-debug-failure-soak.md --glob=.bkit/core/prompts/bkit-design-brainstorm-ideate-1.md --glob=.bkit/core/prompts/bkit-design-brainstorm-ideate-2.md --glob=.bkit/core/prompts/bkit-design-brainstorm-ideate-3.md --glob=.bkit/core/prompts/bkit-design-generate.md --glob=.bkit/core/prompts/bkit-design-organise.md --glob=.bkit/core/prompts/bkit-design-review-1.md --glob=.bkit/core/prompts/bkit-design-review-2.md --glob=.bkit/core/prompts/bkit-design-spike.md --glob=.bkit/core/prompts/bkit-design-update.md --glob=.bkit/core/prompts/bkit-plan-generate.md --glob=.bkit/core/prompts/bkit-plan-review-1.md --glob=.bkit/core/prompts/bkit-plan-review-2.md --glob=.bkit/core/prompts/bkit-plan-scope-check.md --glob=.bkit/core/prompts/bkit-plan-update.md --glob=. … [bkit] line shortened, 1124 bytes dropped

 .agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/prompts/bkit-design-generate.md
 42:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 3 warnings and 0 suggestions in 69 files.
passed: true
skipped: null
files: 69

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> tsc -p tsconfig.test.json


[bkit:gate:changed] failed: unit
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] 4 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 2168 of 5298 lines (186 KB of 477 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
