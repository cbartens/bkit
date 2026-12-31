
> @cbartens/bkit@6.4.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/context.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose-raised.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/manage/SKILL.md .agents/rules.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/manage/SKILL.md .bkit/cli.md .bkit/core/.agents/context.md .bkit/core/.agents/rules.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/lint-staged.integration.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/templates/context-templates.test.ts .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts .bkit/core/engine/ … [bkit] line shortened, 7311 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps

stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 103902ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1622ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 375ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 548ms
     ✓ aborts a rebase only when one is in progress 554ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 515ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 531ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 584ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 787ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 476ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 592ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 433ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1001ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 347ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 307ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 989ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1005ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 560ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 453ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 428ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 432ms
     ✓ skips an error file in the log folder that is a directory 430ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 407ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 508ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 557ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 501ms
     ✓ a debug run in SOAK mode always needs a handover 431ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 807ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 842ms
     ✓ workflows fail derives every closed-list cause and validates --cause 4156ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 496ms
       ✓ counts subagents of an earlier chat the run's session rows name 470ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1053ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 529ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1215ms
       ✓ records no context block, and still closes, outside a Claude Code session 456ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 430ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 458ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 445ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 438ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 775ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 472ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 547ms
     ✓ records ending held and publish false on the workflow-done row 528ms
     ✓ defaults the close row to ending done 488ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 507ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 469ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 489ms
     ✓ always writes the telemetry, whatever the runtime 438ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 335ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 443ms
     ✓ an unwritable stats path is logged and never fails the close 431ms
     ✓ appends the completeness row before the workflow-done row 492ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 444ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 428ms
     ✓ writes one completeness row per close 784ms
     ✓ leaves out the previous run's rows that share a second with this run's start 457ms
     ✓ still closes when the completeness check throws 461ms
     ✓ still closes when the completeness row write throws 463ms
     ✓ ship: run.pr, size of the squash commit, and coverage 511ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 736ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 522ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 603ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 925ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 524ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 980ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 508ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 442ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 466ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 494ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 539ms
     ✓ --record-step writes the close step's row before workflow-done 420ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 461ms
     ✓ --number without --outbox is a usage error 474ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1966ms
     ✓ preserves unlanded file deletions and ledger additions on close 4346ms
     ✓ preserves dirty work and uncertain branch evidence during close 4229ms
     ✓ preserves a local feature ref changed after its cleanup proof 5102ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2475ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1659ms
     ✓ a close that landed releases the lock 2512ms
     ✓ removes the worktree before it releases the lock 2432ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3020ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14341ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4768ms
       ✓ closePr refuses when the PR base is unknown 2474ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2657ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (366 tests) 106928ms
   ✓ bkit decisions skip (9)
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 368ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 1071ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 445ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 349ms
     ✓ recommends Decide when the last round changed no source 346ms
     ✓ recommends Try again when the last round made progress 387ms
     ✓ Try again is offered for every base verdict 539ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 687ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 373ms
   ✓ bkit decisions route (29)
     ✓ decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps 1362ms
     ✓ decisions route recovers missing verification commits without an allowance or tick 771ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 337ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 348ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 403ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 330ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 424ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 2760ms
     ✓ decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop 1306ms
     ✓ decisions counts --loop=fix words Q1 so yes accepts Try again when recommending a raised attempt 615ms
     ✓ decisions counts does not promise a raised round that counters progress would run at normal 394ms
     ✓ decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds 3783ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1648ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 1845ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1239ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1409ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 922ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 548ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 1539ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 554ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (4)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 313ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (10)
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 302ms
     ✓ decisions route follows the owner's recorded answer in a headless run 479ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 513ms
   ✓ bkit decisions apply --by=manager (61)
     ✓ apply --by=manager refuses a reason that names the network allowlist 307ms
     ✓ apply --by=manager refuses .envrc, .env-prod, sentence-final .env, and backslash CI workflow paths 431ms
     ✓ apply --by=manager refuses .envrc, sentence-punctuated .env, backslash CI workflow paths, and secrets files 730ms
     ✓ apply --by=manager refuses Sensitive files-titled Fix code not gates, exception-refused, or Fixable: false items and CHALLENGE overflow architectural findings mentioning protected files 413ms
     ✓ apply and record --by=manager refuse colon-, equals-, comma-, brace-, and slash-delimited .env and secrets paths 1095ms
     ✓ apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths 1696ms
     ✓ apply --by=manager refuses a ruling-out step while another option is left 527ms
     ✓ apply --by=manager writes the guard files that the question names onto its row 1215ms
     ✓ apply --by=manager refuses a guard fix when a must-block case changed or went 1100ms
     ✓ apply --by=manager accepts a guard fix that only adds must-block cases 457ms
     ✓ apply --by=manager compares the cases when the question names only a case file or the hook folder 4181ms
     ✓ apply --by=manager refuses a guard fix when a line of shell-permissions.test.ts went 430ms
     ✓ apply --by=manager compares the cases when the question names shell-lex.js or a host deny list 1184ms
     ✓ apply --by=manager refuses a consumer's own hook when there are no must-block cases 1683ms
     ✓ apply --by=manager compares the cases when the question names the shell lexer 1195ms
     ✓ apply --by=manager refuses an edit guard fix when a line of its test went 2990ms
     ✓ apply --by=manager refuses a guard fix when a line of a host's hook command test went 2725ms
     ✓ apply --by=manager refuses a guard fix when a line of a hook test that no list names went 1004ms
     ✓ apply --by=manager compares the cases when the question names only a hook test that no list knows 927ms
     ✓ apply --by=manager compares the cases on a plan review Accept that lists only a hook test 895ms
     ✓ decisions record compares the cases when the question names only a hook test 855ms
     ✓ apply --by=manager compares the cases when only the plan task of the question names a guard file 1728ms
     ✓ apply --by=manager compares the cases when the question names a hook test without its folder 2711ms
     ✓ apply --by=manager compares the cases when the question names a hook source that no list names 4479ms
     ✓ apply --by=manager keeps an unrelated question when a case of the branch changed, and refuses the guard task's 537ms
     ✓ record --by=manager compares the cases for a hook source by any name and stores the guard files 2625ms
   ✓ bkit decisions record --workflow=debug --by=manager (15)
     ✓ record --by=manager refuses a host permission or hook registration file 449ms
     ✓ decisions record and apply --by=manager bind managedRunFor and evidence lookup to the target file checkout and refuse cross-repo, outside-checkout, and worktree-superseded owner decisions 338ms
     ✓ decisions record --workflow=debug --by=manager rejects non-Approve choices and CI, env, or secrets paths in --chose 399ms
     ✓ apply and record --by=manager refuse docs/decisions.jsonl:line evidence pointing to agent-decided or superseded rows 422ms
   ✓ UNPROVEN attended worker guard and verified manager closures (12)
     ✓ apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed) 468ms
     ✓ apply --by=manager refuses UNPROVEN Accept on missing-proof, verdict-not-equivalent, blob-drift, block-drift, file-hash-drift, and title-unparseable with exit 7 and canonical [bkit-decisions] diagnostics 945ms
     ✓ mixed-batch UNPROVEN pause lets manager close provable item while refusing weakened or unprovable item atomically, keeping standalone runs owner-only, and counting managerVerifiedClosures 317ms
     ✓ decisions pending skips verified manager UNPROVEN closure applied via apply --by=manager while surfacing ordinary Accept (assumed) items for /bkit-ship 381ms
     ✓ decisions answers emits verified and proofRef when bound, flags verified manager UNPROVEN closure after marker removal, and keeps --by=owner available 308ms
     ✓ apply --by=manager verifies live UNPROVEN proof hashes from the decision file's linked-worktree root rather than ctx.cwd 324ms
     ✓ apply --by=manager accepts an unmodified candidateBlock null test file containing non-UTF-8 bytes 306ms
     ✓ apply --by=manager refuses double-prefixed UNPROVEN Accept option without bypassing verifyUnprovenProofOnDisk containment or blob-drift checks 457ms
   ✓ PLAN_REVIEW sensitive-file authorization (5)
     ✓ owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits 898ms
     ✓ decisions answers, check, apply --by=worker and route resolve Plan: against the decision checkout root when build.plan.ask is false 399ms
     ✓ decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses 732ms
   ✓ the questionHash of a plan review answer (7)
     ✓ an owner Accept does not approve a PLAN_REVIEW list written after it 379ms
     ✓ decisions apply stores the questionHash of a plan review for owner, manager and worker answers 586ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (359 tests) 154700ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 2714ms
   ✓ steps finish build-plan-tasks without --plan refuses to read a symlinked or outside-checkout runPlanPath target 390ms
   ✓ steps finish CODE_STEPS guard escaping runPlanPath symlinks and refuse uncontained --plan on gaps-remediate 474ms
   ✓ steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout 367ms
   ✓ steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root 397ms
   ✓ reviewer repair paths (11)
     ✓ accepts section suffixes and ignores commented completion sections 359ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 2678ms
     ✓ requires nonempty unfenced reviewer sections 358ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 813ms
     ✓ finishes a CI round only with its own failed job count 360ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 417ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 421ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 444ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 438ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 351ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 492ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 418ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 358ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 345ms
       ✓ keeps derived text out of comment bodies and commit descriptions 427ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 304ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 370ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 499ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 435ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 469ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 775ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 515ms
     ✓ --post needs --number; without --post there is no tracker key 307ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 301ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 440ms
     ✓ writeStepRow refuses when a recorded path changed 604ms
     ✓ writeStepRow appends its commit sha to the record 477ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 544ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (59)
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 3873ms
     ✓ steps finish refuses a third output from a successful graph refresh 650ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 1834ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 1379ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 4169ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 501ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 399ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 483ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured 1371ms
       ✓ steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS 1361ms
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 1450ms
       ✓ steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1 1483ms
       ✓ steps finish records trend, tier, model, and effort on raised and normal fix-step rows 1201ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 312ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1009ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 682ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 646ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 855ms
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 1941ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 377ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 366ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 445ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 493ms
     ✓ the tests step's finish passes its own group's and taken-over tests 867ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 358ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 355ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 321ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 383ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 512ms
     ✓ the refusal names the recorded baseline to restore 420ms
     ✓ refuses a later code step that changes a BLOCKED change again 425ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 460ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 861ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 384ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 346ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 432ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 419ms
     ✓ the same contradicted finish run again adds no second task or row 497ms
     ✓ exit 11 adds a takeover while the owning task is open 402ms
     ✓ a mixed refusal names both tests and words the problem for each kind 449ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 412ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 319ms
     ✓ preserves the baseline blob in a legacy additive change record 385ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 743ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 542ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 801ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 688ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 367ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 338ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 472ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 669ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 815ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 455ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 710ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 403ms
     ✓ does not count an artifact the run found committed when it started 483ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 500ms
     ✓ commits a bkit.workflows change that only rewords comments 499ms
     ✓ commits a package.json change outside bkit.workflows 512ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 806ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 303ms
     ✓ reads None under ## CRITICAL as zero items 314ms
     ✓ never counts the gap-count line 2 gaps, both `Fixable: true`., however it ends 343ms
     ✓ never counts the gap-count line Gap count: 1 (one root cause across TASK 6, TASK 7 and TASK 8), however it ends 350ms
     ✓ counts a first gap line that carries no list marker 305ms
   ✓ bkit steps finish — a build code step makes the generated output current first (51)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 675ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1265ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes (8)
       ✓ null/no-workflows 749ms
       ✓ null/with-workflows 730ms
       ✓ array/no-workflows 733ms
       ✓ array/with-workflows 756ms
       ✓ string/no-workflows 841ms
       ✓ string/with-workflows 779ms
       ✓ deleted/no-workflows 789ms
       ✓ deleted/with-workflows 878ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes (10)
       ✓ deleted/no-workflows 780ms
       ✓ deleted/with-workflows 765ms
       ✓ null/no-workflows 910ms
       ✓ null/with-workflows 1004ms
       ✓ array/no-workflows 876ms
       ✓ array/with-workflows 807ms
       ✓ string/no-workflows 765ms
       ✓ string/with-workflows 757ms
       ✓ number/no-workflows 736ms
       ✓ number/with-workflows 776ms
     ✓ steps finish bounds generation and records timeout without committing 1251ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1222ms
     ✓ the gaps-remediate and holistic steps build the output too 1887ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 534ms
     ✓ an empty bkit:generate script counts as undeclared 542ms
     ✓ a step that is not a code step never runs bkit:generate 510ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1661ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1642ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1568ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 505ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 758ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1174ms
     ✓ --commit=none does not run bkit:generate 314ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 758ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1293ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 910ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1344ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 2107ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 4003ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 967ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1004ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 687ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 902ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 772ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 828ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 800ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 792ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 783ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1417ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 515ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 394ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 518ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 526ms
   ✓ bkit steps finish — compaction advice (9)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1219ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1531ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1401ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1099ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 845ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 1052ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 694ms
     ✓ steps finish fails before posting tracker comments or appending compaction-advice when installed raised pin is missing 336ms
   ✓ steps finish build-challenge shared findings (10)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 364ms
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 605ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 410ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 308ms
     ✓ allows build-test-proof steps finish when evidence packet holds untrusted PENDING or exhausted retry left verdict PENDING 358ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 64242ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1259ms
   ✓ preserves the requested event for selected-workflow verification 560ms
   ✓ requires selected other-workflow success at the exact pushed head 1922ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1010ms
     ✓ a CI selection keeps the failed job names, capstone left out 496ms
     ✓ filters branch and PR discovery by configured workflow and exact head 544ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1421ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1316ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1178ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1120ms
     ✓ checks the named repository base and fails closed on missing evidence 444ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 304ms
     ✓ rejects MCP capstone jobs belonging to another run 400ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 444ms
     ✓ --fetch refreshes origin/<branch> before gating 509ms
     ✓ --repo scopes --pr resolution (2)
       ✓ reads the head from the named repo, not the checkout's own PR 468ms
     ✓ config (5)
       ✓ capstone and CI workflow resolve from package.json when not passed 384ms
       ✓ a configured capstone that is a job in the run passes; one that is not is absent (13) 851ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 529ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1099ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 403ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 583ms
     ✓ a failed re-trigger push names the cause in the log 380ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 767ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1444ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 570ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 410ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 505ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 501ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 659ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 714ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 364ms
     ✓ CLI: verdict JSON, body scan, exit codes 515ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 321ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1599ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 961ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 918ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 948ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 669ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 320ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 392ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1253ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 396ms
       ✓ without --repo no call gains a --repo flag 401ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 2120ms
     ✓ exits 1 when the PR head cannot be read, 80 when gh needs auth 309ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 496ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 361ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 426ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 310ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 307ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 490ms
     ✓ debug: a failure test run is a failed run 350ms
     ✓ debug: a timed_out test run is a failed run 327ms
     ✓ debug: a startup_failure test run is a failed run 328ms
     ✓ debug: a test run still in progress or cancelled is not returned 304ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 320ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 544ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 410ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 647ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 410ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 362ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1917ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 373ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 324ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 353ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 394ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 453ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 436ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 469ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 463ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 507ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (308 tests) 91772ms
   ✓ closed workflow runs do not supply a slop base to the full gate 919ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 691ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3262ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1338ms
   ✓ Darwin helper clock identity (5)
     ✓ expires a persisted helper when the Darwin boot session changes 376ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 999ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 406ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 387ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 389ms
     ✓ a log under the outbox is named main-checkout relative in the record 393ms
     ✓ a log small enough is copied whole: not clamped, raw null 359ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 342ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 899ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 337ms
     ✓ numbers runs within the workflow's active run and per step 908ms
     ✓ tests run --file records the tested snapshot on its test-run row 418ms
     ✓ a FAIL test-run row records each failing case as file and name 396ms
     ✓ a PASS test-run row records no failed tests 995ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 380ms
     ✓ preserves the formal result when local evidence capture is unavailable 2041ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 1119ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1013ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 804ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1250ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 874ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 571ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 636ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 590ms
     ✓ a deleted file that no file mentions passes and the log says so 427ms
     ✓ a failed importer search runs the whole check 564ms
     ✓ --changed-since=feature-base starts at the feature's start commit 651ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 491ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 401ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 409ms
     ✓ a failing required push gate leaves the failed marker 377ms
     ✓ uncommitted code blocks the receipt until it is committed 720ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 709ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 344ms
     ✓ a planned test absent from a loaded report is a missing gap 305ms
     ✓ a file that fails to load is a red of kind red-not-loaded 525ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 332ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 471ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 475ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 348ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 868ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 322ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 479ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1054ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 567ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 502ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 637ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 722ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 641ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 709ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 421ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 747ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 497ms
     ✓ green: lists each gap kind, with the runner output 564ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 974ms
       ✓ green keeps an excepted existing test that fails as not-green 374ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 360ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 517ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 488ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 334ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 579ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1996ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 660ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 500ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 725ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 602ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ within one run, a change after the red is touched even when it is committed 482ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 389ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 594ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 439ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 469ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 944ms
   ✓ Step 7 red-failure capture and red-replayed folding (5)
     ✓ captures scrubbed bounded failureMessage and failureDetail on tests red 422ms
     ✓ folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red 322ms
     ✓ keeps unproved block-null test drifted and unproven when a sibling test in the same file clears as red-replayed 314ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 372ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 439ms
     ✓ staging failure: exit 4 and no commit is created, no false success 457ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 365ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 536ms
