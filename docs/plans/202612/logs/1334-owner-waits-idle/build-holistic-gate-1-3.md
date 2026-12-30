
> @cbartens/bkit@6.4.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1334-owner-waits-idle
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/agents/bkit-debug-failure-diagnose-raised.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/skills/bkit-auto/SKILL.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/plugins/bkit/skills/manage/SKILL.md .agents/rules.md .agents/skills/bkit-auto/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .agents/skills/manage/SKILL.md .bkit/.env.example .bkit/README.md .bkit/allowlist.json .bkit/cli.md .bkit/cloud.md .bkit/core/.bkit/README.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/cloud.md .bkit/core/.bkit/install.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/repo/agent-wording.test.ts .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/audits/templates/workflow-templates.integration.test.ts .bkit/core/engine/audits/workflows/catalog-parity.test.ts .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/cli.ts .bkit/core/engine/commands/comply.integration.test.ts .bkit/core/engine/commands/comply.ts .bkit/core/engine/commands/install/check.integration.test.ts .bkit/core/engine/commands/install/doctor.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts .bkit/core/engine/commands/launch.integration.test.ts .bkit/core/engine/commands/launch.ts .bkit/core/engine/commands/workflow/counters.test … [bkit] line shortened, 5587 bytes dropped

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1334-owner-waits-idle build-holistic-gate is waiting for tests (up to 5400s), 1st in line: in use by bkit tests run bkit:gate:changed 1383-plans-prune build-run-tests — /Users/christian/Documents/GitHub/bkit/.worktrees/1383-plans-prune (pid 51799, since 16:25:25), last run took 4m29s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run (pid 65052, since 16:16:02), last run took 60m0s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1334-owner-waits-idle build-holistic-gate is waiting for tests (still, 1 min so far) (up to 5400s), 1st in line: in use by bkit tests run bkit:gate:changed 1383-plans-prune build-run-tests — /Users/christian/Documents/GitHub/bkit/.worktrees/1383-plans-prune (pid 51799, since 16:25:25), last run took 4m29s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run (pid 65052, since 16:16:02), last run took 60m0s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1334-owner-waits-idle build-holistic-gate is waiting for tests (still, 2 min so far) (up to 5400s), 1st in line: in use by bkit tests run bkit:gate:changed 1383-plans-prune build-run-tests — /Users/christian/Documents/GitHub/bkit/.worktrees/1383-plans-prune (pid 51799, since 16:25:25), last run took 4m29s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run (pid 65052, since 16:16:02), last run took 60m0s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1334-owner-waits-idle build-holistic-gate is waiting for tests (still, 3 min so far) (up to 5400s), 1st in line: in use by bkit tests run bkit:gate:changed 1383-plans-prune build-run-tests — /Users/christian/Documents/GitHub/bkit/.worktrees/1383-plans-prune (pid 51799, since 16:25:25), last run took 4m29s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run (pid 65052, since 16:16:02), last run took 60m0s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1334-owner-waits-idle build-holistic-gate is waiting for tests (still, 4 min so far) (up to 5400s), 1st in line: in use by bkit tests run bkit:gate:changed 1383-plans-prune build-run-tests — /Users/christian/Documents/GitHub/bkit/.worktrees/1383-plans-prune (pid 51799, since 16:25:25), last run took 4m29s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run (pid 65052, since 16:16:02), last run took 60m0s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1334-owner-waits-idle build-holistic-gate is waiting for tests (still, 5 min so far) (up to 5400s), 1st in line: in use by bkit tests run bkit:gate:changed 1383-plans-prune build-run-tests — /Users/christian/Documents/GitHub/bkit/.worktrees/1383-plans-prune (pid 51799, since 16:25:25), last run took 4m29s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run (pid 65052, since 16:16:02), last run took 60m0s