> [bkit] TRUNCATED HERE — 57 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 450ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 412ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 304ms
       ✓ real appended decision revisions reach only their run summary after resume 1315ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 5852ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 4357ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1765ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 2081ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1416ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2914ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1851ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1572ms
> [bkit] TRUNCATED HERE — 62 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (156 tests) 14651ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 404ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 1069ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 393ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 567ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 2347ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 1119ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 420ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 2127ms
     ✓ waiting locates the feature build from main for ship and debug 981ms
     ✓ waiting exits 0 for a completed or failed run 352ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 702ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 566ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 544ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 399ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1362ms
     ✓ --flush with nothing to record commits and pushes nothing 757ms
     ✓ --flush carries the named worktree's logs into the dev commit 1273ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1656ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1972ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1745ms
     ✓ closePr titles the PR by the record it carries 1689ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13832ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3227ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3825ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2550ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2183ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2125ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2311ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2510ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3444ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13716ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2279ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2419ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1919ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1010ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 6847ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 314ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 449ms
     ✓ names the branch, not the remote-tracking ref, in each URL 468ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1107ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 575ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 489ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 466ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 2038ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 767ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2987ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 3000ms
       ✓ a run closed by workflow-failed keeps no parked copy 2776ms
       ✓ a run closed by workflow-done keeps no parked copy 2869ms
       ✓ a FAILED run gets no row 2202ms
       ✓ a DONE run gets no row 2013ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1810ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 539ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1384ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 675ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1285ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 504ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1278ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 393ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 536ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 450ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 580ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 599ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-fsJBmt/architecture.md — skipping (expected exactly one start/end)
> [bkit] TRUNCATED HERE — 57 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (39 tests) 274ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (131 tests) 27886ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 4100ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 3917ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 691ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress sums build-group-gate failures with loop verify and preserves legacy check/fix including build-failure-remediate 600ms
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 4855ms
     ✓ counters progress raises on repeats during closing or unknown after round one 2814ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 1532ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 2093ms
     ✓ counters progress keeps holistic completedRounds active-run scoped while resetting alreadyRaised after clean PASS 1035ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1177ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1398ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1080ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1172ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1036ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 572ms
     ✓ runs the full gate for replayed debug code 778ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1114ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 943ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 988ms
     ✓ a push that fails without a server answer is returned once, never retried 826ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1206ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 836ms
     ✓ lands from a clone whose fetch refspec omits dev 1004ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 1084ms
> [bkit] TRUNCATED HERE — 54 lines omitted. Dropped content was NOT read.
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 634ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 333ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 338ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 669ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 989ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 385ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1340ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 490ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 43461ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 545ms
     ✓ names each net-new and worsened finding in the log and the JSON 329ms
     ✓ fails on a net score rise with no net count change 334ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 346ms
     ✓ treats a net score at or below 0.001 as float noise 358ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 371ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 363ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 346ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 337ms
     ✓ exits 4 on a dropped net field instead of silently passing 329ms
     ✓ exits 4 on no summary instead of silently passing 345ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4126ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1098ms
     ✓ a genuinely new finding fails the gate 853ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 901ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 837ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 551ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 482ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 334ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 495ms
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 531ms
     ✓ refuses a code conflict and aborts the rebase on the spot 475ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 718ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 501ms
     ✓ produces byte-identical output to merge=union 1139ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 699ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 840ms
     ✓ refuses a lockfile whose regenerate command fails 559ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 859ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 783ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 475ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 516ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 589ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 738ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 437ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 368ms
       ✓ runs (0) with the landed path count once dev moved 713ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 362ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 480ms
         ✓ compares with origin/dev when local dev is behind it 736ms
         ✓ names the ref it skipped on when local dev and origin/dev match 397ms
         ✓ errors (2) when --against is given as well 348ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 760ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1200ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1683ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 436ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 635ms
     ✓ --mode=abort pushes when the branch has no open PR 592ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 496ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 429ms
     ✓ --open-pr carries the MCP answer and skips gh 560ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 858ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 954ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2248ms
     ✓ skip-ci HEAD on the replay is refused 672ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1789ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 619ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1002ms
     ✓ a fetch that fails exits 10 431ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 570ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 597ms
     ✓ scan-diff attributes deletion to its old test ins… 593ms
     ✓ scan-diff consumes each moved assertion once and … 665ms
     ✓ scan-diff does not match identical assertions fro… 649ms
     ✓ scan-diff does not match the same leaf test name … 590ms
     ✓ scan-diff does not match a same-named test with d… 654ms
     ✓ scan-diff does not match a same-named test with c… 682ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 646ms
     ✓ --paths with no match exits 1 569ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 470ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 791ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 860ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 569ms
     ✓ scan-diff ignores a removed comment in a test file 535ms
     ✓ scan-diff ignores an assertion moved within the file 534ms
     ✓ scan-diff still reports a removed assertion 576ms
     ✓ scan-diff reports an assertion re-added only outside the test file 549ms
     ✓ scan-diff finds an added pytest mark skip 613ms
     ✓ scan-diff finds an added unittest skip 562ms
     ✓ scan-diff finds an added bare skip call 673ms
     ✓ scan-diff ignores a quoted skip in a documentation file 638ms
     ✓ scan-diff ignores a marker literal in a non-test source file 570ms
     ✓ scan-diff ignores an assertion whose expectation changed 568ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 668ms
     ✓ scan-diff reports a deleted test file 705ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 459ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 497ms
     ✓ reports undeclared and runs nothing with an empty script 495ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 664ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 763ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 522ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 32322ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 2137ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2200ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1906ms
     ✓ does not fall back through a malformed later success receipt 1014ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 602ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 691ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 786ms
     ✓ a gate that has not finished leaves no failed receipt 542ms
     ✓ the restore step leaves another worktree's .failed file alone 457ms
     ✓ a pending attempt whose process is gone is not treated as running 1808ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1734ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 553ms
     ✓ does not record a committed tree 488ms
     ✓ records no proof for a failed gate or lighter gate 783ms
     ✓ requires integration proof when integration is declared 850ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1595ms