[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1334-owner-waits-idle

stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (329 tests) 103926ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 503ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 316ms
     ✓ decisions skip exits 1 when an item is not Accept 394ms
     ✓ decisions skip exits 1 when the loop question is not Decide 421ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 725ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 322ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 1147ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 485ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 427ms
     ✓ recommends Decide when the last round changed no source 380ms
     ✓ recommends Try again when the last round made progress 441ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 377ms
     ✓ Try again is offered for every base verdict 749ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 479ms
   ✓ a pause file and its decision-counts row (31)
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker 442ms
     ✓ worker apply writes no row for a recommendation decisions check refuses, with no loop 306ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 369ms
   ✓ bkit decisions record (16)
     ✓ writes a settled row with its evidence for plan.questions and design.questions 373ms
     ✓ refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing 368ms
     ✓ refuses settled-questions files with subheadings or an empty section instead of silently exiting 0 326ms
   ✓ bkit decisions record --from-grill (8)
     ✓ --from-grill refuses an assumed answer that only repeats the default's option letter 354ms
   ✓ decision provenance on new pauses (6)
     ✓ strict new recommendation checks preserve both historical pause layouts 899ms
     ✓ headless apply and record carry the step 613ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 598ms
     ✓ generated loop recommendations carry a deciding step 365ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner 378ms
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 366ms
     ✓ an owner answer settles a pause whose automatic Stop stays listed 506ms
     ✓ a live-session apply --by=worker on a pause whose loop already took an automatic Stop asks instead of stopping again 583ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 1361ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 872ms
   ✓ bkit decisions route (29)
     ✓ decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps 2770ms
     ✓ decisions route recovers missing verification commits without an allowance or tick 1347ms
     ✓ route --rerun records Try again by owner with why rerun 571ms
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 550ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 763ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 695ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 690ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 587ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 577ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 344ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 425ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 443ms
     ✓ route --rerun refuses with exit 6 a red pause that gained a Source changed: header line after the check 454ms
     ✓ route --rerun refuses with exit 6 a pause no decision-counts row names 304ms
     ✓ a manager Try again at a used-up verify loop grants one more fix round 400ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 4458ms
     ✓ decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop 1770ms
     ✓ decisions counts --loop=fix words Q1 so yes accepts Try again when recommending a raised attempt 937ms
     ✓ decisions counts does not promise a raised round that counters progress would run at normal 536ms
     ✓ decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds 6259ms
     ✓ decisions route grants a verify allowance for rounds that only restored loosened tests, and Try again gives exactly one more round 484ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 2860ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 2925ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1830ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 2264ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1276ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 678ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 2240ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 823ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (4)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 404ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (10)
     ✓ decisions route routes to stop on UNSETTLED Stop and grants nothing headless 340ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 476ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 subStep 5 322ms
     ✓ decisions route follows the owner's recorded answer in a headless run 608ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 657ms
   ✓ From: plan Decision Pause routing and deferral (9)
     ✓ decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause 301ms
     ✓ decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop 307ms
     ✓ refuses to route a From: plan pause answered Reject or marked rejected 331ms
   ✓ bkit decisions apply --by=manager (31)
     ✓ apply --by=manager refuses .envrc, .env-prod, sentence-final .env, and backslash CI workflow paths 481ms
     ✓ apply --by=manager refuses .envrc, sentence-punctuated .env, backslash CI workflow paths, and secrets files 906ms
     ✓ apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses 327ms
     ✓ apply --by=manager refuses Sensitive files-titled Fix code not gates, exception-refused, or Fixable: false items and CHALLENGE overflow architectural findings mentioning protected files 309ms
     ✓ apply and record --by=manager refuse colon-, equals-, comma-, brace-, and slash-delimited .env and secrets paths 1238ms
     ✓ apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths 2197ms
   ✓ bkit decisions record --workflow=debug --by=manager (8)
     ✓ decisions record and apply --by=manager bind managedRunFor and evidence lookup to the target file checkout and refuse cross-repo, outside-checkout, and worktree-superseded owner decisions 393ms
     ✓ apply and record --by=manager refuse docs/decisions.jsonl:line evidence pointing to agent-decided or superseded rows 360ms
   ✓ UNPROVEN attended worker guard and verified manager closures (12)
     ✓ apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed) 479ms
     ✓ apply --by=manager refuses UNPROVEN Accept on missing-proof, verdict-not-equivalent, blob-drift, block-drift, file-hash-drift, and title-unparseable with exit 7 and canonical [bkit-decisions] diagnostics 891ms
     ✓ decisions pending skips verified manager UNPROVEN closure applied via apply --by=manager while surfacing ordinary Accept (assumed) items for /bkit-ship 386ms
     ✓ apply --by=manager verifies live UNPROVEN proof hashes from the decision file's linked-worktree root rather than ctx.cwd 326ms
     ✓ apply --by=manager refuses double-prefixed UNPROVEN Accept option without bypassing verifyUnprovenProofOnDisk containment or blob-drift checks 417ms
   ✓ PLAN_REVIEW sensitive-file authorization (5)
     ✓ owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits 558ms
     ✓ decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses 660ms
   ✓ the questionHash of a plan review answer (7)
     ✓ an owner Accept does not approve a PLAN_REVIEW list written after it 334ms
     ✓ decisions apply stores the questionHash of a plan review for owner, manager and worker answers 538ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 140705ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 3642ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 440ms
     ✓ merged ship failure preserves label order while replacing stale next labels 305ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 806ms
     ✓ writes no row when status.jsonl does not exist 369ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 340ms
     ✓ aborts a rebase only when one is in progress 760ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 779ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 677ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 777ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 780ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 564ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 748ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 464ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1232ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 430ms
     ✓ --max-exceeded says a handover is due without any sentinel 353ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 302ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 340ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 406ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 306ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 378ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 441ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 591ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 519ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 2542ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 2473ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1316ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 1253ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 1187ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 1233ms
     ✓ skips an error file in the log folder that is a directory 1227ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 1343ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 1363ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 1399ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 444ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 499ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 524ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 666ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 402ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 467ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 391ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 428ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 1097ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 448ms
     ✓ bkit workflows fail treats an empty --next-step as absent 440ms
     ✓ a debug run in SOAK mode always needs a handover 894ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1784ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1689ms
     ✓ workflows fail derives every closed-list cause and validates --cause 6189ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 708ms
       ✓ counts subagents of an earlier chat the run's session rows name 761ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1456ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 760ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1716ms
       ✓ records no context block, and still closes, outside a Claude Code session 721ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 714ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 776ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 721ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 704ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1151ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 821ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 810ms
     ✓ records ending held and publish false on the workflow-done row 864ms
     ✓ defaults the close row to ending done 893ms
     ✓ refuses an unknown ending 311ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 846ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 722ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 670ms
     ✓ always writes the telemetry, whatever the runtime 692ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 527ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 700ms
     ✓ an unwritable stats path is logged and never fails the close 585ms
     ✓ appends the completeness row before the workflow-done row 755ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 646ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 782ms
     ✓ writes one completeness row per close 1118ms
     ✓ leaves out the previous run's rows that share a second with this run's start 632ms
     ✓ still closes when the completeness check throws 640ms
     ✓ still closes when the completeness row write throws 628ms
     ✓ ship: run.pr, size of the squash commit, and coverage 726ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1227ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 733ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 628ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1359ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 635ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 1265ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 776ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 740ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 870ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 874ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 768ms
     ✓ --record-step writes the close step's row before workflow-done 561ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 558ms
     ✓ --number without --outbox is a usage error 528ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2432ms
     ✓ preserves unlanded file deletions and ledger additions on close 5369ms
     ✓ preserves dirty work and uncertain branch evidence during close 4696ms
     ✓ preserves a local feature ref changed after its cleanup proof 4627ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2546ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1889ms
     ✓ a close that landed releases the lock 2420ms
     ✓ removes the worktree before it releases the lock 2684ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2902ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14048ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4905ms
       ✓ closePr refuses when the PR base is unknown 2772ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2455ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (359 tests) 181409ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 4928ms
   ✓ steps finish build-plan-tasks and build-plan-tests refuse --plan paths traversing or symlinked outside cwd 352ms
   ✓ steps finish build-plan-tasks without --plan refuses to read a symlinked or outside-checkout runPlanPath target 552ms
   ✓ steps finish CODE_STEPS guard escaping runPlanPath symlinks and refuse uncontained --plan on gaps-remediate 687ms
   ✓ steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout 535ms
   ✓ steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root 586ms
   ✓ reviewer repair paths (11)
     ✓ accepts section suffixes and ignores commented completion sections 351ms
   ✓ interrupted reviewer reports (7)
     ✓ repairs two unfinished siblings individually before recording the review 335ms
     ✓ re-asks for missing and empty reviewer reports without writing status 321ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 3132ms
     ✓ requires nonempty unfenced reviewer sections 488ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 376ms
     ✓ requires local evidence for the Build producer named by its clamp log 1203ms
     ✓ finishes validated CI evidence rounds without local clamp records 616ms
     ✓ finishes a CI round only with its own failed job count 942ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 363ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 553ms
     ✓ done --group writes group on the row 415ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 651ms
     ✓ carries extra fields, parsed as JSON when they are JSON 420ms
     ✓ reports a failed commit with exit 8 without writing the row 616ms
     ✓ a failed commit leaves no row staged in the index 461ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 716ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 563ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 716ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 402ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 833ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 487ms
     ✓ --ref reads the status file as committed on that ref, not from disk 548ms
     ✓ --ref exits 3 when the ref does not carry the status file 442ms
     ✓ fails on a placeholder left in the artifact 384ms
     ✓ fails when the row's verdict differs from the artifact's 407ms
     ✓ fails when the row does not list the artifact, or carries another attempt 412ms
     ✓ fails on a missing artifact 449ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 441ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 554ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 426ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 837ms
     ✓ preserves challenge findings in the event when a later round overwrites the report 381ms
     ✓ records each challenge finding's goal in the step row's snapshot 409ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 736ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 948ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 834ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 742ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 632ms
       ✓ keeps derived text out of comment bodies and commit descriptions 723ms
       ✓ rejects overlapping artifact roles after attempt expansion 314ms
     ✓ a true | false header field is true when any agent sets it true 341ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 422ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 499ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 580ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 759ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 596ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 658ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1143ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 606ms
     ✓ --post needs --number; without --post there is no tracker key 475ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 559ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 417ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 700ms
     ✓ writeStepRow refuses when a recorded path changed 918ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 454ms
     ✓ writeStepRow appends its commit sha to the record 760ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 797ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (59)
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 5982ms
     ✓ steps finish refuses a third output from a successful graph refresh 909ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 2731ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 1986ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 5537ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 345ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 743ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 662ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 803ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured 1796ms
       ✓ steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS 1673ms
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 1963ms
       ✓ steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1 1781ms
       ✓ steps finish records trend, tier, model, and effort on raised and normal fix-step rows 1219ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 371ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1158ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 953ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 763ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 397ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1006ms
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 2371ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 399ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 395ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 468ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 487ms
     ✓ the tests step's finish passes its own group's and taken-over tests 741ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 360ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 314ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 338ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 393ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 417ms
     ✓ the refusal names the recorded baseline to restore 332ms
     ✓ refuses a later code step that changes a BLOCKED change again 456ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 414ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 866ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 369ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 341ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 392ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 421ms
     ✓ the same contradicted finish run again adds no second task or row 520ms
     ✓ exit 11 adds a takeover while the owning task is open 457ms
     ✓ a mixed refusal names both tests and words the problem for each kind 587ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 481ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 360ms
     ✓ preserves the baseline blob in a legacy additive change record 325ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 692ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 552ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 783ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 751ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 386ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 349ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 505ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 605ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 763ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 486ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 849ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 493ms
     ✓ does not count an artifact the run found committed when it started 570ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 511ms
     ✓ commits a bkit.workflows change that only rewords comments 498ms
     ✓ commits a package.json change outside bkit.workflows 458ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 572ms
   ✓ bkit steps finish — a build code step makes the generated output current first (51)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 690ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1272ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes (8)
       ✓ null/no-workflows 693ms
       ✓ null/with-workflows 681ms
       ✓ array/no-workflows 755ms
       ✓ array/with-workflows 728ms
       ✓ string/no-workflows 754ms
       ✓ string/with-workflows 747ms
       ✓ deleted/no-workflows 814ms
       ✓ deleted/with-workflows 762ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes (10)
       ✓ deleted/no-workflows 793ms
       ✓ deleted/with-workflows 848ms
       ✓ null/no-workflows 729ms
       ✓ null/with-workflows 756ms
       ✓ array/no-workflows 827ms
       ✓ array/with-workflows 889ms
       ✓ string/no-workflows 817ms
       ✓ string/with-workflows 786ms
       ✓ number/no-workflows 893ms
       ✓ number/with-workflows 892ms
     ✓ steps finish bounds generation and records timeout without committing 1339ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1527ms
     ✓ the gaps-remediate and holistic steps build the output too 2081ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 657ms
     ✓ an empty bkit:generate script counts as undeclared 720ms
     ✓ a step that is not a code step never runs bkit:generate 709ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1845ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1643ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1617ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 348ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 873ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1573ms
     ✓ --commit=none does not run bkit:generate 407ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 837ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1328ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 903ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 874ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1265ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2442ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 750ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 760ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 619ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 876ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 703ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 718ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 671ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 778ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 734ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1335ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 483ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 323ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 493ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 456ms
   ✓ bkit steps finish — compaction advice (9)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1018ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 827ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1051ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 631ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 501ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 689ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 503ms
   ✓ steps finish build-challenge shared findings (10)
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 496ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 390ms
     ✓ allows build-test-proof steps finish when evidence packet holds untrusted PENDING or exhausted retry left verdict PENDING 316ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (136 tests) 96427ms
   ✓ the engine skips a target that excludes activate_project and explains the worktree search fallback 358ms
   ✓ serena-check refuses a worktree project.yml that sets activation_command or ls_path / ls_base_cmd 337ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ adopts the main checkout even when called from a linked worktree 307ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1479ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 327ms
     ✓ the adopted linked worktree holds the log directory 362ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 440ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1845ms
     ✓ says so when the adopted worktree has no hooks directory 969ms
     ✓ does not report a ~ hooks directory that exists 651ms
     ✓ names no package install for a missing hooks directory outside the checkout 630ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 606ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 653ms
     ✓ may debug in place on dev 340ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 788ms
     ✓ debug in place on dev from a linked worktree records its own checkout 848ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 700ms
     ✓ a new run of the same FID rewrites startSha 1001ms
     ✓ a resume of the same FID reuses the record 1016ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1303ms
       ✓ drops a commit id that is not on the branch 1501ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1374ms
       ✓ writes an empty commit list when the run has no run-commits row 1390ms
       ✓ ignores a row from before the open run started 1511ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2011ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1965ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1850ms
       ✓ ignores the row on origin/dev when the run there is closed 2178ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1911ms
         ✓ wins over the row on origin/dev, which is then not needed 2359ms
         ✓ wins over the row in the checkout's own log while the run is open 2159ms
         ✓ still drops a commit id that is not on the branch 2022ms
         ✓ is ignored and removed when the checkout's log shows the run closed 2034ms
         ✓ is ignored when it was parked for another workflow 1926ms
         ✓ is removed once the record is rebuilt 1745ms
         ✓ is removed when the live record already stands for the open run 1439ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 825ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 369ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 350ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 2543ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 507ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 353ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 715ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 989ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1403ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 342ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 542ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 2148ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 892ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 811ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 4103ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1410ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1051ms
   ✓ bkit tests run (14)
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 305ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 324ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 351ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 457ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 431ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 419ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 317ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 837ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 336ms
     ✓ numbers runs within the workflow's active run and per step 1001ms
     ✓ tests run --file records the tested snapshot on its test-run row 461ms
     ✓ a FAIL test-run row records each failing case as file and name 451ms
     ✓ a PASS test-run row records no failed tests 1012ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 332ms
     ✓ preserves the formal result when local evidence capture is unavailable 1068ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1067ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 801ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1164ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 786ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 515ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 476ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 526ms
     ✓ a deleted file that no file mentions passes and the log says so 370ms
     ✓ a failed importer search runs the whole check 514ms
     ✓ --changed-since=feature-base starts at the feature's start commit 605ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 422ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 392ms
     ✓ a file that fails to load is a red of kind red-not-loaded 374ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 336ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 358ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 579ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 313ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 753ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 376ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 362ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1299ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 609ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 668ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 821ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 707ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 627ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 660ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 383ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 604ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 391ms
     ✓ green: lists each gap kind, with the runner output 390ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 741ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 440ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 415ms
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 801ms
     ✓ a CI selection keeps the failed job names, capstone left out 415ms
     ✓ saves no failed job count when no job failed 349ms
     ✓ filters branch and PR discovery by configured workflow and exact head 678ms
     ✓ freezes explicit workflow run attempt and all failed job pages 318ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1666ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1549ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1558ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1428ms
     ✓ checks the named repository base and fails closed on missing evidence 580ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 395ms
     ✓ rejects MCP green runs from another workflow at the same head 399ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 331ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 485ms
     ✓ a failed re-trigger push names the cause in the log 315ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 639ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1120ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 492ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 330ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 425ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 414ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 559ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 601ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 642ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 665ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 467ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 313ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1213ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 484ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 356ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 505ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 350ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 416ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1839ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 380ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 337ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 368ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 366ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 363ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 564ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 396ms
     ✓ fail --post drops bkit:question when adding bkit:failed 485ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 2386ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 1117ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 1363ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 5499ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 2292ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 527ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 4861ms
     ✓ waiting locates the feature build from main for ship and debug 2250ms
     ✓ waiting exits 0 for a completed or failed run 872ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 414ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 1418ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 1231ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 346ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 302ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2149ms
     ✓ --flush with nothing to record commits and pushes nothing 1137ms
     ✓ --flush carries the named worktree's logs into the dev commit 2231ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2330ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2655ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2403ms
     ✓ closePr titles the PR by the record it carries 2246ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14910ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3904ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3820ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2373ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2219ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2147ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2465ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2470ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3461ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13740ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2125ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2366ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1892ms
     ✓ --push commits in the named worktree, not the checkout it runs from 867ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 3820ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 542ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 953ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 891ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1785ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1829ms
       ✓ a run closed by workflow-failed keeps no parked copy 1758ms
       ✓ a run closed by workflow-done keeps no parked copy 1680ms
       ✓ a FAILED run gets no row 1543ms
       ✓ a DONE run gets no row 1552ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1707ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 477ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1125ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 437ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 863ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 355ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1059ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 327ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 363ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 319ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 355ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 431ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (128 tests) 21748ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 3480ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 3451ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 469ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress sums build-group-gate failures with loop verify and preserves legacy check/fix including build-failure-remediate 358ms
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 3402ms
     ✓ counters progress raises on repeats during closing or unknown after round one 2247ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 1284ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 1585ms
     ✓ counters progress keeps holistic completedRounds active-run scoped while resetting alreadyRaised after clean PASS 793ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (35 tests) 35716ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 414ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 556ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 491ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 2054ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 577ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 883ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 2199ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 2066ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 2178ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 5588ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 4291ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 1204ms
   ✓ post-fix progress includes intermediate commits since the preceding step 4203ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 2423ms
   ✓ only tests pause early on stuck or worse progress 2074ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 687ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 41765ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 499ms
     ✓ names each net-new and worsened finding in the log and the JSON 315ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 343ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 338ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 351ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 423ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 437ms
     ✓ exits 4 on a dropped net field instead of silently passing 432ms
     ✓ exits 4 on no summary instead of silently passing 404ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4245ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1014ms
     ✓ a genuinely new finding fails the gate 908ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 759ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 769ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 517ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 490ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 339ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 489ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (75 tests) 1079ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (154 tests) 48022ms
   ✓ tracker-workflow-labels and workflow-labels include bkit:question cleared at start and failure 536ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 544ms
   ✓ the corpus matches the instructions store (9)
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 800ms
     ✓ counts files committed since --base 435ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 969ms
     ✓ runs nothing and exits 0 when no file changed 696ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 670ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1107ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1287ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 958ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1016ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1024ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 576ms
     ✓ runs the full gate for replayed debug code 754ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1120ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 854ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 918ms
     ✓ a push that fails without a server answer is returned once, never retried 811ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1238ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 815ms
     ✓ lands from a clone whose fetch refspec omits dev 991ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 1170ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 336ms
     ✓ refuses a code conflict and aborts the rebase on the spot 373ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 599ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 369ms
     ✓ produces byte-identical output to merge=union 911ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 587ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 808ms
     ✓ refuses a lockfile whose regenerate command fails 460ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 718ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 712ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 435ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 522ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 609ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 771ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 490ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 389ms
       ✓ runs (0) with the landed path count once dev moved 768ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 350ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 496ms
         ✓ compares with origin/dev when local dev is behind it 806ms
         ✓ names the ref it skipped on when local dev and origin/dev match 423ms
         ✓ errors (2) when --against is given as well 369ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 815ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1118ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1654ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 475ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 665ms
     ✓ --mode=abort pushes when the branch has no open PR 563ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 426ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 390ms
     ✓ --open-pr carries the MCP answer and skips gh 518ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 865ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 954ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2064ms
     ✓ skip-ci HEAD on the replay is refused 653ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1665ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 885ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1380ms
     ✓ a fetch that fails exits 10 605ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 789ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 738ms
     ✓ scan-diff attributes deletion to its old test ins… 652ms
     ✓ scan-diff consumes each moved assertion once and … 702ms
     ✓ scan-diff does not match identical assertions fro… 552ms
     ✓ scan-diff does not match the same leaf test name … 498ms
     ✓ scan-diff does not match a same-named test with d… 499ms
     ✓ scan-diff does not match a same-named test with c… 515ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 511ms
     ✓ --paths with no match exits 1 463ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 373ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 690ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 707ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 549ms
     ✓ scan-diff ignores a removed comment in a test file 562ms
     ✓ scan-diff ignores an assertion moved within the file 561ms
     ✓ scan-diff still reports a removed assertion 540ms
     ✓ scan-diff reports an assertion re-added only outside the test file 518ms
     ✓ scan-diff finds an added pytest mark skip 555ms
     ✓ scan-diff finds an added unittest skip 498ms
     ✓ scan-diff finds an added bare skip call 520ms
     ✓ scan-diff ignores a quoted skip in a documentation file 580ms
     ✓ scan-diff ignores a marker literal in a non-test source file 544ms
     ✓ scan-diff ignores an assertion whose expectation changed 531ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 482ms
     ✓ scan-diff reports a deleted test file 425ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 315ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 534ms
     ✓ reports undeclared and runs nothing with an empty script 511ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 650ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 796ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 558ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3332ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1910ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 763ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1188ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 792ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2345ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1183ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1140ms