> [bkit] TRUNCATED HERE — 95 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 3246ms
     ✓ publishes local code with a CI running head before bookkeeping 3273ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4168ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2980ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2032ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2717ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1352ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1518ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2299ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1413ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1419ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 902ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 961ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 609ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1330ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1294ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1204ms
     ✓ --merge-docs skips an empty bkit:generate script 1028ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 831ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1244ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1623ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1088ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1305ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1815ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1019ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 515ms
     ✓ exits 10 when the fetch fails 527ms
     ✓ refuses --merge-docs with --head, and an unknown --head 516ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1366ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1236ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1161ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1123ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1306ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1147ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 856ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1143ms
     ✓ a failed install stops ship (16) 978ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1155ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1026ms
     ✓ exits 10 when the fetch fails 852ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 584ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 2270ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1911ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1534ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 865ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2848ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.

 ✓ .bkit/core/engine/tools/instructions.test.ts (154 tests) 49039ms
   ✓ tracker-workflow-labels and workflow-labels include bkit:question cleared at start and failure 585ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 576ms
   ✓ the corpus matches the instructions store (9)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ a host-made linked worktree holds the run 338ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1331ms
     ✓ runGit names ENOBUFS when output passes the limit 689ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 777ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1028ms
 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (69 tests) 46093ms
   ✓ bkit-text-ceiling check (6)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit-text-ceiling lower on the staged text (14)
     ✓ worktree lower preserves staged defaults and refuses increases 783ms
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 736ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 487ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 421ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ lower --worktree refuses before counting while a prompt file is unmerged 800ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 755ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1755ms
> [bkit] TRUNCATED HERE — 59 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 728ms
     ✓ counts files committed since --base 421ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 543ms
     ✓ runs nothing and exits 0 when no file changed 331ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 342ms