> [bkit] TRUNCATED HERE — 57 lines omitted. Dropped content was NOT read.
     ✓ keeps original body identity separate from time and changed output 748ms
     ✓ invalidates missing corrupt and unsupported progress cache 972ms
     ✓ contains cache read and write failures as standalone degradation 417ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower settles a revert of a raise at ours' ceiling less the lowering theirs carries
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
   ✓ test-proof (WS-2) (30)
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 1767ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 403ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 1833ms
     ✓ round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks 430ms
     ✓ does not flag an already-proved red-replayed receipt as omitted when applying verdicts for remaining unproven tests 367ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 430ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 3597ms
     ✓ does not flag stale receipts as omitted when a test reverted to a live red-replayed proof or drifted before a later apply pass 327ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
   ✓ bkit-text-ceiling lower on the staged text (14)
     ✓ worktree lower preserves staged defaults and refuses increases 790ms
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 630ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 524ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 425ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ lower --worktree refuses before counting while a prompt file is unmerged 805ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 644ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1334ms
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
     ✓ exits 80 without updating when gh cannot read dev's required checks 442ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 414ms
   ✓ bkit prs verbose-ci (4)
     ✓ strips the marker, with or without its bkit prefix 318ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (138 tests) 14364ms
   ✓ status resume suppresses gate rerun during verification recovery 1168ms