> [bkit] TRUNCATED HERE — 620 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 479 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 911 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 355ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1079ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 349ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (38 tests) 2124ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (172 tests) 13651ms
   ✓ buildSummary (67)
     ✓ a manager-approved guard fix that changed a must-block case gives FAIL 398ms
     ✓ a guard fix that names only a case file or the hook folder gives FAIL when a case went 1936ms
     ✓ a guard fix that names only a hook test no list knows gives FAIL when a line of it goes 338ms
     ✓ workflows summary keeps the guard FAIL after the build is started again 329ms
     ✓ workflows summary keeps the guard FAIL after debug is started again 382ms
     ✓ a newer owner answer to the same question ends the guard check of an earlier run 511ms
     ✓ an owner answer to a different question with the same title keeps the guard check of an earlier run 378ms
     ✓ a guard fix approved before a restart is still checked when workflows start moved its question away 3591ms
     ✓ a guard fix that names the shell lexer gives FAIL when a case went 385ms
     ✓ an edit guard fix gives FAIL when a line of its test went 809ms
     ✓ a guard fix gives FAIL when a line of a host's hook command test went 1096ms
     ✓ a guard fix gives FAIL when only the plan task of the question names the guard file and a case went 397ms
     ✓ a guard fix that names a hook test without its folder gives FAIL when a case went 993ms
     ✓ a guard fix that names a hook source no list names gives FAIL when a case went 962ms
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 315ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (73 tests) 7616ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 2093ms
     ✓ applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match 329ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 500ms
     ✓ rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files 345ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 2114ms
     ✓ does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof 330ms
     ✓ round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks 469ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 432ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 1770ms
     ✓ does not flag stale receipts as omitted when a test reverted to a live red-replayed proof or drifted before a later apply pass 393ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (32 tests) 2416ms
   ✓ runTestFile (2)
     ✓ terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 1460ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (109 tests) 190ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (61 tests) 1987ms
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (23 tests) 1607ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 304ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 519ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (214 tests) 14641ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
   ✓ bkit prs open (42)
     ✓ creates the PR with the github marker first and the plan in the bkit block 355ms
     ✓ retries a failed create once, and exits 5 when it fails twice 321ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1525ms
> [bkit] TRUNCATED HERE — 70 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 389ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1338ms
     ✓ a refused dev push is logged, never fails the close 1173ms
     ✓ an unreachable remote is logged, never fails the close 453ms
 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 117ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (52 tests) 105ms
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 69 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 320ms
     ✓ counts commits behind origin/dev and the divergence age 418ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 561ms
   ✓ bkit repo info — where the wired tracker's issues live (12)
     ✓ prints nulls under github without a board, and for keys left unset 475ms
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
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored; its keys are in .agents/plugins/bkit/.env.bkit-cloud)

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (14 tests) 1092ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (18 tests) 843ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 5880ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 477ms
     ✓ follows summary cursors even when the first page is shorter than the limit 338ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 301ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 389ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 433ms
     ✓ follows summary cursors even when the first page is shorter than the limit 420ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 363ms
     ✓ reports an unread remainder at the page cap 319ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (26 tests) 296ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 107ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (71 tests) 273ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 91ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 74ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798672006621.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798672006625.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798672006626.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1798672006638.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 32ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (30 tests) 1651ms
   ✓ tipsText pending plan reviews (2)
     ✓ tipsText merges worktree and main-checkout pending plan reviews and tolerates malformed status.jsonl and null tipsBase 591ms
 ✓ .bkit/core/engine/ledgers/journal.test.ts (20 tests) 612ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (28 tests) 87ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 90ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 310ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 84ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 31ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (35 tests) 40594ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 547ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 682ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 492ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 2386ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 662ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 1049ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 2436ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 1980ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 1926ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 6128ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 4602ms
   ✓ a rerun decided in an earlier attempt does not decide the current round 809ms
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 1678ms
   ✓ post-fix progress includes intermediate commits since the preceding step 4733ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 2618ms
   ✓ only tests pause early on stuck or worse progress 2904ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 881ms
   ✓ loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows 708ms
   ✓ loops next counts fix rounds for verify and tests and continues tests on stuck or worse when ask is false 1662ms
   ✓ loops next emits completedFixes + 1 for post-fix pauseAttempt at the loop limit 458ms
   ✓ loops next counts verify rounds that only restored loosened tests towards the limit 411ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (14 tests) 47ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 36ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 30ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (6 tests) 13ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 414ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 609ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 1652ms
   ✓ bkit setup protect-main — apply (5)
     ✓ PUTs the policy requiring the default capstone check 319ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 2495ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 932ms
     ✓ validates adapted legacy and fallback context through the same receipt path 340ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 118ms