> [bkit] TRUNCATED HERE — 55 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 2874ms
     ✓ publishes local code with a CI running head before bookkeeping 3442ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4432ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2811ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2120ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2531ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1365ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1697ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2474ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1526ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1507ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 974ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1044ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 542ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1240ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1400ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1054ms
     ✓ --merge-docs skips an empty bkit:generate script 918ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 790ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1158ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1651ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1130ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1375ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1669ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1602ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 722ms
     ✓ exits 10 when the fetch fails 670ms
     ✓ refuses --merge-docs with --head, and an unknown --head 715ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1731ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1640ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1500ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1585ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1644ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1271ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 832ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1030ms
     ✓ a failed install stops ship (16) 919ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 891ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 946ms
     ✓ exits 10 when the fetch fails 797ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 510ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 2112ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1749ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1680ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 936ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3641ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ review open settles a stale same-round rejected check when superseded by a fresh HEAD check 411ms
     ✓ review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact 574ms
     ✓ review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails 630ms
     ✓ review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup 363ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (96 tests) 7988ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 1035ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 989ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 366ms
     ✓ challenge gate without --base sizes only the branch's own lines 455ms
   ✓ bkit challenge merge — shared findings integration (18)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ status proof accepts a status file with a run of the workflow and refuses a missing file or one without that run 541ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1264ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 389ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > ignores unreadable Codex rollouts outside the run window unless the run names them
> [bkit] TRUNCATED HERE — 482 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 377ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1369ms
     ✓ runGit names ENOBUFS when output passes the limit 863ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 836ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1031ms