(node:93437) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:93437) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:93437) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:93437) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:93437) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:93437) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:93437) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:93437) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:93437) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:93437) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:93437) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:93437) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:93437) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:93437) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:93437) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:93437) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:93437) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/ci-scripts.test.ts (30 tests) 25301ms
   ✓ unit slots and workers stay within the supplied budget 347ms
   ✓ CI without a lock uses the documented fallback and honours an override 387ms
   ✓ shipped copy-and-own test files (6)
     ✓ ci/bkit-test-awake.test.mjs passes when run on its own 19275ms
     ✓ ci/lanes/bkit-resolve-push-base.test.mjs passes when run on its own 2791ms
   ✓ bkit-check-capstone (10)
     ✓ passes its own copy-and-own test file (bkit's own copy) 412ms
   ✓ template verbose marker step (manual run) (4)
     ✓ verbose marker step writes the TURBO_LOG_LEVEL value the job-level env sets on a marked push 323ms
     ✓ verbose marker step fixture commits under a global git config that signs commits 304ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 22ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (14 tests) 151ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 51ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-AW0rle/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zXKBMO/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zXKBMO/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zXKBMO/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zXKBMO/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zXKBMO/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zXKBMO/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zXKBMO/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zXKBMO/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zXKBMO/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zXKBMO/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DKF98r/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DKF98r/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DKF98r/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DKF98r/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DKF98r/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DKF98r/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DKF98r/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DKF98r/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DKF98r/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DKF98r/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DKF98r/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LTQgoN/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LTQgoN/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LTQgoN/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LTQgoN/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LTQgoN/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LTQgoN/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LTQgoN/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LTQgoN/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LTQgoN/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LTQgoN/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-LTQgoN/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QTl4uQ/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QTl4uQ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QTl4uQ/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QTl4uQ/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QTl4uQ/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QTl4uQ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QTl4uQ/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QTl4uQ/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QTl4uQ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QTl4uQ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9Dqlwx/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9Dqlwx/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9Dqlwx/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9Dqlwx/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9Dqlwx/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9Dqlwx/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9Dqlwx/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9Dqlwx/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9Dqlwx/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9Dqlwx/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9Dqlwx/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9Dqlwx/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9Dqlwx/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9Dqlwx/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9Dqlwx/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9Dqlwx/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9Dqlwx/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9Dqlwx/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9Dqlwx/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-9Dqlwx/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 475ms
 ✓ .bkit/core/engine/commands/workflow/test-identity.test.ts (6 tests) 1518ms
   ✓ blobText (2)
     ✓ blobText returns null when git output is cut and git still exits 0 1312ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (26 tests) 36ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 29ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 1050ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 134ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 69ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 7821ms
   ✓ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 440ms
     ✓ commits only a literal filename containing pathspec characters 1587ms
     ✓ all-months bookkeeping requires an explicit caller allowance 355ms
     ✓ subdirectory root checks HEAD ancestors relative to root 1749ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 306ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 3382ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (10 tests) 31ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 24ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 23ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (9 tests) 14ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 11ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 43ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 11ms
 ✓ .bkit/core/engine/audits/workflows/language-server-switch.test.ts (4 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (6 tests) 50ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 821ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 499ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 217ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 27ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 9ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 40ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 18ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 13ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 37ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 25ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 1733ms
   ✓ guardRepoConfig (6)
     ✓ fails a fixture identity written through a leaked GIT_DIR, and removes it 307ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 41ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 32ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 212ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 153ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 1383ms
   ✓ documented read-only ledger helper (11)
     ✓ keeps numeric winners, later ties and implicit ACTIVE rows before filtering 593ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 19ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1425ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 309ms
     ✓ limits execSync and execFileSync the same way 604ms
     ✓ stops a child that ignores SIGTERM at the remaining time 303ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 267ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 22ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 3291ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 3282ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 22ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 236ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 11ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 28ms
(node:41503) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:41503) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:41503) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:41503) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 55ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 104ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 87ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 72ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 27ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 950ms
   ✓ bkit tests jump (4)
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 381ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 24ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 42ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 14ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 11ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 11ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 2968ms
   ✓ stepBase (7)
     ✓ returns the commit that holds the last step-done row 468ms
     ✓ with a step name returns the commit of the row before that step's latest row 412ms
     ✓ falls back to the run start commit, and null with no run 393ms
     ✓ with no file on a feat/{FID} branch, picks that FID's run when another run is in progress 474ms
     ✓ skips a build-takeover row written inside the step it measures 402ms
     ✓ with no file on a branch that is not feat/{FID}, picks the run this branch started when another run is in progress 548ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 77ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 27ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 9ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 90ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 31ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 96ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 8ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 11ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 1125ms
   ✓ featureBase and defaultRange (3)
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 502ms
     ✓ featureBase falls back to the origin/dev meeting point when local dev already contains HEAD 324ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 6ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 7ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 14ms
 ✓ .bkit/core/engine/shared/decision-order.test.ts (4 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 11ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 13ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 7ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 7932ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 5602ms
     ✓ every fence parses under zsh -n 2301ms

 Test Files  211 passed (211)
      Tests  11382 passed | 3 skipped (11385)
   Start at  08:59:06
   Duration  481.17s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798671545737-96540-a29384e2f333-OaL4IN/reports/vitest-96819.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798671545737-96540-a29384e2f333-OaL4IN/reports/node-96791.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-powers.test.mjs scripts/gate/bkit-gate-changed.test.mjs scripts/harvest/bkit-harvest.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (166.417583ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (470.890417ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (455.420833ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (413.457416ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (679.457291ms)
    ✔ direct cancellation waits for SIGTERM cleanup (201.106292ms)
    ✔ shell cancellation waits for SIGTERM cleanup (320.067917ms)
    ✔ direct cancellation waits for SIGINT cleanup (214.517667ms)
    ✔ shell cancellation waits for SIGINT cleanup (338.731125ms)
    ✔ direct cancellation waits for SIGHUP cleanup (210.058666ms)
    ✔ shell cancellation waits for SIGHUP cleanup (327.405084ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (461.858208ms)
    ✔ direct cancellation preserves a nested machine-lock owner (1280.982958ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1377.256458ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1151.584375ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (160.319584ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (892.198542ms)
    ✔ a Ctrl-C ends the wrapper when the program that started it dies at once and the shell takes the terminal back (2788.0775ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (120.311459ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (263.195958ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (132.367417ms)
  ✔ live-process (12261.775958ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3934.818167ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (9921.144542ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (437.807292ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (1010.903709ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3660.492583ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (613.675375ms)
    ✔ preserves arguments, output and nonzero exit status (119.996375ms)
    ✔ runs an entire shell chain and retains its failure (67.275333ms)
    ✔ reports a missing command as 127 (67.090833ms)
    ✔ requires a command (61.220083ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1298.761208ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (329.246917ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (149.125334ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1462.556958ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1292.23925ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (74.171708ms)
    ✔ --hold-s and --grace-s need whole numbers (271.1275ms)
    ✔ holds a real macOS assertion only while the command runs (197.717875ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3098.882334ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4620.066958ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3673.558542ms)
  ✔ worker-pool (19231.51525ms)
  ✔ ships a command-scoped sleep prevention wrapper (134.131916ms)
✔ bkit-test-awake (19234.384708ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (182.8275ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (493.844875ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (446.606125ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (412.330417ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (632.464666ms)
    ✔ direct cancellation waits for SIGTERM cleanup (202.360625ms)
    ✔ shell cancellation waits for SIGTERM cleanup (320.477ms)
    ✔ direct cancellation waits for SIGINT cleanup (227.505875ms)
    ✔ shell cancellation waits for SIGINT cleanup (344.304083ms)
    ✔ direct cancellation waits for SIGHUP cleanup (226.857ms)
    ✔ shell cancellation waits for SIGHUP cleanup (331.034625ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (452.599833ms)
    ✔ direct cancellation preserves a nested machine-lock owner (1298.325292ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1287.632791ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1181.195834ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (157.74475ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (913.031083ms)
    ✔ a Ctrl-C ends the wrapper when the program that started it dies at once and the shell takes the terminal back (2801.077666ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (133.811125ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (226.138875ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (125.922791ms)
  ✔ live-process (12217.888958ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3895.878084ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (9922.932542ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (439.655667ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (1062.175584ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3653.44725ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (613.54225ms)
    ✔ preserves arguments, output and nonzero exit status (116.687666ms)
    ✔ runs an entire shell chain and retains its failure (69.151084ms)
    ✔ reports a missing command as 127 (67.046917ms)
    ✔ requires a command (65.148708ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1288.693208ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (329.297541ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (153.975042ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1462.222292ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1284.675375ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (68.25375ms)
    ✔ --hold-s and --grace-s need whole numbers (274.529708ms)
    ✔ holds a real macOS assertion only while the command runs (187.178125ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3095.504375ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4652.133625ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3703.530833ms)
  ✔ worker-pool (19258.960125ms)
  ✔ ships a command-scoped sleep prevention wrapper (72.552ms)
✔ bkit-test-awake (19263.46375ms)
✔ starts the tests without the file-permission powers when it runs as root on Linux (19.985375ms)
✔ leaves the command unchanged for any other user or system (0.330791ms)
✔ starts the command when a PATH folder may not be entered (201.6685ms)
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (487.2425ms)
✔ changed gate executes selected checks and propagates failures (2444.474ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (535.362791ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (157.515041ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (144.011125ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (512.247708ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (357.332125ms)
✔ format skips a changed symlink instead of failing on it (3035.336709ms)
✔ format still fails a changed regular file prettier would rewrite (1253.875709ms)
✔ passes the limit args to the node --test stage (1722.443125ms)
✔ a changed workflow or prompt file runs the text ceiling test (112838.60225ms)
✔ a changed or deleted rules master runs the text ceiling test (189.91625ms)
✔ a deleted tracked prompt file runs the text ceiling test (133.14275ms)
✔ a missing ceiling test file fails the named stage when a text path changed (111.422708ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (135.640875ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (130.871125ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (78.207958ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (2321.447666ms)
✔ prose stage passes on a clean changed covered .md file (2023.78ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1499.94525ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1748.871792ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (6412.867375ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2992.84575ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (3052.690375ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (15.521209ms)
✔ the gate ends with an error when git's list of tracked files is cut (562.326459ms)
✔ the gate ends with an error when git's list of deleted ceiling files is cut (531.189541ms)
✔ the gate fails its named stage when git grep's list of tests is cut (699.460792ms)
✔ the template gate fails its named stage when git grep's list of tests is cut (333.450167ms)
bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (1.020625ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (1.259542ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (0.692917ms)
  ✔ modelFamily gives one name per model across hosts (0.668625ms)
  ✔ versionAt is null before the first recorded version (0.187458ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (34.1005ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (151.157584ms)
  ✔ a second scan appends nothing when the chats are unchanged (2.28325ms)
  ✔ a stored chat row without the split across runs is read again (5.63575ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (3.001541ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (4.735625ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (5.135625ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (5.541084ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (5.81575ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (3.079166ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.335542ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (21.440834ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (24.953042ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (13.357666ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (9.652375ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.348417ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.494292ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.895375ms)
  ✔ splitRuns keeps a close step written after the end row in its run (6.084542ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.402625ms)
  ✔ derives held from a workflow-done row ending held (0.092792ms)
  ✔ keeps a normal done run as done (0.089333ms)
  ✔ counts held runs in the workflow report (3.311542ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (25.766541ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (87.185625ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (3.315458ms)
  ✔ the plan shape report reads a group plan (2.878ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.6005ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (77.107166ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (1.374792ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (570.456375ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.121208ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (1.7765ms)
  ✔ plan marker and fence regexes are the TS parser's (0.428167ms)
  ✔ buildFacts keys verify rounds by group (0.538958ms)
  ✔ buildFacts still reads an old subPlan run (0.438875ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (2.146792ms)
  ✔ planShape reads groups (1.295875ms)
  ✔ planShape still reads an old sub-plan run (1.088125ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (1.843625ms)
  ✔ validateTotals accepts every row the scans wrote (0.780875ms)
  ✔ validateTotals refuses each kind of mismatched total (11.853ms)
  ✔ the writer skips a row that fails validateTotals and says why (1.047792ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (0.74ms)
  ✔ a schema-2 chat row reads with context names (0.182375ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.615709ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.144417ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.133ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.094916ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.307084ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (2.245791ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.524084ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.695166ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.197708ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.390458ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.136792ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.12275ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.55775ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.054875ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.243709ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.25475ms)
  ✔ run usage splits one chat by turn time (0.818625ms)
  ✔ agent instance records context at turn 10 (0.191291ms)
  ✔ plan reads count full and partial (0.663875ms)
  ✔ run row records owner waits and stops (1.629083ms)
  ✔ an owner stop ends at the decision-answer row (0.993708ms)
  ✔ MARK_ROWS is the engine's (0.3495ms)
  ✔ report shows per-run tokens and owner waits (1.486666ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (14.47975ms)
  ✔ writableRows skips a chat or run row missing a summary (1.431917ms)
  ✔ counts post-compaction .agents/rules.md re-reads beside compactions (0.906459ms)
  ✔ ignores non-read shell commands mentioning .agents/rules.md after compaction (0.622041ms)
  ✔ tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave (27.176042ms)
  ✔ the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them (45.467833ms)
  ✔ harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes (134.745417ms)
  ✔ the five-host fixture's Cursor and Antigravity reports change from the snapshot only by the subagent fold (146.259083ms)
  ✔ the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent (24.930875ms)
  ✔ shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module (2.0635ms)
  ✔ latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs (0.600083ms)
  ✔ renderReport outcomeBySha keys failed outcomes by normalized repo, workflow and time.start (2.184959ms)
  ✔ runRows isolates Object.prototype from __proto__ and constructor step names (1.473667ms)
  ✔ runCheck and renderReport keep failed outcome rows with time null separate from done runs sharing parentSha (1.737583ms)
  ✔ validates outcome.build.testProof telemetry rows and rejects unknown replaySkippedByReason keys in harvest (0.260917ms)
  ✔ surfaces outcome.build.testProof counters in harvest stats report (0.654959ms)
  ✔ folds duplicate CI-dispatched outcome rows without double-counting testProof totals in harvest stats report (0.500583ms)
✔ bkit-harvest (1942.894291ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (1615.781958ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (154.570916ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (766.799917ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (397.109792ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (385.27275ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (304.419708ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (462.151125ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (448.562833ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (473.983333ms)
ℹ tests 218
ℹ suites 6
ℹ pass 218
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 146918.496

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798671545737-96540-a29384e2f333-OaL4IN/reports/bats-dwDYAl tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..44
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 505 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 298 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 296 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 282 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 268 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 280 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 226 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 276 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 275 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 293 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 298 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 308 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 322 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 324 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 1106 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 877 ms
ok 17 says nothing about the network list # in 320 ms
ok 18 stub: a response script keeps argv and exit status through the stable executable # in 38 ms
ok 19 stub: a missing response script fails instead of using the normal fixtures # in 42 ms
ok 20 stub: the response selector is cleared before running its body # in 44 ms
ok 21 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 46 ms
ok 22 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 59 ms
ok 23 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 48 ms
ok 24 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 38 ms
ok 25 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 56 ms
ok 26 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 37 ms
ok 27 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 88 ms
ok 28 stub: --paginate emits one document per page; --slurp collapses them into an array # in 144 ms
ok 29 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 819 ms
ok 30 worktree refresh preserves staged defaults and writes only graph documents # in 1306 ms
ok 31 refresh builds the register from the staged files, not HEAD or unstaged edits # in 674 ms
ok 32 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 683 ms
ok 33 refresh replaces a damaged saved graph with the one it built, so the next check starts from it # in 687 ms
ok 34 refresh drops a file deleted in the index from the build # in 502 ms
ok 35 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 714 ms
ok 36 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 417 ms
ok 37 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 556 ms
ok 38 a run replaces the text between the markers and leaves the text outside them unchanged # in 348 ms
ok 39 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 256 ms
ok 40 an absent doc is built from the starter # in 188 ms
ok 41 a doc with one marker stops the run and is not written # in 163 ms
ok 42 a doc with the markers out of order stops the run and is not written # in 196 ms
ok 43 a hand-written doc without markers stops the run and is not written # in 184 ms
ok 44 a marker named inside a sentence is not taken for a marker line # in 190 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/lint-staged.integration.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/templates/context-templates.test.ts .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts .bkit/core/engine/audits/templates/machine-lock.integration.test.ts .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/question-option-format.test.ts .bkit/core/engine/audits/workflows/sensitive-files.test.ts .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/before/context-fetch.test.ts .bkit/core/engine/checks/before/context-fetch.ts .bkit/core/engine/checks/before/index.ts .bkit/core/engine/checks/before/repo.ts .bkit/core/engine/commands/launch.integration.test.ts .bkit/core/engine/commands/launch.ts .bkit/core/engine/commands/workflow/context.test.ts .bkit/core/engine/commands/workflow/context.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/fids.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/plans.integration.test.ts .bkit/core/engine/commands/workflow/plans.test.ts .bkit/core/engine/commands/workflow/plans.ts .bkit/core/engine/commands/workflow/sum … [bkit] line shortened, 521 bytes dropped

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/context.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose-raised.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/manage/SKILL.md .agents/rules.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/manage/SKILL.md .bkit/cli.md .bkit/core/.agents/context.md .bkit/core/.agents/rules.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/lint-staged.integration.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/templates/context-templates.test.ts .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts .bkit/core/engine/audits/templates/machine-lock.integra … [bkit] line shortened, 6381 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.agents/context.md --glob=.agents/rules.md --glob=.bkit/core/.agents/context.md --glob=.bkit/core/.agents/rules.md --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/jsonl.md --glob=.bkit/core/.bkit/pipeline.md --glob=.bkit/core/.bkit/prompts.md --glob=.bkit/core/.bkit/providers.md --glob=.bkit/core/.bkit/templates.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/prompts/bkit-build-plan-convert.md --glob=.bkit/core/prompts/bkit-build-plan-gaps-remediate.md --glob=.bkit/core/prompts/bkit-build-plan-tasks.md --glob=.bkit/core/prompts/bkit-build-plan-tests.md --glob=.bkit/core/prompts/bkit-build-plan-verify.md --glob=.bkit/core/prompts/bkit-debug-failure-diagnose.md --glob=.bkit/core/prompts/bkit-debug-failure-remediate.md --glob=.bkit/core/prompts/bkit-debug-failure-reproduce.md --glob=.bkit/core/prompts/bkit-debug-failure-soak.md --glob=.bkit/core/prompts/bkit-plan-generate.md --glob=.bkit/core/prompts/bkit-plan-review-1.md --glob=.bkit/core/prompts/bkit-plan-review-2.md --glob=.bkit/core/prompts/bkit-plan-update.md --glob=.bkit/core/workflows/bkit-build.md --glob=.bkit/core/workflows/bkit-debug.md --glob=.bkit/core/workflows/bkit-plan.md --glob=.bkit/templates/context/bkit-graphify.md --glob=DETAILS.md --glob=docs/capabilities.md --glob=docs/data-schema.md --glob=docs/deployments.md --glob=docs/observability.md --glob=docs/security.md --glob=docs/testing.md

 .agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 2 warnings and 0 suggestions in 35 files.
passed: true
skipped: null
files: 35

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
[graphify watch] Incremental: none of the 586 scanned files differ from the last build.
[graphify] backed up curated graph (4 files) -> 2026-12-31/
Graph has 10438 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 320 community nodes, 1836 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10438 nodes, 28757 edges, 320 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (28758 links total)
Loading existing graph...
Graph: 10438 nodes, 28757 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2026-12-31/
Done - 320 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at 452afaa7b.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check .agents/context.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose-raised.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/rules.md .bkit/core/.agents/context.md .bkit/core/.agents/rules.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/instructions.md docs/capabilities.md docs/data-schema.md docs/deployments.md docs/observability.md docs/security.md docs/templates/bkit-audit-dependencies.md docs/testing.md

0/34 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] 3 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 2130 of 5731 lines (195 KB of 506 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