stdout | .bkit/core/engine/commands/install/uninstall.test.ts > formatDecisionTable — P2.T7 > dry-run snapshot: decision table is printed, nothing deleted
[bkit-uninstall-test] [dry-run] Decision table:
> [bkit] TRUNCATED HERE — 526 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 844 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (23 tests) 1695ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 391ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 451ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (32 tests) 2614ms
   ✓ runTestFile (2)
     ✓ terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 1418ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (207 tests) 12870ms
   ✓ toolchain install folder (3)
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 1689ms
     ✓ subdirectory root checks HEAD ancestors relative to root 6570ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 1045ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 11109ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 31260ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 1345ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 3387ms
     ✓ a refused dev push is logged, never fails the close 4496ms
     ✓ an unreachable remote is logged, never fails the close 1377ms
(node:69582) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, grades from the squash's parent so earlier feature commits count 821ms
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 703ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 381ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (28 tests) 7037ms
   ✓ publication ownership lock (4)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ releases only its delivery token on every exit 393ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ reclaims a finished (DONE or FAILED) run's old lock 369ms
     ✓ with no status log, a lock of any age is reclaimed as orphaned 313ms
   ✓ bkit locks release (7)
> [bkit] TRUNCATED HERE — 103 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 72 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 2775ms
   ✓ #1079 — syncAreaMap migration, reconciliation and recovery (21)
     ✓ retains recoverable originals after a partial write failure 316ms
     ✓ keeps non-semver tag citations when run from a linked worktree 451ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
> [bkit] TRUNCATED HERE — 68 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 379ms
     ✓ counts commits behind origin/dev and the divergence age 507ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 964ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ from a worktree, still names the main checkout and its outbox 367ms
> [bkit] TRUNCATED HERE — 58 lines omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 587ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 418ms
     ✓ follows summary cursors even when the first page is shorter than the limit 461ms
     ✓ reports excluded intervals as unread even when pagination finishes 352ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 398ms
     ✓ reports an unread remainder at the page cap 341ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 398ms
     ✓ reports a failed first page as unavailable 350ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 433ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 452ms
     ✓ follows summary cursors even when the first page is shorter than the limit 529ms
     ✓ reports excluded intervals as unread even when pagination finishes 443ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 919ms
     ✓ reports an unread remainder at the page cap 813ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 664ms
     ✓ rejects missing summaries instead of treating them as empty results 376ms
     ✓ reports a failed first page as unavailable 345ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (155 tests) 4929ms
   ✓ cursor cloud agent environment (.bkit/templates/.cursor/environment.json) (1)
> [bkit] TRUNCATED HERE — 124 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.

 ✓ .bkit/core/engine/commands/stats.test.ts (22 tests) 155ms
 ❯ .bkit/core/engine/cli.test.ts (153 tests | 2 failed) 229ms
   ✓ parseArgs — verb parsing (8)
     ✓ install verb is parsed correctly 3ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ --auto=codex parses to the codex cloud variant 0ms
     ✓ --auto=<bad> lists claude, cursor, opencode and codex 3ms
     ✓ bare --auto (install) → error (variant required) 1ms
     ✓ --auto=<bad> → rejected 1ms
     ✓ parseArgs returns resolved modules as a Set 2ms
> [bkit] TRUNCATED HERE — 59 lines omitted. Dropped content was NOT read.
     ✓ --opencode=opencode-go is accepted 0ms
     ✓ --opencode=gemini → rejected (still descoped — not added in #245) 0ms
     × --opencode=openai → rejected (well-formed but unsupported (Codex CLI lane, #247)) 13ms
     × --opencode=anthropic → rejected (well-formed but unsupported) 3ms
     ✓ --opencode=my-provider → rejected (arbitrary user slug — no generic fallback) 3ms
     ✓ --opencode=ollama-cloud → rejected (near-miss (cloud key is the bare `ollama`)) 0ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
     ✓ comply --phase=debug parses correctly 0ms
     ✓ comply --phase=<unknown> exits cleanly with exit 1 0ms
     ✓ bare --phase (no value) exits with error 0ms
     ✓ --phase on non-comply verb exits with error 1ms
     ✓ complyPhase is null for non-comply verbs 0ms
     ✓ complyPhase is null for comply with no --phase (missing phase) 0ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ TELEMETRY_SUBVERBS is exactly summary 0ms
   ✓ validateModuleFlagsForVerb — #252 Step 2/3 verb/module-flag validation (8)
     ✓ errors when install is given zero module flags 0ms
     ✓ names every host flag and every --auto variant in the bare-install error 1ms
     ✓ passes when install is given at least one module flag 0ms
     ✓ passes when install is given --tracker= alone 0ms
     ✓ errors when check is given a module flag 0ms
     ✓ errors when upgrade is given a module flag 0ms
     ✓ passes when check/upgrade are given zero module flags 0ms
     ✓ does not constrain other verbs (uninstall, doctor, help, ...) 0ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (14 tests) 2246ms
   ✓ runAntigravityModule (6)
     ✓ stays silent about the overlap when Codex is absent 532ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (26 tests) 1924ms
   ✓ runPreflight (12)
     ✓ reads the installing version from the package root when run from dist/ (no false downgrade) 386ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (30 tests) 7340ms
   ✓ tipsBase (4)
     ✓ returns the main checkout from a worktree, not the worktree 752ms
     ✓ returns the worktree's top level when the main repo is bare, never the bare repo's parent 670ms
   ✓ tipsText pending plan reviews (2)
     ✓ tipsText prints pending plan review count outside setup-tip cap alongside disk-prune notes and omits it at zero 1443ms
     ✓ tipsText merges worktree and main-checkout pending plan reviews and tolerates malformed status.jsonl and null tipsBase 3544ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 347ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (15 tests) 965ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 354ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 262ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 527ms
(node:31538) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:31538) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (90 tests) 321ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 48ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (28 tests) 152ms
 ✓ .bkit/core/engine/commands/workflow/runtime.test.ts (53 tests) 14555ms
   ✓ bkit runtime detect — the table (20)
     ✓ local (no primitives) -> LOCAL, worktrees and dev pushes 501ms
     ✓ CI=true -> GITHUB_ACTION 414ms
     ✓ CLAUDE_CODE_REMOTE=true -> CLOUD_CLAUDE, neither capability 343ms
     ✓ the .bkit/.runtime-cursor marker -> CLOUD_CURSOR with GITHUB_ACTION-equivalent capability 461ms
     ✓ the Cursor template's install command turns LOCAL into CLOUD_CURSOR 597ms
     ✓ the marker is read from the main checkout even when run inside a linked worktree 435ms
     ✓ classifyAt reads the marker from the main checkout inside a linked worktree 865ms
     ✓ BKIT_RUNTIME overrides every primitive; an invalid value falls to UNKNOWN, loudly 301ms
     ✓ LOCAL -> runtimeHeadless=false 794ms
     ✓ CLOUD_CLAUDE -> runtimeHeadless=false 494ms
     ✓ GITHUB_ACTION -> runtimeHeadless=true 767ms
     ✓ CLOUD_CURSOR -> runtimeHeadless=false 592ms
     ✓ the marker outranks CLAUDE_CODE_REMOTE; BKIT_RUNTIME outranks the marker 349ms
     ✓ runtime detect reports the registered linked worktree holding feat/{fid} when outside .worktrees 1267ms
     ✓ resolveFeatureWorktree ignores a prunable or replaced linked worktree belonging to another repository 826ms
   ✓ bkit runtime detect — the gh probe (3)
     ✓ runtimeGithubCli=true when gh auth status succeeds 350ms
   ✓ bkit runtime detect — worktree path and contract (5)
     ✓ worktrees not allowed (cloud) -> adopts the repo root 536ms
     ✓ re-derives per call: one run's answer does not leak into the next 343ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (56 tests) 154ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 132ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 158ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (38 tests) 103ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 127ms
 ✓ .bkit/core/engine/install/version-file.test.ts (43 tests) 135ms
 ✓ .bkit/core/engine/shared/settings.test.ts (51 tests) 325ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 140ms
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 86058ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 5768ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 11122ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 772ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 776ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 1124ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 2344ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 5259ms
     ✓ does not fall back through a malformed later success receipt 3747ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1805ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1712ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1616ms
     ✓ a gate that has not finished leaves no failed receipt 884ms
     ✓ the restore step leaves another worktree's .failed file alone 792ms
     ✓ a pending attempt whose process is gone is not treated as running 3435ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 3399ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 1996ms
     ✓ a push started with BKIT_PUSH_FAST=1 (4)
       ✓ takes the tests lock whole and skips the load wait, and its command sees neither switch 1994ms
       ✓ runs at normal speed and says so when the lock script is too old 1961ms
       ✓ changes nothing when the variable is '' 1485ms
       ✓ changes nothing when the variable is '0' 1377ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 2043ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 3383ms
     ✓ requires proof even when the pushed increment changes no files 1706ms
     ✓ ignores malformed receipts 1653ms
     ✓ does not record a tracked tree 1949ms
     ✓ does not record a untracked tree 613ms
     ✓ does not record a mutated tree 754ms
     ✓ does not record a committed tree 760ms
     ✓ records no proof for a failed gate or lighter gate 1393ms
     ✓ requires integration proof when integration is declared 2548ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 7805ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 2862ms
     ✓ invalidates proof when the gate definition changes 2554ms
     ✓ keeps whole-branch docs-only classification and rejects mixed argument modes 890ms
     ✓ passes opts.env only to the gate child process without mutating process.env 1768ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (14 tests) 59ms
 ✓ .bkit/core/engine/ledgers/journal.test.ts (20 tests) 1057ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 612ms
 ✓ .bkit/core/engine/audits/templates/context-templates.test.ts (92 tests) 1648ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 701ms
   ✓ no test file sets a bare limit (2)
     ✓ no test file sets a bare numeric test or hook limit 313ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 38ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (13 tests) 672ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 995ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers reads the script's slots output and returns four workers on 10 local cores 323ms
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 637ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 66ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798614299119.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798614299123.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798614299124.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1798614299131.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 28ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 26ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (14 tests) 203ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zyaVdn/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CALETA/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CALETA/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CALETA/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CALETA/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CALETA/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CALETA/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CALETA/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CALETA/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CALETA/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CALETA/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6slB7F/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6slB7F/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6slB7F/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6slB7F/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6slB7F/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6slB7F/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6slB7F/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6slB7F/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6slB7F/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6slB7F/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-6slB7F/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7aZOdk/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7aZOdk/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7aZOdk/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7aZOdk/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7aZOdk/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7aZOdk/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7aZOdk/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7aZOdk/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7aZOdk/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7aZOdk/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7aZOdk/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 306ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-UFs3U5/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-UFs3U5/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-UFs3U5/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-UFs3U5/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-UFs3U5/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-UFs3U5/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-UFs3U5/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-UFs3U5/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-UFs3U5/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-UFs3U5/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qpwvcm/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qpwvcm/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qpwvcm/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qpwvcm/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qpwvcm/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qpwvcm/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qpwvcm/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qpwvcm/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qpwvcm/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qpwvcm/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qpwvcm/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qpwvcm/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qpwvcm/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qpwvcm/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qpwvcm/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qpwvcm/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qpwvcm/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qpwvcm/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qpwvcm/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qpwvcm/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 841ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 261ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 25ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 15ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 1649ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 46ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 201ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 105ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 145ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 35ms
 ✓ .bkit/core/engine/audits/templates/context-github-ci-block.test.ts (4 tests) 5487ms
   ✓ GitHub selected-evidence context blocks (4)
     ✓ fetches pinned attempts without branch discovery and filters unpinned discovery 2000ms
     ✓ emits complete receipts only after all selected job logs succeed 2220ms
     ✓ ends pinned diffs at selected commits with ancestral same-workflow baselines 1262ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 1763ms
   ✓ documented read-only ledger helper (11)
     ✓ keeps numeric winners, later ties and implicit ACTIVE rows before filtering 682ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (6 tests) 19ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 85ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 34ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 48ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 34ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 34ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 2035ms
   ✓ bkit setup protect-main — apply (5)
     ✓ PUTs the policy requiring the default capstone check 388ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (10 tests) 37ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 13ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (9 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 22ms
 ✓ .bkit/core/engine/commands/workflow/test-identity.test.ts (6 tests) 1594ms
   ✓ blobText (2)
     ✓ blobText returns null when git output is cut and git still exits 0 1371ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 430ms
 ✓ .bkit/core/engine/audits/workflows/language-server-switch.test.ts (4 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (6 tests) 73ms
(node:40032) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:40032) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:40032) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:40032) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 73ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 2926ms
   ✓ repoConfigFile (3)
     ✓ answers for the cwd, not an inherited GIT_DIR 406ms
   ✓ guardRepoConfig (6)
     ✓ passes when nothing changed 332ms
     ✓ fails a fixture identity written through a leaked GIT_DIR, and removes it 586ms
     ✓ fails a write from a test whose cwd is the checkout itself, and restores the old identity 510ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 457ms
   ✓ journal identifier boundaries (2)
     ✓ invalid run identifiers avoid IO while valid identifiers retain engine-call journaling 372ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 12ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 5488ms
   ✓ stepBase (7)
     ✓ returns the commit that holds the last step-done row 782ms
     ✓ with a step name returns the commit of the row before that step's latest row 693ms
     ✓ falls back to the run start commit, and null with no run 868ms
     ✓ returns the parentSha of an uncommitted row even after a later commit sweeps it in 570ms
     ✓ with no file on a feat/{FID} branch, picks that FID's run when another run is in progress 950ms
     ✓ skips a build-takeover row written inside the step it measures 756ms
     ✓ with no file on a branch that is not feat/{FID}, picks the run this branch started when another run is in progress 864ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 44ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 127ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 27ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 1576ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 500ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 660ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 51ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 41ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 26ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 5975ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 5964ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 16ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 12ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 47ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 103ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 16ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 13ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 11ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 105ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 15ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 21ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 25ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 32ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 26ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 12ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 117ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 8ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 18ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 1297ms
   ✓ featureBase and defaultRange (3)
     ✓ name the origin/dev meeting point when local dev has not moved 341ms
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 571ms
     ✓ featureBase falls back to the origin/dev meeting point when local dev already contains HEAD 381ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1427ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 305ms
     ✓ limits execSync and execFileSync the same way 608ms
     ✓ stops a child that ignores SIGTERM at the remaining time 303ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 13ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 8ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 14ms
 ✓ .bkit/core/engine/shared/decision-order.test.ts (4 tests) 8ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 7ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 15ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 8ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 15004ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 9665ms
     ✓ every fence parses under zsh -n 5282ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/cli.test.ts > parseArgs — --opencode provider strict allowlist > --opencode=openai → rejected (well-formed but unsupported (Codex CLI lane, #247))
 FAIL  .bkit/core/engine/cli.test.ts > parseArgs — --opencode provider strict allowlist > --opencode=anthropic → rejected (well-formed but unsupported)
AssertionError: expected [Function] to throw an error

- Expected:
null

+ Received:
undefined

 ❯ expectExit .bkit/core/engine/cli.test.ts:32:16
     30|   const errorSpy = vi.spyOn(console, "error").mockImplementation(() =>…
     31|   try {
     32|     expect(fn).toThrow("process.exit called");
       |                ^
     33|     expect(exitSpy).toHaveBeenCalledWith(1);
     34|     return errorSpy.mock.calls.map((c) => c[0]).join(" ");
 ❯ .bkit/core/engine/cli.test.ts:513:14

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 210 passed (211)
      Tests  2 failed | 11251 passed | 3 skipped (11256)
   Start at  16:56:14
   Duration  545.16s (tests 97%, import 1%, transform 1%, setup 1%)

    Isolate  211 workers spawned · ~202ms startup each (spawn + environment, per file)
             at least ~10.45s faster with isolate: false — reuses workers across files instead of one per file

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798613443872-56231-2dedd4497a1f-Jzxrrq/reports/vitest-2434.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798613443872-56231-2dedd4497a1f-Jzxrrq/reports/node-1873.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (201.458417ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (191.176708ms)
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (303.127084ms)
✔ changed gate executes selected checks and propagates failures (2938.200291ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (685.313417ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (194.455584ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (146.3255ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (488.949292ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (266.354833ms)
✔ format skips a changed symlink instead of failing on it (2282.966542ms)
✔ format still fails a changed regular file prettier would rewrite (1673.328625ms)
✔ passes the limit args to the node --test stage (2776.88575ms)
✔ a changed workflow or prompt file runs the text ceiling test (417713.378167ms)
✔ a changed or deleted rules master runs the text ceiling test (416.973ms)
✔ a deleted tracked prompt file runs the text ceiling test (500.855167ms)
✔ a missing ceiling test file fails the named stage when a text path changed (320.476708ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (740.761166ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (887.062459ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (564.905ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (13561.403584ms)
✔ prose stage passes on a clean changed covered .md file (12186.225834ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (10762.354375ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (8168.43675ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (32828.915958ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (7416.912ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (9525.805541ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (28.402084ms)
✔ the gate ends with an error when git's list of tracked files is cut (1305.826292ms)
✔ the gate ends with an error when git's list of deleted ceiling files is cut (1204.514958ms)
✔ the gate fails its named stage when git grep's list of tests is cut (1192.518416ms)
✔ the template gate fails its named stage when git grep's list of tests is cut (482.634625ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (1537.491708ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (203.542667ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (877.537125ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (439.873584ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (419.377541ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (364.494875ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (541.897667ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (452.949625ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (433.26625ms)
ℹ tests 40
ℹ suites 0
ℹ pass 40
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 531988.070167

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798613443872-56231-2dedd4497a1f-Jzxrrq/reports/bats-Uevm62 tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..46
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 708 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 1153 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 645 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 784 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 576 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 425 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 267 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 336 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 339 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 339 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 431 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 430 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 514 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 763 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 3236 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 2172 ms
ok 17 says nothing about the network list # in 600 ms
ok 18 stub: a response script keeps argv and exit status through the stable executable # in 85 ms
ok 19 stub: a missing response script fails instead of using the normal fixtures # in 65 ms
ok 20 stub: the response selector is cleared before running its body # in 70 ms
ok 21 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 71 ms
ok 22 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 121 ms
ok 23 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 159 ms
ok 24 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 102 ms
ok 25 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 222 ms
ok 26 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 89 ms
ok 27 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 640 ms
ok 28 stub: --paginate emits one document per page; --slurp collapses them into an array # in 577 ms
ok 29 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 1709 ms
ok 30 worktree refresh preserves staged defaults and writes only graph documents # in 2654 ms
ok 31 refresh builds the register from the staged files, not HEAD or unstaged edits # in 1234 ms
ok 32 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 1019 ms
ok 33 refresh replaces a damaged saved graph with the one it built, so the next check starts from it # in 924 ms
ok 34 refresh drops a file deleted in the index from the build # in 779 ms
ok 35 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 1230 ms
ok 36 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 977 ms
ok 37 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 1073 ms
ok 38 a run replaces the text between the markers and leaves the text outside them unchanged # in 978 ms
ok 39 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 495 ms
ok 40 an absent doc is built from the starter # in 535 ms
ok 41 a doc with one marker stops the run and is not written # in 413 ms
ok 42 a doc with the markers out of order stops the run and is not written # in 356 ms
ok 43 a hand-written doc without markers stops the run and is not written # in 302 ms
ok 44 a marker named inside a sentence is not taken for a marker line # in 307 ms
ok 45 the sweep prints the summary line the lane greps for # in 1400 ms
ok 46 the lane's grep pattern rejects output without the summary line # in 63 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/repo/agent-wording.test.ts .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/audits/templates/workflow-templates.integration.test.ts .bkit/core/engine/audits/workflows/catalog-parity.test.ts .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/cli.ts .bkit/core/engine/commands/comply.integration.test.ts .bkit/core/engine/commands/comply.ts .bkit/core/engine/commands/install/check.integration.test.ts .bkit/core/engine/commands/install/doctor.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts .bkit/core/engine/commands/launch.integration.test.ts .bkit/core/engine/commands/launch.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/status.ts .bkit/core/engine/commands/workflow/test-identity.test.ts .bkit/core/engine/commands/workflow/test-identity.ts .bkit/core/engine/commands/workflow/worktrees.integration.test.ts .bkit/core/engine/commands/workflow/worktrees.ts .bkit/core/engine/install/cloud-env.test.ts .bkit/core/engine/install/modules/cloud.integration.test.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/opencode.integration.test.ts .bkit/core/engine/install/modules/opencode.ts .bkit/core/engine/ledgers/journal.integration.test.ts .bkit/core/engine/ledgers/journal.test.ts .bkit/core/engine/ledgers/journal.ts .bkit/core/engine/render/hosts.test.ts .bkit/core/engine/render/hosts.ts .bkit/core/engine/render/models.test.ts .bkit/core/engine/render/models.ts .bkit/core/engine/shared/egress.ts .bkit/core/engine/shared/settings.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/agents/bkit-debug-failure-diagnose-raised.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/skills/bkit-auto/SKILL.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/plugins/bkit/skills/manage/SKILL.md .agents/rules.md .agents/skills/bkit-auto/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .agents/skills/manage/SKILL.md .bkit/README.md .bkit/allowlist.json .bkit/cli.md .bkit/cloud.md .bkit/core/.bkit/README.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/cloud.md .bkit/core/.bkit/install.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/repo/agent-wording.test.ts .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/audits/templates/workflow-templates.integration.test.ts .bkit/core/engine/audits/workflows/catalog-parity.test.ts .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/cli.ts .bkit/core/engine/commands/comply.integration.test.ts .bkit/core/engine/commands/comply.ts .bkit/core/engine/commands/install/check.integration.test.ts .bkit/core/engine/commands/install/doctor.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts .bkit/core/engine/commands/launch.integration.test.ts .bkit/core/engine/commands/launch.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bki … [bkit] line shortened, 4937 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.agents/rules.md --glob=.bkit/core/.bkit/README.md --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/cloud.md --glob=.bkit/core/.bkit/install.md --glob=.bkit/core/.bkit/jsonl.md --glob=.bkit/core/.bkit/prompts.md --glob=.bkit/core/.bkit/providers.md --glob=.bkit/core/.bkit/templates.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/prompts/bkit-debug-failure-diagnose.md --glob=.bkit/core/workflows/bkit-auto.md --glob=.bkit/core/workflows/bkit-build.md --glob=.bkit/core/workflows/bkit-debug.md --glob=.bkit/core/workflows/bkit-design.md --glob=.bkit/core/workflows/bkit-plan.md --glob=.bkit/core/workflows/bkit-ship.md --glob=DETAILS.md --glob=README.md --glob=docs/capabilities.md --glob=docs/deployments.md --glob=docs/security.md --glob=docs/setup.md --glob=docs/testing.md

 .agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 1 warning and 0 suggestions in 24 files.
passed: true
skipped: null
files: 24

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.4.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1334-owner-waits-idle
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.4.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1334-owner-waits-idle
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.4.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1334-owner-waits-idle
> bkit ci slop

[bkit-ci] base 1a713c584a716447efaeb49777e6bdcf5429c5c4 (1a713c584a716447efaeb49777e6bdcf5429c5c4) vs working tree
[bkit-ci] added 3, resolved 3, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: 1a713c584a716447efaeb49777e6bdcf5429c5c4
base: 1a713c584a716447efaeb49777e6bdcf5429c5c4
added: 3
resolved: 3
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

> @cbartens/bkit@6.4.0 bkit:graph:check /Users/christian/Documents/GitHub/bkit/.worktrees/1334-owner-waits-idle
> bash scripts/graphify/bkit-graphify.sh check

Updating code graph in . (no LLM needed)...
[graphify watch] 46 file(s) not classified (no supported extension or shebang), skipped: .env.example, .git, .gitattributes, .gitignore, .graphifyignore, .npmignore (+40 more)
[graphify watch] Incremental: none of the 581 scanned files differ from the last build.
[graphify] backed up curated graph (4 files) -> 2026-12-30/
Graph has 10276 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 294 community nodes, 1910 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10276 nodes, 28303 edges, 294 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (28304 links total)
Loading existing graph...
Graph: 10276 nodes, 28303 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2026-12-30/
Done - 294 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at e9183c351.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check .agents/plugins/bkit/agents/bkit-debug-failure-diagnose-raised.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/rules.md .bkit/core/.bkit/README.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/cloud.md .bkit/core/.bkit/install.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/instructions.md README.md docs/capabilities.md docs/deployments.md docs/security.md docs/setup.md docs/testing.md

0/19 files need formatting

[bkit:gate:changed] failed: unit
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] 2 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 2192 of 5862 lines (195 KB of 508 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
